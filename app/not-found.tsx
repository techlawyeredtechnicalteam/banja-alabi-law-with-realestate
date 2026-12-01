import Link from "next/link";

export default function NotFound() {
  return (
    <section className="wrap page-head">
      <p className="eyebrow">Page not found</p>
      <h1 className="h1">This page is not here.</h1>
      <p className="lead">The link may be out of date. Return to the home page or contact us directly.</p>
      <div className="row">
        <Link href="/" className="btn fill">Go to home page</Link>
        <Link href="/contact" className="link">Contact us</Link>
      </div>
    </section>
  );
}
