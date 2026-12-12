import {
  QueryClient,
  HydrationBoundary,
  dehydrate,
} from "@tanstack/react-query";
export const dynamic = "force-dynamic";
import NoteDetailsClient from "./NoteDetails.client";
import { fetchNoteById } from "@/lib/api";
type Props = { params: Promise<{ id: string }> };
import type { Metadata } from "next";
import { pageMeta } from "@/lib/metadata";
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const note = await fetchNoteById(id).catch(() => null);
  return pageMeta(
    note?.title ?? "Note details",
    note?.content?.slice(0, 120) || "Read a NoteHub note",
    "/notes/" + id,
  );
}
export default async function NoteDetails({ params }: Props) {
  const { id } = await params;
  const client = new QueryClient();
  await client.prefetchQuery({
    queryKey: ["note", id],
    queryFn: () => fetchNoteById(id),
  });
  return (
    <HydrationBoundary state={dehydrate(client)}>
      <NoteDetailsClient />
    </HydrationBoundary>
  );
}
