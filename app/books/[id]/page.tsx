import Link from "next/link";
import { prisma } from "@/app/lib/prisma";
import { notFound } from "next/navigation";

export default async function DetailPage({ params }: { params: { id: string } }) {
  const book = await prisma.book.findUnique({
    where: { id: parseInt(params.id) },
  });

  if (!book) return notFound(); // Lari ke 404

  return (
    <div className="container mt-5">
      <div className="card shadow">
        <div className="card-header bg-primary text-white">
            Detail Buku
        </div>
        <div className="card-body">
            <div className="row">
                <div className="col-md-4 text-center">
                    <img src={book.coverUrl} className="img-fluid rounded shadow-sm mb-3" style={{maxHeight:"400px"}}/>
                </div>
                <div className="col-md-8">
                    <h1>{book.title}</h1>
                    <h4 className="text-muted">{book.author}</h4>
                    <div className="mb-3 text-warning fs-4">{"⭐".repeat(book.myRating)}</div>
                    
                    <h5>Sinopsis:</h5>
                    <p className="text-muted bg-light p-3 rounded">{book.description}</p>
                    
                    <h5>Review Saya:</h5>
                    <p className="fst-italic">"{book.myReview}"</p>

                    <Link href="/" className="btn btn-secondary mt-4">
                        &larr; Kembali ke List
                    </Link>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
}