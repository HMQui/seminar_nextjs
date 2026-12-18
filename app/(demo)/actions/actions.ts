"use server";

import { revalidatePath } from "next/cache";

// In-memory store: resets when the server restarts. Enough for a demo, no DB.
const notes: string[] = [];

export async function getNotes() {
  return notes;
}

export async function addNote(formData: FormData) {
  const text = String(formData.get("text") ?? "").trim().slice(0, 200);
  if (!text) return;
  notes.push(text);
  revalidatePath("/actions");
}
