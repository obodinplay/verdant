"use server";

import service from "../../service.mts";

export type RegistrationState = {
  status: "idle" | "invalid" | "error" | "success";
  email: string;
};

const emailPattern = /^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)*$/i;

export async function registerEmail(
  _previousState: RegistrationState,
  formData: FormData,
): Promise<RegistrationState> {
  const value = formData.get("email");
  const email = typeof value === "string" ? value.trim().toLowerCase() : "";

  if (email.length > 254 || !emailPattern.test(email)) {
    return { status: "invalid", email: email.slice(0, 254) };
  }

  try {
    const { db } = service.load();
    const existing = await db.client.orm.public.User.where({ email }).first();
    if (existing === null) {
      await db.client.orm.public.User.create({ email });
    }
    return { status: "success", email: "" };
  } catch {
    return { status: "error", email };
  }
}
