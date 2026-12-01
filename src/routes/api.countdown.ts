import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";

function getSaoPauloDateParts() {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Sao_Paulo",
    year: "numeric",
    month: "numeric",
    day: "numeric",
  }).formatToParts(new Date());

  const values = Object.fromEntries(
    parts.filter((part) => part.type !== "literal").map((part) => [part.type, Number(part.value)]),
  );

  return { year: values.year, month: values.month, day: values.day };
}

export const Route = createFileRoute("/api/countdown")({
  server: {
    handlers: {
      GET: () => {
        const now = Date.now();
        const today = getSaoPauloDateParts();

        let targetYear = today.year;
        const targetUtc = Date.UTC(targetYear, 0, 26, 23);

        if (now >= targetUtc) {
          targetYear += 1;
        }

        const targetTime = Date.UTC(targetYear, 0, 26, 23);
        const remainingMilliseconds = Math.max(0, targetTime - now);
        const remainingSeconds = Math.floor(remainingMilliseconds / 1000);

        const days = Math.floor(remainingSeconds / 86400);
        const hours = Math.floor((remainingSeconds % 86400) / 3600);
        const minutes = Math.floor((remainingSeconds % 3600) / 60);
        const seconds = remainingSeconds % 60;

        return Response.json(
          {
            target: new Date(targetTime).toISOString(),
            targetDate: `${targetYear}-01-26`,
            remainingMilliseconds,
            remaining: { days, hours, minutes, seconds },
          },
          {
            headers: {
              "Cache-Control": "no-store",
            },
          },
        );
      },
    },
  },
});
