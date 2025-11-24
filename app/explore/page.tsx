"use client";
import { useState } from "react";
import Link from "next/link";

export default function ExplorePage() {
  const [query, setQuery] = useState("");
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_BOOKS_KEY;

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Fetch ke Google API
    try {
        const res = await fetch(`https://www.googleapis.com/books/v1/volumes?q=${query}&key=${apiKey}`);
        const data = await res.json();
        setBooks(data.items || []);
    } catch(err) {
        alert("Gagal fetch data");
    }
    setLoading(false);
  };

  return (
    <div className="container mt-5">
      <Link href="/" className="btn btn-secondary mb-3">&larr; Kembali</Link>
      <h1 className="fw-bold mb-4">Cari Buku (Google Books API)</h1>
      
      <form onSubmit={handleSearch} className="d-flex gap-2 mb-4">
        <input 
          type="text" className="form-control" placeholder="Judul buku..." 
          value={query} onChange={(e) => setQuery(e.target.value)}
        />
        <button className="btn btn-primary" type="submit">Cari</button>
      </form>

      {loading && <p>Loading...</p>}

      <div className="row">
        {books.map((item: any) => {
          const info = item.volumeInfo;
          const img = info.imageLinks?.thumbnail || "https://placehold.co/100x150?text=No+Img";
          
          return (
            <div key={item.id} className="col-6 col-md-3 mb-4">
              <div className="card h-100">
                <img src={img} className="card-img-top" style={{height:"200px", objectFit:"contain"}}/>
                <div className="card-body">
                  <h6 className="card-title text-truncate">{info.title}</h6>
                  <p className="small text-muted">{info.authors?.[0]}</p>
                  
                  {/* Kirim data ke halaman Create */}
                  <Link 
                    href={{
                      pathname: "/books/create",
                      query: {
                        title: info.title,
                        author: info.authors?.[0],
                        cover: img,
                        desc: info.description
                      }
                    }}
                    className="btn btn-success btn-sm w-100 mt-2"
                  >
                    + Simpan ke Koleksi
                  </Link>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  );
}