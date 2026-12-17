/**
 * MODULE: Parent preview
 *
 * Purpose        Show a visitor exactly what a parent receives, instead of
 *                describing it.
 * Responsibility Static, illustrative rendering. No data access.
 * Dependencies   kind presentation (so the preview matches the real timeline).
 *
 * WHY THIS IS THE PAGE'S CENTREPIECE
 *  The product's whole argument is "parents read this". A paragraph claiming
 *  that is weak; a phone showing the thread a parent actually gets makes the
 *  case in a glance, to a tutor and a parent alike. It reuses the real kind
 *  colours and icons so the preview cannot drift from the app.
 *
 *  The content is an illustrative example and is labelled as one — it is not
 *  presented as a real family's record.
 */

import { CheckCheck } from "lucide-react";
import { presentationFor } from "@/components/kinds";
import { TIMELINE_KIND, type TimelineKind } from "@/domain/enums";

interface PreviewEntry {
  kind: TimelineKind;
  body: string;
  when: string;
  seen?: boolean;
}

const ENTRIES: PreviewEntry[] = [
  {
    kind: TIMELINE_KIND.ATTENDANCE,
    body: "Present in today's session.",
    when: "Today",
    seen: true,
  },
  {
    kind: TIMELINE_KIND.HOMEWORK,
    body: "Algebra worksheet — homework completed.",
    when: "Today",
    seen: true,
  },
  {
    kind: TIMELINE_KIND.ASSESSMENT,
    body: "Mathematics Unit Test 2: 21/25 (84%)",
    when: "Today",
  },
  {
    kind: TIMELINE_KIND.NOTE,
    body: "Aarav answered two tricky questions in front of the class today. Really strong week.",
    when: "Today · 6:40 pm",
  },
];

export function ParentPreview() {
  return (
    <figure className="mx-auto w-full max-w-[300px]">
      <div className="rounded-[2rem] bg-ink p-2 shadow-xl">
        <div className="overflow-hidden rounded-[1.6rem]">
          <div className="flex items-center gap-2.5 bg-brand-900 px-3 py-2.5">
            <div
              className="flex size-8 items-center justify-center rounded-full bg-[#7e57c2] text-[12px] font-semibold text-white"
              aria-hidden="true"
            >
              AS
            </div>
            <div className="min-w-0 text-left">
              <p className="text-[13.5px] font-semibold leading-tight text-white">
                Aarav Sharma
              </p>
              <p className="text-[10.5px] text-white/70">Grade 7 Math</p>
            </div>
          </div>

          <ol className="chat-surface space-y-1.5 px-2.5 py-3">
            {ENTRIES.map((entry) => {
              const { icon: Icon, label, color } = presentationFor(entry.kind);
              return (
                <li key={entry.body} className="flex justify-start">
                  <div className="max-w-[88%] rounded-xl bg-white px-2.5 py-1.5 text-left shadow-sm">
                    <div className="flex items-center gap-1">
                      <Icon size={11} style={{ color }} aria-hidden="true" />
                      <span className="text-[9.5px] font-bold" style={{ color }}>
                        {label}
                      </span>
                    </div>
                    <p className="text-[12px] leading-snug text-gray-800">{entry.body}</p>
                    <div className="mt-0.5 flex items-center justify-end gap-1 text-[9.5px] text-gray-400">
                      {entry.seen && (
                        <CheckCheck size={11} className="text-brand-700" aria-hidden="true" />
                      )}
                      {entry.when}
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>

      <figcaption className="mt-3 text-center text-[11.5px] text-gray-400">
        An example of what a parent sees
      </figcaption>
    </figure>
  );
}
