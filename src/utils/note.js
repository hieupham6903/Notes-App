import { formatDisplayDate } from "./date";

export function createNote(payload) {
  const now = new Date();

  return {
    ...payload,
    tags: payload.tags ?? [],
    pinned: payload.pinned ?? false,
    createdAt: payload.createdAt ?? now.toISOString(),
    date: payload.date ?? formatDisplayDate(now),
  };
}
