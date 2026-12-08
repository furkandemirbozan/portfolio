"use server";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { checkPassword, cookieOptions, createToken, PORTAL_COOKIE } from "./session";

export type LoginState = { error?: "wrong" | "locked" | "disabled" | "empty" };

export async function login(_prev: LoginState, form: FormData): Promise<LoginState> {
  const password = String(form.get("password") ?? "");
  if (!password) return { error: "empty" };
  const res = await checkPassword(password);
  if (!res.ok) return { error: res.error };
  const token = createToken();
  if (!token) return { error: "disabled" };
  (await cookies()).set(PORTAL_COOKIE, token, cookieOptions);
  redirect("/apps");
}

export async function logout() {
  (await cookies()).delete(PORTAL_COOKIE);
  redirect("/");
}
