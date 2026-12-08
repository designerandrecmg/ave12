import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";

const liturgyUrl = "https://liturgia.cancaonova.com";

function getSundayDate(value: string | null) {
  if (!value || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;

  const [year, month, day] = value.split("-").map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));

  if (date.toISOString().slice(0, 10) !== value || date.getUTCDay() !== 0) return null;

  return { year, month, day };
}

export const Route = createFileRoute("/api/sunday-liturgy")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const { searchParams } = new URL(request.url);
        const date = getSundayDate(searchParams.get("date"));

        if (!date) {
          return Response.json({ error: "Informe uma data válida de domingo." }, { status: 400 });
        }

        const controller = new AbortController();
        const timeout = setTimeout(() => controller.abort(), 15000);

        try {
          const calendarResponse = await fetch(`${liturgyUrl}/wp-admin/admin-ajax.php`, {
            method: "POST",
            headers: { "Content-Type": "application/x-www-form-urlencoded" },
            body: new URLSearchParams({
              action: "widget-ajax",
              sMes: String(date.month),
              sAno: String(date.year),
              title: "",
              type: "liturgia",
              ajax: "true",
            }),
            signal: controller.signal,
          });
          if (!calendarResponse.ok) {
            throw new Error(`Calendário da liturgia respondeu com status ${calendarResponse.status}`);
          }

          const calendarHtml = await calendarResponse.text();
          const linkPattern = new RegExp(
            `href=["']([^"']*\\/liturgia\\/[^"']*\\?sDia=${date.day}&sMes=${date.month}&sAno=${date.year})["']`,
          );
          const link = calendarHtml.match(linkPattern)?.[1];
          if (!link) throw new Error("Não foi encontrada a liturgia para a data solicitada.");

          const sundayUrl = new URL(link, liturgyUrl);
          if (
            sundayUrl.hostname !== "liturgia.cancaonova.com" ||
            !sundayUrl.pathname.startsWith("/liturgia/")
          ) {
            throw new Error("O calendário retornou um endereço de liturgia inválido.");
          }

          const sundayResponse = await fetch(sundayUrl, { signal: controller.signal });
          if (!sundayResponse.ok) {
            throw new Error(`Liturgia de domingo respondeu com status ${sundayResponse.status}`);
          }

          const html = await sundayResponse.text();
          return Response.json(
            {
              date: `${date.year}-${String(date.month).padStart(2, "0")}-${String(date.day).padStart(2, "0")}`,
              html,
            },
            { headers: { "Cache-Control": "no-store" } },
          );
        } catch (error) {
          console.error("Não foi possível carregar a liturgia de domingo:", error);
          return Response.json(
            { error: "Não foi possível carregar a liturgia de domingo." },
            { status: 502 },
          );
        } finally {
          clearTimeout(timeout);
        }
      },
    },
  },
});
