import express, { type Express } from "express";
import fs from "fs";
import { type Server } from "http";
import { nanoid } from "nanoid";
import path from "path";
import { createServer as createViteServer } from "vite";
import viteConfig from "../../vite.config";

export async function setupVite(app: Express, server: Server) {
  const serverOptions = {
    middlewareMode: true,
    hmr: { server },
    allowedHosts: true as const,
  };

  const vite = await createViteServer({
    ...viteConfig,
    configFile: false,
    server: serverOptions,
    appType: "custom",
  });

  app.use(vite.middlewares);
  app.use("*", async (req, res, next) => {
    const url = req.originalUrl;

    try {
      const clientTemplate = path.resolve(
        import.meta.dirname,
        "../..",
        "client",
        "index.html"
      );

      // always reload the index.html file from disk incase it changes
      let template = await fs.promises.readFile(clientTemplate, "utf-8");
      template = template.replace(
        `src="/src/main.tsx"`,
        `src="/src/main.tsx?v=${nanoid()}"`
      );
      const page = await vite.transformIndexHtml(url, template);
      res.status(200).set({ "Content-Type": "text/html" }).end(page);
    } catch (e) {
      vite.ssrFixStacktrace(e as Error);
      next(e);
    }
  });
}

export function serveStatic(app: Express) {
  const distPath =
    process.env.NODE_ENV === "development"
      ? path.resolve(import.meta.dirname, "../..", "dist", "public")
      : path.resolve(import.meta.dirname, "public");
  if (!fs.existsSync(distPath)) {
    console.error(
      `Could not find the build directory: ${distPath}, make sure to build the client first`
    );
  }

  const markdownFor = (urlPath: string) => {
    const clean = urlPath.replace(/\/+$/, "");
    const name = clean === "" || clean === "/index.html" ? "index" : clean.replace(/^\//, "").replace(/\/index\.html$/, "");
    if (!/^[a-z0-9-]+$/.test(name)) return null;
    const file = path.join(distPath, `${name}.md`);
    return fs.existsSync(file) ? { file, href: `/${name}.md` } : null;
  };

  // Agentes: Markdown sob demanda (Accept: text/markdown) e cabeçalho Link (RFC 8288).
  app.use((req, res, next) => {
    if (req.method !== "GET" && req.method !== "HEAD") return next();
    const md = markdownFor(req.path);
    if (!md) return next();
    res.vary("Accept");
    res.append("Link", `<${md.href}>; rel="alternate"; type="text/markdown"`);
    res.append("Link", `</llms.txt>; rel="describedby"; type="text/plain"`);
    res.append("Link", `</.well-known/mcp/server-card.json>; rel="service-desc"; type="application/json"`);
    const accept = req.headers.accept ?? "";
    if (/text\/markdown/i.test(accept) && !/text\/html/i.test(accept.split(",")[0])) {
      res.type("text/markdown; charset=utf-8");
      return res.sendFile(md.file);
    }
    next();
  });

  const setHeaders = (res: express.Response, filePath: string) => {
    if (filePath.endsWith(".md")) res.setHeader("Content-Type", "text/markdown; charset=utf-8");
    else if (filePath.endsWith(".txt")) res.setHeader("Content-Type", "text/plain; charset=utf-8");
  };
  app.use("/.well-known", express.static(path.join(distPath, ".well-known"), { setHeaders }));
  app.use(express.static(distPath, { setHeaders }));

  // Páginas inexistentes: 404 de verdade (não a home com status 200).
  app.use("*", (_req, res) => {
    res.status(404).sendFile(path.resolve(distPath, "404.html"));
  });
}
