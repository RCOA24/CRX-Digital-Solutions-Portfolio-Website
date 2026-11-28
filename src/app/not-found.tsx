import Link from "next/link";
export default function NotFound() {
  return (
    <div className="shell band intro">
      <p className="eyebrow">404</p>
      <h1>Page not found.</h1>
      <Link className="text-link" href="/work/">
        Explore our work
      </Link>
    </div>
  );
}
