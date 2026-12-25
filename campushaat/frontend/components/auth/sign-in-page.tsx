/**
 * SignInPage — the finalized Stitch "CampusHaat Login Page (Exact
 * Layout)" screen.
 *
 * Reproduced from that export: an `#EBE7DF` page centring a 1000×800
 * `#F4F1EA` card with a 24px radius and a heavy shadow, split into two
 * equal halves — a form column and a full-bleed photograph whose right
 * corners follow the card radius. The form column is
 * `justify-between`, so the trust footer sits against the bottom of
 * the card while the logo, headline, form and verification note stack
 * from the top.
 *
 * Two deliberate departures from the export:
 *   - the artboard's own "Login (College Email)" caption is not
 *     reproduced; it labels the screen in Stitch, it is not page copy.
 *   - the 800px height and the 50/50 split only apply from `md` up.
 *     Below that the halves stack (form first, photo as a band under
 *     it) and the card grows with its content, because a fixed-height
 *     two-column split collapses to unusable ~195px columns on a
 *     phone.
 *
 * The flow is exactly what the export shows and nothing more: one
 * college-email field and a "Continue" button that sends a
 * verification code. There is no password field, no social sign-in
 * and no session handling — no backend authentication is invented
 * here, only the visual experience and the form structure.
 *
 * The app's `TextInput` / `PasswordInput` / `Button` primitives are
 * not used: this screen's field is a 12px-padded `rounded-lg` on a
 * transparent ground with a grey hairline, and its button is a
 * full-width `py-3 rounded-lg` olive fill — neither matches the
 * primitives' geometry, and the export has no password input at all.
 */
export function SignInPage() {
  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-[#EBE7DF] p-4 text-[#2C2C2C] antialiased sm:p-8">
      <main className="relative flex w-full max-w-[1000px] flex-col overflow-hidden rounded-3xl bg-[#F4F1EA] shadow-xl md:h-[800px] md:flex-row">
        <section className="relative z-10 flex w-full flex-col justify-between p-8 sm:p-12 md:w-1/2 md:pt-12 lg:p-16 lg:pt-12">
          <div>
            <div className="mb-10 flex items-center gap-2">
              <svg
                aria-hidden="true"
                width="24"
                height="24"
                fill="none"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M12 22C12 22 4 16 4 9C4 5.5 6.5 3 10 3C11.5 3 12 4 12 4C12 4 12.5 3 14 3C17.5 3 20 5.5 20 9C20 16 12 22 12 22Z"
                  fill="#4A5D23"
                />
                <path d="M12 22V12" stroke="white" strokeLinecap="round" strokeWidth="2" />
                <path d="M12 16L8 12" stroke="white" strokeLinecap="round" strokeWidth="2" />
                <path d="M12 16L16 12" stroke="white" strokeLinecap="round" strokeWidth="2" />
              </svg>
              <span className="text-xl font-bold uppercase tracking-wide">
                CampusHaat
              </span>
            </div>

            <h1 className="mb-4 font-display text-5xl font-normal leading-tight">
              Welcome to
              <br />
              CampusHaat
            </h1>
            <p className="mb-12 text-sm font-medium text-gray-800">
              The marketplace exclusively
              <br />
              for students.
            </p>

            <form className="flex flex-col gap-4">
              <label className="text-sm font-medium text-gray-700" htmlFor="email">
                Sign in with your college email
              </label>
              <input
                className="w-full rounded-lg border border-gray-300 bg-transparent px-4 py-3 text-sm font-normal placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#4A5D23]"
                id="email"
                name="email"
                placeholder="you@college.edu"
                type="email"
                autoComplete="email"
              />
              <button
                className="mt-2 w-full rounded-lg bg-[#4A5D23] py-3 font-semibold text-white transition-colors hover:bg-opacity-90"
                type="button"
              >
                Continue
              </button>
            </form>

            <p className="mt-6 text-xs font-normal text-gray-600">
              We&apos;ll send you a verification code
              <br />
              on your email
            </p>
          </div>

          <div className="mt-16">
            <p className="mb-8 text-xs font-normal text-gray-600">
              Only students with verified college
              <br />
              email addresses can join.
            </p>
            <div className="flex items-center gap-4 text-[10px] font-medium text-gray-600">
              <div className="flex items-center gap-1">
                <svg
                  aria-hidden="true"
                  width="12"
                  height="12"
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                </svg>
                Secure
              </div>
              <div className="flex items-center gap-1">
                <svg
                  aria-hidden="true"
                  width="12"
                  height="12"
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                  <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                </svg>
                Private
              </div>
              <div className="flex items-center gap-1">
                <span aria-hidden="true" className="h-1 w-1 rounded-full bg-gray-600" />
                Student Only
              </div>
            </div>
          </div>
        </section>

        <section className="relative h-56 w-full sm:h-72 md:h-full md:w-1/2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            alt="College student with laptop"
            className="h-full w-full object-cover md:rounded-r-3xl"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuChNaaWUqAKyJPtF8JhMHJBQ6vLlxoX-A9v6dmCvCLuXUuyb0GGNFjk_v8EfQ-nwaceGrdy6t7DZ7DazN8IqdJShQ8m_KXh5kze9k8z9ZxEzTSjxRWXHYOlFRcDViZS9OlgzUA852UUI_rJFXlGZe6SPF0ZKUTf843oJolCEX9qaMsL3Gut5sgDyiRuV9QqIUSng1vmpG2WIn650sqYxiI03WABIiGed1aP8ic-RvYcdXFvS40CamQ"
          />
        </section>
      </main>
    </div>
  );
}
