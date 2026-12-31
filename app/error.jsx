"use client";

import Link from "next/link";

export default function Error({ reset }) {
  return (
    <div className="site-container py-10">
      <div className="card px-6 py-12 text-center">
        <h1 className="text-2xl font-extrabold text-ink">कुछ गड़बड़ हो गई</h1>
        <p className="mx-auto mt-2 max-w-md text-ink-muted">
          यह पेज अभी लोड नहीं हो सका। कृपया दोबारा कोशिश करें।
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button type="button" onClick={() => reset()} className="btn-brand">
            दोबारा कोशिश करें
          </button>
          <Link href="/" className="chip !px-4 !py-2 font-bold">
            होम पेज पर जाएं
          </Link>
        </div>
      </div>
    </div>
  );
}
