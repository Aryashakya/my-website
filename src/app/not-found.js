import Link from "next/link";

export const metadata = {
  title: "Page not found · Arya Shakya",
};

export default function NotFound() {
  return (
    <main className="page lost">
      <div className="container lost__inner">
        <p className="lost__code">404</p>
        <h1 className="lost__title">This page isn&apos;t here.</h1>
        <p className="lost__body">
          The link may be old or mistyped. Everything on the site is on the home page.
        </p>
        <div className="lost__actions">
          <Link href="/" className="btn btn--primary">
            Go to the home page
          </Link>
          <a href="mailto:ryaashakya@gmail.com" className="btn">
            Email me
          </a>
        </div>
      </div>
    </main>
  );
}
