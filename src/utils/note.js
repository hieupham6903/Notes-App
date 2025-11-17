import { formatToday } from "./date";

export function createNote(payload) {
  const now = new Date();

  const base = {
    id: payload.id ?? now.toISOString(),
    title: payload.title,
    content: payload.content,
    tags: payload.tags ?? [],
    pinned: payload.pinned ?? false,
    createdAt: payload.createdAt ?? now.toISOString(),
  };

  return {
    ...base,
    date: payload.date ?? formatToday(),
  };
}
