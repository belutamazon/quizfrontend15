"use client";
import { useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";

function CreateForm() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [form, setForm] = useState({
    title: "", author: "", coverUrl: "", description: "", myRating: 5, myReview: ""
  });

  useEffect(() => {
    setForm({
      title: searchParams.get("title") || "",
      author: searchParams.get("author") || "",
      description: searchParams.get("desc") || "",
      coverUrl: searchParams.get("cover") || "",
      myRating: 5,
      myReview: ""
    });
  }, [searchParams]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await fetch("/api/books", {
      method: "POST",
      body: JSON.stringify(form)
    });
    router.push("/");
    router.refresh();
  };

  return (
    <div className="container mt-5">
      <div className="card shadow p-4 mx-auto" style={{maxWidth: "700px"}}>
        <h2 className="mb-3">Review & Simpan</h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="fw-bold">Judul</label>
            <input type="text" className="form-control" value={form.title} readOnly />
          </div>
          <div className="row">
            <div className="col-md-6 mb-3">
                <label className="fw-bold">Rating</label>
                <select className="form-select" value={form.myRating} onChange={(e) => setForm({...form, myRating: parseInt(e.target.value)})}>
                    <option value="5">⭐⭐⭐⭐⭐</option>
                    <option value="4">⭐⭐⭐⭐</option>
                    <option value="3">⭐⭐⭐</option>
                    <option value="2">⭐⭐</option>
                    <option value="1">⭐</option>
                </select>
            </div>
            <div className="col-md-6 mb-3">
                <label className="fw-bold">Penulis</label>
                <input type="text" className="form-control" value={form.author} readOnly />
            </div>
          </div>
          <div className="mb-3">
            <label className="fw-bold">Review Kamu</label>
            <textarea className="form-control" rows={3} required 
                value={form.myReview} onChange={(e) => setForm({...form, myReview: e.target.value})} 
                placeholder="Tulis pendapatmu disini..."></textarea>
          </div>
          <div className="d-flex gap-2">
              <Link href="/explore" className="btn btn-secondary w-50">Batal</Link>
              <button type="submit" className="btn btn-primary w-50">Simpan</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default function Page() {
    return <Suspense><CreateForm /></Suspense>
}