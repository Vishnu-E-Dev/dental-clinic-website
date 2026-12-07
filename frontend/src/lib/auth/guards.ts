import { NextResponse } from "next/server";
import { roleHasPermission, type AdminRoleName } from "@/lib/auth/constants";
import { getAdminSession, type AdminSessionPayload } from "@/lib/auth/session";

export async function requireAdminSession(): Promise<AdminSessionPayload> {
  const session = await getAdminSession();
  if (!session) {
    throw new AuthError("Unauthorized", 401);
  }
  return session;
}

export async function requirePermission(
  permission: string,
): Promise<AdminSessionPayload> {
  const session = await requireAdminSession();
  if (!roleHasPermission(session.role as AdminRoleName, permission)) {
    throw new AuthError("Forbidden", 403);
  }
  return session;
}

export class AuthError extends Error {
  status: number;

  constructor(message: string, status: number) {
    super(message);
    this.status = status;
  }
}

export function authErrorResponse(error: unknown) {
  if (error instanceof AuthError) {
    return NextResponse.json(
      { ok: false, error: error.message },
      { status: error.status },
    );
  }
  console.error(error);
  return NextResponse.json(
    { ok: false, error: "Something went wrong." },
    { status: 500 },
  );
}
