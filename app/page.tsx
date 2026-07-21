import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-[calc(100vh-4rem)] grid place-items-center px-6">
      <div className="max-w-xl text-center">
        <span className="inline-block mb-4 text-xs font-semibold tracking-wide uppercase text-indigo-600 bg-indigo-50 rounded-full px-3 py-1">
          Mockup build
        </span>
        <h1 className="text-4xl font-bold tracking-tight text-slate-900 mb-4">
          Music Merch Store
        </h1>
        <p className="text-slate-500 mb-8 text-lg">
          Fake data, in-browser storage, no real payments yet — a click-through
          preview of the admin and customer portals.
        </p>
        <Link
          href="/login"
          className="inline-block bg-slate-900 text-white rounded-lg px-6 py-3 text-sm font-medium hover:bg-slate-800 transition-colors"
        >
          Login to continue
        </Link>
      </div>
    </div>
  );
}
