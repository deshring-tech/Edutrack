/**
 * MODULE: In-app loading state
 *
 * Purpose        Acknowledge a tap immediately while the next screen loads.
 * Responsibility A skeleton in the shape of a typical screen. No data.
 *
 * Every screen under /app reads from the database. On a phone over patchy
 * mobile data that can take a second or two, and without this the old screen
 * simply sat there — so people tapped again, or decided it was broken. This
 * renders inside the app shell, so the header stays put and only the content
 * area changes.
 *
 * The pulse is suppressed for users who ask the OS to reduce motion (see the
 * global rule in globals.css).
 */

export default function AppLoading() {
  return (
    <div role="status" aria-live="polite" className="animate-pulse">
      <span className="sr-only">Loading…</span>

      <div className="mb-4 space-y-2" aria-hidden="true">
        <div className="h-6 w-44 rounded-md bg-[#e9e5dd]" />
        <div className="h-3.5 w-64 max-w-full rounded bg-[#efebe4]" />
      </div>

      <ul className="space-y-2.5" aria-hidden="true">
        {Array.from({ length: 4 }, (_, index) => (
          <li key={index} className="card flex items-center gap-3 p-4">
            <div className="size-11 shrink-0 rounded-full bg-[#e9e5dd]" />
            <div className="flex-1 space-y-2">
              <div className="h-3.5 w-2/5 rounded bg-[#e9e5dd]" />
              <div className="h-3 w-3/4 rounded bg-[#efebe4]" />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
