import { describe, expect, it } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";
import type { User } from "../drizzle/schema";

function createAdminContext(): TrpcContext {
  const now = new Date();
  const user: User = {
    id: 1,
    openId: "admin-user",
    name: "Administrador",
    email: "admin@example.com",
    loginMethod: "manus",
    role: "admin",
    createdAt: now,
    updatedAt: now,
    lastSignedIn: now,
  };

  return {
    user,
    req: { protocol: "https", headers: {} } as TrpcContext["req"],
    res: {} as TrpcContext["res"],
  };
}

describe("files.upload validation", () => {
  it("rejects unsupported MIME types before storage", async () => {
    const caller = appRouter.createCaller(createAdminContext());

    await expect(caller.files.upload({
      fileName: "script.exe",
      mimeType: "application/x-msdownload",
      sizeBytes: 4,
      dataBase64: "dGVzdA==",
    })).rejects.toMatchObject({ code: "BAD_REQUEST" });
  });

  it("rejects files larger than 10 MB", async () => {
    const caller = appRouter.createCaller(createAdminContext());

    await expect(caller.files.upload({
      fileName: "large.pdf",
      mimeType: "application/pdf",
      sizeBytes: 10 * 1024 * 1024 + 1,
      dataBase64: "dGVzdA==",
    })).rejects.toMatchObject({ code: "BAD_REQUEST" });
  });
});
