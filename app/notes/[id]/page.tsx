import { isAxiosError } from "axios";
import css from "../NoteDetails.module.css";
import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from "@tanstack/react-query";
import { fetchNoteById } from "@/lib/api";
import NoteDetailsClient from "../NoteDetails.client";

interface NoteDetailsProps {
  params: Promise<{ id: string }>;
}

export default async function NoteDetails({ params }: NoteDetailsProps) {
  const { id } = await params;
  const queryClient = new QueryClient();

  await queryClient.prefetchQuery({
    queryKey: ["note", id],
    queryFn: () => fetchNoteById(id),
  });

  const error = queryClient.getQueryState(["note", id])?.error;
  if (error && !(isAxiosError(error) && error.response?.status === 404))
    throw new Error("Unable to load note");
  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <main className={css.main}>
        <NoteDetailsClient />
      </main>
    </HydrationBoundary>
  );
}
