import axios from "axios";
import type { CreateNotePayload, Note } from "@/types/note";

export interface FetchNotesResponse {
  notes: Note[];
  totalPages: number;
}

const api = axios.create({
  baseURL:
    typeof window === "undefined"
      ? "https://notehub-public.goit.study/api"
      : "/api",
  headers:
    typeof window === "undefined"
      ? {
          Authorization: `Bearer ${process.env.NOTEHUB_TOKEN}`,
        }
      : {},
});

export async function fetchNotes(
  search = "",
  page = 1,
  perPage = 12
): Promise<FetchNotesResponse> {
  const response = await api.get<FetchNotesResponse>("/notes", {
    params: {
      page,
      perPage,
      ...(search.trim() ? { search: search.trim() } : {}),
    },
  });
  return response.data;
}

export async function fetchNoteById(id: string): Promise<Note> {
  const response = await api.get<Note>(`/notes/${id}`);
  return response.data;
}

export async function createNote(payload: CreateNotePayload): Promise<Note> {
  const response = await api.post<Note>("/notes", payload);
  return response.data;
}

export async function deleteNote(id: string): Promise<Note> {
  const response = await api.delete<Note>(`/notes/${id}`);
  return response.data;
}
