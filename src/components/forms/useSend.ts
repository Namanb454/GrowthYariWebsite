"use client";

import { useState, type FormEvent } from "react";

/** Sends a form and tracks how it went. */
export function useSend(send: (form: HTMLFormElement) => Promise<void>) {
  const [state, setState] = useState<"idle" | "sending" | "sent" | "failed">("idle");
  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("sending");
    try {
      await send(e.currentTarget);
      setState("sent");
    } catch {
      setState("failed");
    }
  }
  return { state, onSubmit };
}
