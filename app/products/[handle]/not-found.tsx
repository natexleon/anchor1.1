import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-4">
      <h1 className="text-4xl font-semibold uppercase tracking-[0.3em]">
        Product Not Found
      </h1>
      <p className="mt-4 text-mute">
        The product you're looking for doesn't exist.
      </p>
      <Link
        href="/"
        className="btn-primary mt-8"
      >
        Return Home
      </Link>
    </div>
  );
}
