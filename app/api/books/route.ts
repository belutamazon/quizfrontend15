import { NextResponse } from "next/server";
import { prisma } from "@/app/lib/prisma"; // Import dari helper yang kita buat

// GET: Ambil semua data
export async function GET() {
  const books = await prisma.book.findMany({
    orderBy: { createdAt: 'desc' }
  });
  return NextResponse.json(books);
}

// POST: Simpan data baru
export async function POST(request: Request) {
  const body = await request.json();
  const newBook = await prisma.book.create({
    data: {
      title: body.title,
      author: body.author,
      description: body.description,
      coverUrl: body.coverUrl,
      myRating: body.myRating,
      myReview: body.myReview,
    },
  });
  return NextResponse.json(newBook, { status: 201 });
}