import apiClient from "./apiClient";
import { createNote } from "../utils/note";

export async function getNotes() {
  const { data } = await apiClient.get("/notes");
  return data;
}

export async function createNoteRequest(note) {
  const payload = createNote(note);
  const { data } = await apiClient.post("/notes", payload);
  return data;
}

export async function updateNoteRequest(id, note) {
  const payload = createNote(note);
  const { data } = await apiClient.put(`${"/notes"}/${id}`, payload);
  return data;
}

export async function deleteNoteRequest(id) {
  await apiClient.delete(`${"/notes"}/${id}`);
}
