import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container-page py-28 text-center">
      <p className="eyebrow">404</p>
      <h1 className="mt-3 text-4xl">This page could not be found.</h1>
      <p className="mt-4 text-slate-body">It may have moved when the site was updated for a new term.</p>
      <Link href="/" className="btn-primary mt-8">
        Back to the homepage
      </Link>
    </div>
  );
}
