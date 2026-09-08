import { COOKIE_NAME } from "@shared/const";
import { createStoredFile, listStoredFiles } from "./db";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { adminProcedure, publicProcedure, router } from "./_core/trpc";
import { storagePut } from "./storage";
import { TRPCError } from "@trpc/server";
import { z } from "zod";

const MAX_FILE_SIZE = 10 * 1024 * 1024;
const allowedMimeTypes = new Set([
  "application/pdf",
  "image/jpeg",
  "image/png",
  "image/webp",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "application/vnd.ms-excel",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
]);

export const appRouter = router({
    // if you need to use socket.io, read and register route in server/_core/index.ts, all api should start with '/api/' so that the gateway can route correctly
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),
  files: router({
    list: adminProcedure.query(() => listStoredFiles()),
    upload: adminProcedure
      .input(z.object({
        fileName: z.string().min(1).max(255),
        mimeType: z.string().min(1).max(255),
        sizeBytes: z.number().int().positive().max(MAX_FILE_SIZE),
        dataBase64: z.string().min(1),
      }))
      .mutation(async ({ input, ctx }) => {
        if (!allowedMimeTypes.has(input.mimeType)) {
          throw new TRPCError({ code: "BAD_REQUEST", message: "Tipo de arquivo não permitido." });
        }
        const buffer = Buffer.from(input.dataBase64, "base64");
        if (buffer.byteLength !== input.sizeBytes || buffer.byteLength > MAX_FILE_SIZE) {
          throw new TRPCError({ code: "BAD_REQUEST", message: "Arquivo inválido ou maior que 10 MB." });
        }
        const safeName = input.fileName.replace(/[^a-zA-Z0-9._-]/g, "-").slice(0, 180) || "arquivo";
        const stored = await storagePut(`private-files/${ctx.user.id}/${safeName}`, buffer, input.mimeType);
        return createStoredFile({
          ownerId: ctx.user.id,
          fileName: input.fileName,
          fileKey: stored.key,
          url: stored.url,
          mimeType: input.mimeType,
          sizeBytes: buffer.byteLength,
        });
      }),
  }),
});

export type AppRouter = typeof appRouter;
