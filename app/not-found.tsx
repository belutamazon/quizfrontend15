import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container text-center mt-5 pt-5">
      <h1 className="display-1 fw-bold text-danger">404</h1>
      <p className="fs-3">Halaman tidak ditemukan</p>
      <Link href="/" className="btn btn-primary mt-3">Pulang ke Home</Link>
    </div>
  );
}