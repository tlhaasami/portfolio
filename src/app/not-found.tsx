import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex flex-1 items-center bg-grass text-white">
      <div className="mx-auto w-full max-w-7xl px-5 py-20 md:px-8">
        <h1 className="display mega">Off the pitch</h1>
        <p className="mt-5 text-lg">This page doesn&apos;t exist. The link may be old or mistyped.</p>
        <Link href="/" className="button button-dark mt-8">
          Go to the home page
        </Link>
      </div>
    </main>
  );
}
