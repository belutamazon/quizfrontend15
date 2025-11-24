import { NextResponse } from "next/server";
import { prisma } from "@/app/lib/prisma";

// DELETE: Hapus buku
export async function DELETE(request: Request, { params }: { params: { id: string } }) {
  const id = parseInt(params.id);
  await prisma.book.delete({
    where: { id: id },
  });
  return NextResponse.json({ message: "Deleted" });
}