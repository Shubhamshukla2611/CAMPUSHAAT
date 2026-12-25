import Link from "next/link";
import { SiteFooter } from "@/components/layout/site-footer";
import type { CategoryViewModel } from "@/backend/categories/mappers/category-to-view-model";
import type { ConditionViewModel } from "@/backend/conditions/mappers/condition-to-view-model";
import type { ListingFormViewModel } from "@/backend/listings/mappers/listing-to-view-model";

/**
 * CreateListingView — the finalized Stitch "CampusHaat - Create New
 * Listing (Full Desktop)" screen.
 *
 * Reproduced verbatim from that export: a `#F9F7F2` page opening on
 * a breadcrumb bar under a `#EAE1D3` rule, a DM Serif Display
 * heading in `#435334` over its supporting line, then a two-column
 * `gap-16` grid — a `space-y-8` field stack on the left, the photo
 * uploader on the right — closed by a right-aligned `min-w-[240px]`
 * submit button above a matching rule.
 *
 * The photo controls are inert here exactly as in the export: a
 * 256px dashed dropzone, then a five-up thumbnail row whose first
 * cell repeats the camera glyph on the dropzone's fill and whose
 * remaining four are the lighter `#F0EBE1` ".." placeholders. No
 * upload pipeline is implemented — none is designed.
 *
 * Category and condition options are the canonical taxonomies, read
 * through their repositories and passed in as view models, so this
 * screen never restates the option lists.
 *
 * The app's `TextInput` / `Textarea` / `Select` / `Button`
 * primitives are not used: this screen's fields are `px-4 py-3`
 * `rounded-xl` on `#EAE1D3` hairlines with a `#435334/50` focus
 * ring, and its submit is a `px-12 py-4` olive block — none of which
 * those primitives express.
 */
export type CreateListingViewProps = {
  form: ListingFormViewModel;
  categories: readonly CategoryViewModel[];
  conditions: readonly ConditionViewModel[];
};

function ChevronRight() {
  return (
    <svg
      aria-hidden="true"
      className="mx-2 h-4 w-4"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M9 5l7 7-7 7"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
      />
    </svg>
  );
}

function ChevronDown() {
  return (
    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-gray-500">
      <svg
        aria-hidden="true"
        className="h-4 w-4"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M19 9l-7 7-7-7"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
        />
      </svg>
    </div>
  );
}

function CameraGlyph({ size }: { size: number }) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      fill="none"
      stroke="#4A4A4A"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
      <circle cx="12" cy="13" r="4" />
    </svg>
  );
}

const fieldClass =
  "w-full rounded-xl border border-[#EAE1D3] bg-white px-4 py-3 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#435334]/50";

