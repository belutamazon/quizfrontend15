"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

export default function Home() {
  const [books, setBooks] = useState([]);

  // Fetch data dari database kita sendiri
  useEffect(() => {
    fetch("/api/books")
      .then((res) => res.json())
      .then((data) => setBooks(data));
  }, []);

  // Handle Delete
  const handleDelete = async (id: number) => {
    if (confirm("Hapus dari koleksi?")) {
      await fetch(`/api/books/${id}`, { method: "DELETE" });
      setBooks(books.filter((b: any) => b.id !== id));
    }
  };

  return (
    <div className="container mt-5 mb-5">
      {/* HEADER IDENTITAS (Wajib Soal) */}
      <div className="p-5 mb-4 bg-light rounded-3 text-center border">
        <h1 className="display-5 fw-bold">📖 Novel Vault</h1>
        <p className="fs-4">
          Nama: Filbert <br />
          NIM: 535240008 <br />
          Personal Book Tracker
        </p>
        <Link href="/explore" className="btn btn-primary btn-lg">
          🔍 Cari Buku Baru
        </Link>
      </div>

      {/* LIST BUKU */}
      <h3 className="mb-3 border-bottom pb-2">Koleksi Saya</h3>
      <div className="row">
        {books.map((book: any) => (
          <div key={book.id} className="col-md-4 mb-4">
            <div className="card h-100 shadow-sm">
              <div className="row g-0">
                <div className="col-4">
                  <img src={book.coverUrl} className="img-fluid rounded-start h-100" style={{objectFit:"cover"}} />
                </div>
                <div className="col-8">
                  <div className="card-body">
                    <h5 className="card-title fs-6">{book.title}</h5>
                    <p className="card-text small text-muted mb-1">{book.author}</p>
                    <div className="text-warning mb-2">{"⭐".repeat(book.myRating)}</div>
                    
                    <div className="d-flex gap-2">
                        <Link href={`/books/${book.id}`} className="btn btn-sm btn-info text-white">Detail</Link>
                        <button onClick={() => handleDelete(book.id)} className="btn btn-sm btn-outline-danger">Hapus</button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}