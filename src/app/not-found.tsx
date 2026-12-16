import Link from "next/link";

export default function NotFound() {
  return (
    <section className="wrap flex min-h-svh flex-col justify-center py-32">
      <p className="label-mono mb-6">404</p>
      <h1 className="headline text-[clamp(3rem,9vw,8rem)]">Page not found.</h1>
      <Link href="/" className="mt-10 w-fit border-b border-ink pb-1 text-sm hover:border-vermilion hover:text-vermilion">
        Back to home
      </Link>
    </section>
  );
}