export function CreateListingView({
  form,
  categories,
  conditions,
}: CreateListingViewProps) {
  return (
    <div className="min-h-screen bg-[#F9F7F2] text-[#2A2A2A] antialiased">
      <nav
        aria-label="Breadcrumb"
        className="w-full border-b border-[#EAE1D3] px-6 py-6 md:px-12"
      >
        <div className="mx-auto flex max-w-7xl items-center text-sm font-medium text-[#5A5A5A]">
          <Link className="transition-colors hover:text-[#2A2A2A]" href="/dashboard">
            Home
          </Link>
          <ChevronRight />
          <Link className="transition-colors hover:text-[#2A2A2A]" href="/dashboard">
            Listings
          </Link>
          <ChevronRight />
          <span className="text-[#2A2A2A]">Create New Listing</span>
        </div>
      </nav>

      <main className="mx-auto w-full max-w-7xl px-6 py-10 md:px-12">
        <header className="mb-10">
          {/* The breadcrumb above resolves the same route, but it reads as
              a position indicator rather than an action. This is the
              explicit way out, matching the other inner screens. */}
          <Link
            href="/dashboard"
            className="-ml-1 mb-4 inline-flex w-fit items-center gap-1.5 rounded-lg px-1 py-1 text-sm font-medium text-[#5A5A5A] transition-colors hover:bg-[#EFEADF] hover:text-[#2A2A2A]"
          >
            <span aria-hidden="true" className="material-symbols-outlined block text-lg leading-none">
              arrow_back
            </span>
            Back to dashboard
          </Link>
          <h1 className="font-display text-4xl font-normal tracking-tight text-[#435334]">
            Create New Listing
          </h1>
          <p className="mt-2 text-lg text-[#5A5A5A]">
            Fill in the details to list your item for sale.
          </p>
        </header>

        <form className="flex h-full flex-col">
          <div className="grid flex-grow grid-cols-1 gap-16 md:grid-cols-2">
            <div className="space-y-8">
              <div>
                <label className="mb-2 block text-sm font-medium" htmlFor="title">
                  Title
                </label>
                <input
                  className={fieldClass}
                  id="title"
                  name="title"
                  placeholder="Enter item title"
                  type="text"
                  defaultValue={form.title}
                />
              </div>

              <div className="flex gap-6">
                <div className="flex-1">
                  <label className="mb-2 block text-sm font-medium" htmlFor="category">
                    Category
                  </label>
                  <div className="relative">
                    <select
                      className={`${fieldClass} appearance-none text-gray-500`}
                      id="category"
                      name="category"
                      defaultValue=""
                    >
                      <option disabled value="">
                        Select category
                      </option>
                      {categories.map((category) => (
                        <option key={category.id} value={category.id}>
                          {category.label}
                        </option>
                      ))}
                    </select>
                    <ChevronDown />
                  </div>
                </div>

                <div className="flex-1">
                  <label className="mb-2 block text-sm font-medium" htmlFor="condition">
                    Condition
                  </label>
                  <div className="relative">
                    <select
                      className={`${fieldClass} appearance-none text-gray-500`}
                      id="condition"
                      name="condition"
                      defaultValue=""
                    >
                      <option disabled value="">
                        Select condition
                      </option>
                      {conditions.map((condition) => (
                        <option key={condition.id} value={condition.id}>
                          {condition.label}
                        </option>
                      ))}
                    </select>
                    <ChevronDown />
                  </div>
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium" htmlFor="price">
                  Price (₹)
                </label>
                <input
                  className={fieldClass}
                  id="price"
                  name="price"
                  placeholder="Enter price"
                  type="number"
                  defaultValue={form.priceInput}
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium" htmlFor="description">
                  Description
                </label>
                <textarea
                  className={`${fieldClass} h-48 resize-none`}
                  id="description"
                  name="description"
                  placeholder="Describe your item in detail..."
                  rows={5}
                  defaultValue={form.description}
                />
              </div>
            </div>

            <div className="space-y-6">
              <div className="mb-4">
                <h2 className="font-display text-xl font-normal text-[#435334]">
                  Add Photos
                </h2>
                <p className="mt-1 text-sm text-[#5A5A5A]">
                  Upload up to 6 images (JPG, PNG). The first image will be the cover.
                </p>
              </div>

              <button
                className="flex h-64 w-full flex-col items-center justify-center gap-4 rounded-2xl border-2 border-dashed border-[#D8CCBD] bg-[#E8E1D5] transition-colors hover:bg-[#dfd7c8]"
                type="button"
              >
                <CameraGlyph size={40} />
                <span className="text-base font-medium text-[#5A5A5A]">
                  Click to upload or drag &amp; drop
                </span>
              </button>

              <div className="grid grid-cols-5 gap-4 pt-4">
                <button
                  className="flex aspect-square items-center justify-center rounded-xl border-2 border-solid border-[#D8CCBD] bg-[#E8E1D5] transition-colors hover:bg-[#dfd7c8]"
                  type="button"
                  aria-label="Add photo"
                >
                  <CameraGlyph size={24} />
                </button>
                {[1, 2, 3, 4].map((slot) => (
                  <button
                    key={slot}
                    className="flex aspect-square items-center justify-center rounded-xl border border-solid border-[#EAE1D3] bg-[#F0EBE1] text-lg font-bold text-gray-400 transition-colors hover:bg-[#e8e1d5]"
                    type="button"
                    aria-label={`Photo slot ${slot + 1}`}
                  >
                    ..
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-16 flex justify-end border-t border-[#EAE1D3] pt-8">
            <button
              className="min-w-[240px] rounded-xl bg-[#435334] px-12 py-4 text-lg font-semibold text-white shadow-md transition-colors hover:bg-[#324027]"
              type="submit"
            >
              {form.submitLabel}
            </button>
          </div>
        </form>
      </main>

      <SiteFooter />
    </div>
  );
}
