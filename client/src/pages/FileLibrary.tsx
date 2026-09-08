import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import { ArrowLeft, FileText, Loader2, LockKeyhole, Upload, ExternalLink } from "lucide-react";
import { useRef, useState } from "react";

const MAX_FILE_SIZE = 10 * 1024 * 1024;
const acceptedTypes = ".pdf,.jpg,.jpeg,.png,.webp,.doc,.docx,.xls,.xlsx";

function formatBytes(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function bytesToBase64(bytes: Uint8Array) {
  let binary = "";
  const chunkSize = 0x8000;
  for (let index = 0; index < bytes.length; index += chunkSize) {
    binary += String.fromCharCode(...Array.from(bytes.subarray(index, index + chunkSize)));
  }
  return btoa(binary);
}

export default function FileLibrary() {
  const { user, loading, logout } = useAuth({ redirectOnUnauthenticated: true });
  const inputRef = useRef<HTMLInputElement>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [uploadingName, setUploadingName] = useState<string | null>(null);
  const filesQuery = trpc.files.list.useQuery(undefined, { enabled: user?.role === "admin", retry: false });
  const uploadMutation = trpc.files.upload.useMutation({
    onSuccess: async () => {
      setMessage("Arquivo armazenado com sucesso.");
      await filesQuery.refetch();
    },
    onError: (error) => setMessage(error.message || "Não foi possível armazenar o arquivo."),
    onSettled: () => setUploadingName(null),
  });

  async function handleFileChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    setMessage(null);
    if (file.size > MAX_FILE_SIZE) {
      setMessage("O arquivo deve ter no máximo 10 MB.");
      return;
    }
    setUploadingName(file.name);
    try {
      const bytes = new Uint8Array(await file.arrayBuffer());
      await uploadMutation.mutateAsync({
        fileName: file.name,
        mimeType: file.type || "application/octet-stream",
        sizeBytes: file.size,
        dataBase64: bytesToBase64(bytes),
      });
    } catch {
      // The mutation displays the server error in the status message.
    }
  }

  if (loading) return <div className="file-library-state"><Loader2 className="spin" size={22} /> Verificando acesso…</div>;
  if (!user) return null;
  if (user.role !== "admin") return <div className="file-library-state"><LockKeyhole size={22} /> A biblioteca de arquivos é restrita ao administrador.</div>;

  return (
    <main className="file-library-page">
      <div className="file-library-shell">
        <a className="file-library-back" href="/"><ArrowLeft size={16} /> Voltar ao site</a>
        <header className="file-library-header">
          <div><span className="eyebrow eyebrow--gold">MS ADVOGADOS · ÁREA RESTRITA</span><h1>Arquivos <em>armazenados.</em></h1><p>Gerencie documentos e imagens no armazenamento seguro do projeto.</p></div>
          <button className="file-upload-button" type="button" onClick={() => inputRef.current?.click()} disabled={Boolean(uploadingName)}><Upload size={17} /> {uploadingName ? `Enviando ${uploadingName}…` : "Enviar arquivo"}</button>
          <input ref={inputRef} className="sr-only" type="file" accept={acceptedTypes} onChange={handleFileChange} />
        </header>
        <div className="file-library-meta"><span>Formatos: PDF, imagens, Word e Excel</span><span>Limite por arquivo: 10 MB</span><button type="button" onClick={() => void logout()}>Sair</button></div>
        {message && <div className="file-library-message" role="status">{message}</div>}
        <section className="file-list" aria-label="Arquivos armazenados">
          {filesQuery.isLoading && <div className="file-library-state"><Loader2 className="spin" size={22} /> Carregando arquivos…</div>}
          {!filesQuery.isLoading && !filesQuery.data?.length && <div className="file-library-empty"><FileText size={32} /><strong>Nenhum arquivo armazenado ainda.</strong><span>Use “Enviar arquivo” para começar.</span></div>}
          {filesQuery.data?.map((file) => <article className="file-row" key={file.id}><div className="file-row__icon"><FileText size={20} /></div><div className="file-row__name"><strong>{file.fileName}</strong><span>{file.mimeType} · {formatBytes(file.sizeBytes)}</span></div><time>{new Date(file.createdAt).toLocaleDateString("pt-BR")}</time><a href={file.url} target="_blank" rel="noreferrer" aria-label={`Abrir ${file.fileName}`}><ExternalLink size={17} /></a></article>)}
        </section>
      </div>
    </main>
  );
}
