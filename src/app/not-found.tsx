import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex flex-1 items-center">
      <div className="wrap py-20">
        <h1 className="title title-1">Page not found</h1>
        <p className="mt-5 text-lg">This page doesn&apos;t exist. The link may be old or mistyped.</p>
        <Link href="/" className="button button-main mt-8">
          Go to the home page
        </Link>
      </div>
    </main>
  );
}
