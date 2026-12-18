import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  ChevronDown,
  Clock,
  CloudSun,
  ExternalLink,
  Facebook,
  Film,
  Instagram,
  Link2,
  MapPin,
  MessageCircle,
  Newspaper,
  Phone,
  Quote,
  Radio,
  RefreshCw,
} from "lucide-react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { type CSSProperties, type ReactNode, useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/site/Reveal";
import { SectionTitle } from "@/components/site/Section";
import { NewsImage } from "@/components/site/NewsImage";
import { JubileeCountdown } from "@/components/site/JubileeCountdown";
import { parish, formatDate, type NewsPost } from "@/data/site";
import { fetchNews, fetchSaintOfDay, fetchSchedules, type SaintOfDayInfo } from "@/lib/content";
import heroImg from "@/assets/hero-igreja.jpeg";
import interiorImg from "@/assets/interior-igreja.jpeg";
import comunidadeImg from "@/assets/comunidade.jpg";
import paroquiaLogo from "@/assets/PAROQUIA.svg";
import jubileeMemoriesLogo from "@/assets/IMG LOGO AND MEMORIA.svg";

export const Route = createFileRoute("/")({
  loader: async () => ({
    news: await fetchNews(),
    schedules: await fetchSchedules(),
  }),
  component: Home,
  head: () => ({
    meta: [
      { title: "Paróquia Nossa Senhora Aparecida — Site oficial" },
      {
        name: "description",
        content:
          "Notícias, agenda litúrgica, horários de missas, galeria de fotos, Jubileu de Prata e Show de Prêmios da Paróquia Nossa Senhora Aparecida.",
      },
      { property: "og:title", content: "Paróquia Nossa Senhora Aparecida — Site oficial" },
      {
        property: "og:description",
        content: "O canal oficial de comunicação da nossa comunidade paroquial.",
      },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
});

const quickCardGroups = [
  {
    title: "Informações e serviços",
    cards: [
      {
        icon: Link2,
        title: "Acesso rápido",
        text: "Horários, grupos e canais oficiais em um só lugar.",
        to: "/link-bio",
      },
      { icon: Clock, title: "Missas", text: "Sex 7h · Sáb 19h30 · Dom 8h, 18h", to: "/horarios" },
      {
        icon: Phone,
        title: "Secretaria",
        text: `${parish.phone} · Seg–sex 08h–11h30, 13h30–18h · Sáb 08h–12h`,
        to: "/horarios",
      },
      {
        icon: CalendarDays,
        title: "Confissões",
        text: "Qua 14h–16h · Sex 8h30–11h · Sáb 8h30–11h",
        to: "/horarios",
      },
      {
        icon: MapPin,
        title: "Localização",
        text: "Praça Nossa Senhora Aparecida · Vila Esperança",
        href: parish.maps,
      },
    ],
  },
  {
    title: "Canais da comunidade",
    cards: [
      {
        icon: Radio,
        title: "Rádio Colmeia",
        text: "Ouça ao vivo a programação da Rádio Colmeia e entre em contato com a comunidade.",
        href: "https://colmeiafm.com.br/",
      },
      {
        icon: MessageCircle,
        title: "WhatsApp",
        text: "Fale com a secretaria",
        href: parish.whatsapp,
      },
      {
        icon: Instagram,
        title: "Instagram",
        text: "@pnsa_mga",
        href: parish.instagram,
      },
      {
        icon: Facebook,
        title: "Facebook",
        text: "@pnsa.maringa",
        href: "https://www.facebook.com/pnsa.maringa",
      },
    ],
  },
];

type LiturgyReading = {
  reference?: string;
  title?: string;
  text?: string;
  refrain?: string;
};

type LiturgyText = { label: string; text: string };

type DailyLiturgy = {
  date: string;
  celebration: string;
  liturgicalSeason: string;
  liturgicalColor: string;
  readings: Array<{ label: string; entries: LiturgyReading[] }>;
  prayers: LiturgyText[];
  antiphons: LiturgyText[];
};

type DailyLiturgyState =
  { status: "loading" } | { status: "loaded"; liturgy: DailyLiturgy } | { status: "error" };

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function getReadings(value: unknown): LiturgyReading[] {
  if (!Array.isArray(value)) return [];

  return value.flatMap((reading) => {
    if (!isRecord(reading)) return [];
    const entry: LiturgyReading = {
      reference: typeof reading.referencia === "string" ? reading.referencia : undefined,
      title: typeof reading.titulo === "string" ? reading.titulo : undefined,
      text: typeof reading.texto === "string" ? reading.texto : undefined,
      refrain: typeof reading.refrao === "string" ? reading.refrao : undefined,
    };
    return Object.values(entry).some(Boolean) ? [entry] : [];
  });
}

function getLiturgyTexts(
  value: unknown,
  fields: Array<{ key: string; label: string }>,
): LiturgyText[] {
  if (!isRecord(value)) return [];

  return fields.flatMap(({ key, label }) => {
    const text = value[key];
    return typeof text === "string" && text.trim() ? [{ label, text }] : [];
  });
}

function getLiturgicalSeason(celebration: string): string {
  if (/tempo comum/i.test(celebration)) return "Tempo Comum";
  if (/advento/i.test(celebration)) return "Tempo do Advento";
  if (/natal/i.test(celebration)) return "Tempo do Natal";
  if (/quaresma/i.test(celebration)) return "Tempo da Quaresma";
  if (/páscoa|pascal/i.test(celebration)) return "Tempo Pascal";
  return "Tempo litúrgico conforme a celebração";
}

function getLiturgicalColorStyle(color: string): CSSProperties {
  const normalized = color
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim()
    .toLowerCase();

  const colors: Record<string, CSSProperties> = {
    verde: { backgroundColor: "#2e7d32", color: "#ffffff" },
    roxo: { backgroundColor: "#6a1b9a", color: "#ffffff" },
    violeta: { backgroundColor: "#6a1b9a", color: "#ffffff" },
    branco: { backgroundColor: "#ffffff", color: "#1f2937", border: "1px solid #d1d5db" },
    vermelho: { backgroundColor: "#c62828", color: "#ffffff" },
    rosa: { backgroundColor: "#ad1457", color: "#ffffff" },
    preto: { backgroundColor: "#212121", color: "#ffffff" },
    dourado: { backgroundColor: "#b8860b", color: "#ffffff" },
  };

  return colors[normalized] ?? {};
}

function renderVerseText(text: string): ReactNode[] {
  const verseMarkers = /(^|[\s.!?;:])(\d{1,3}(?:[a-z](?=[A-ZÀ-ÖØ-Þ]))?)(?=\s?[A-Za-zÀ-ÖØ-öø-ÿ“])/g;
  const parts: ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = verseMarkers.exec(text)) !== null) {
    const verseStart = match.index + match[1].length;
    parts.push(text.slice(lastIndex, verseStart));
    parts.push(
      <sup key={verseStart} className="ml-0.5 align-super text-[0.7em] leading-none">
        {match[2]}
      </sup>,
    );
    lastIndex = verseStart + match[2].length;
  }

  parts.push(text.slice(lastIndex));
  return parts;
}

function parseDailyLiturgy(value: unknown): DailyLiturgy | null {
  if (
    !isRecord(value) ||
    typeof value.data !== "string" ||
    typeof value.liturgia !== "string" ||
    typeof value.cor !== "string" ||
    !isRecord(value.leituras) ||
    !isRecord(value.oracoes) ||
    !isRecord(value.antifonas)
  ) {
    return null;
  }

  const readings = [
    { label: "1ª leitura", entries: getReadings(value.leituras.primeiraLeitura) },
    { label: "Salmo", entries: getReadings(value.leituras.salmo) },
    { label: "2ª leitura", entries: getReadings(value.leituras.segundaLeitura) },
    { label: "Evangelho", entries: getReadings(value.leituras.evangelho) },
  ].filter((reading) => reading.entries.length > 0);
  const prayers = getLiturgyTexts(value.oracoes, [
    { key: "coleta", label: "Oração da coleta" },
    { key: "oferendas", label: "Oração sobre as oferendas" },
    { key: "comunhao", label: "Oração depois da comunhão" },
  ]);
  const antiphons = getLiturgyTexts(value.antifonas, [
    { key: "entrada", label: "Antífona de entrada" },
    { key: "comunhao", label: "Antífona de comunhão" },
  ]);

  if (
    readings.length === 0 ||
    !readings.some((reading) => reading.entries.some((entry) => entry.text))
  ) {
    return null;
  }

  return {
    date: value.data,
    celebration: value.liturgia,
    liturgicalSeason: getLiturgicalSeason(value.liturgia),
    liturgicalColor: value.cor,
    readings,
    prayers,
    antiphons,
  };
}

function parseArchivedSundayLiturgy(value: unknown): DailyLiturgy | null {
  if (!isRecord(value) || typeof value.date !== "string" || typeof value.html !== "string") {
    return null;
  }

  const document = new DOMParser().parseFromString(value.html, "text/html");
  const celebration = document.querySelector(".entry-title")?.textContent?.trim();
  const color = document
    .querySelector(".cor-liturgica")
    ?.textContent?.replace(/^Cor Litúrgica:\s*/i, "")
    .trim();

  if (!celebration || !color) return null;

  const date = new Date(`${value.date}T00:00:00Z`);
  const formattedDate = new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
  const readings = Array.from(document.querySelectorAll("#leituraTab a")).flatMap((tab) => {
    const paneId = tab.getAttribute("href")?.slice(1);
    const pane = paneId ? document.getElementById(paneId) : null;
    const label = tab.querySelector(".tipo-titulo")?.textContent?.trim();
    const reference = tab.querySelector(".referencia")?.textContent?.trim();

    if (!pane || !label) return [];

    const text = Array.from(pane.querySelectorAll("p"))
      .map((paragraph) => paragraph.textContent?.trim())
      .filter((paragraph): paragraph is string => Boolean(paragraph))
      .join("\n");

    return text ? [{ label, entries: [{ reference, text }] }] : [];
  });

  if (readings.length === 0) return null;

  return {
    date: formattedDate,
    celebration,
    liturgicalSeason: getLiturgicalSeason(celebration),
    liturgicalColor: color,
    readings,
    prayers: [],
    antiphons: [],
  };
}

function DailyLiturgySection() {
  const [state, setState] = useState<DailyLiturgyState>({ status: "loading" });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    let isActive = true;
    const timeout = window.setTimeout(() => controller.abort(), 12000);
    setState({ status: "loading" });

    const loadLiturgy = async () => {
      const now = new Date();
      const saoPauloWeekday = new Intl.DateTimeFormat("en-US", {
        weekday: "long",
        timeZone: "America/Sao_Paulo",
      }).format(now);
      let response: Response;
      let liturgy: DailyLiturgy | null;

      if (saoPauloWeekday === "Saturday") {
        const dateParts = new Intl.DateTimeFormat("en-US", {
          timeZone: "America/Sao_Paulo",
          year: "numeric",
          month: "2-digit",
          day: "2-digit",
        }).formatToParts(now);
        const parts = Object.fromEntries(
          dateParts
            .filter((part) => part.type !== "literal")
            .map((part) => [part.type, Number(part.value)]),
        );
        const nextDay = new Date(Date.UTC(parts.year, parts.month - 1, parts.day + 1));
        const sundayDate = nextDay.toISOString().slice(0, 10);

        response = await fetch(`/api/sunday-liturgy?date=${sundayDate}`, {
          signal: controller.signal,
        });
        if (!response.ok) {
          throw new Error(`Liturgia de domingo respondeu com status ${response.status}`);
        }
        liturgy = parseArchivedSundayLiturgy(await response.json());
        if (!liturgy) throw new Error("A resposta da liturgia de domingo está em formato inválido");
      } else {
        response = await fetch("https://liturgia.up.railway.app/v2/", {
          signal: controller.signal,
        });
        if (!response.ok) throw new Error(`Liturgia API respondeu com status ${response.status}`);
        liturgy = parseDailyLiturgy(await response.json());
        if (!liturgy) throw new Error("A resposta da Liturgia API está em formato inválido");
      }

      if (isActive) setState({ status: "loaded", liturgy });
    };

    void loadLiturgy().catch((error: unknown) => {
      if (!isActive) return;
      console.error("Não foi possível carregar a liturgia diária:", error);
      setState({ status: "error" });
    });

    return () => {
      isActive = false;
      window.clearTimeout(timeout);
      controller.abort();
    };
  }, [attempt]);

  return (
    <section className="section-y">
      <div className="container-page">
        <SectionTitle
          eyebrow="Liturgia diária"
          title="A Palavra de Deus para hoje"
          description="Celebração e leituras da Igreja Católica Apostólica Romana."
        />
        <details open className="surface-card group mt-10 overflow-hidden">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset marker:content-none md:p-8">
            <span className="text-base font-semibold">Liturgia do dia</span>
            <ChevronDown
              className="size-5 shrink-0 text-muted-foreground transition-transform group-open:rotate-180"
              aria-hidden
            />
          </summary>
          <div className="border-t border-border p-6 md:p-8" aria-live="polite">
            {state.status === "loading" && (
              <p className="text-sm text-muted-foreground">Carregando a liturgia de hoje…</p>
            )}
            {state.status === "error" && (
              <div className="flex flex-wrap items-center justify-between gap-4">
                <p className="text-sm text-muted-foreground">
                  Não foi possível carregar a liturgia diária. Tente novamente em instantes.
                </p>
                <Button
                  type="button"
                  variant="outline"
                  className="rounded-full"
                  onClick={() => setAttempt((current) => current + 1)}
                >
                  Tentar novamente <RefreshCw className="size-4" aria-hidden />
                </Button>
              </div>
            )}
            {state.status === "loaded" && (
              <>
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <p className="text-sm font-medium text-primary">
                      {state.liturgy.date} · {state.liturgy.liturgicalSeason}
                    </p>
                    <h3 className="mt-1 text-xl font-semibold">{state.liturgy.celebration}</h3>
                  </div>
                  <span
                    className="rounded-full bg-accent px-3 py-1 text-sm text-accent-foreground"
                    style={getLiturgicalColorStyle(state.liturgy.liturgicalColor)}
                  >
                    Cor litúrgica: {state.liturgy.liturgicalColor}
                  </span>
                </div>
                <div className="mt-8 space-y-6">
                  {state.liturgy.readings.map((reading) => (
                    <section key={reading.label} className="rounded-2xl bg-surface p-5 md:p-6">
                      <h4 className="flex items-center gap-2 text-base font-semibold">
                        <BookOpen className="size-4 text-primary" aria-hidden />
                        {reading.label}
                      </h4>
                      <div className="mt-4 space-y-5">
                        {reading.entries.map((entry, index) => (
                          <article key={`${entry.reference ?? reading.label}-${index}`}>
                            {entry.reference && (
                              <p className="text-sm font-medium text-primary">{entry.reference}</p>
                            )}
                            {entry.title && (
                              <h5 className="mt-1 text-sm font-semibold">{entry.title}</h5>
                            )}
                            {entry.refrain && (
                              <p className="mt-3 text-sm font-medium italic">
                                Refrão: {entry.refrain}
                              </p>
                            )}
                            {entry.text && (
                              <p className="mt-3 whitespace-pre-line text-sm leading-7 text-muted-foreground">
                                {renderVerseText(entry.text)}
                              </p>
                            )}
                          </article>
                        ))}
                      </div>
                    </section>
                  ))}
                </div>
                {state.liturgy.prayers.length > 0 && (
                  <section className="mt-8">
                    <h4 className="text-lg font-semibold">Orações da celebração</h4>
                    <div className="mt-4 grid gap-4 md:grid-cols-3">
                      {state.liturgy.prayers.map((prayer) => (
                        <article key={prayer.label} className="rounded-2xl bg-surface p-5">
                          <h5 className="text-sm font-semibold">{prayer.label}</h5>
                          <p className="mt-3 whitespace-pre-line text-sm leading-7 text-muted-foreground">
                            {prayer.text}
                          </p>
                        </article>
                      ))}
                    </div>
                  </section>
                )}
                {state.liturgy.antiphons.length > 0 && (
                  <section className="mt-8">
                    <h4 className="text-lg font-semibold">Antífonas</h4>
                    <div className="mt-4 grid gap-4 md:grid-cols-2">
                      {state.liturgy.antiphons.map((antiphon) => (
                        <article key={antiphon.label} className="rounded-2xl bg-surface p-5">
                          <h5 className="text-sm font-semibold">{antiphon.label}</h5>
                          <p className="mt-3 whitespace-pre-line text-sm leading-7 text-muted-foreground">
                            {antiphon.text}
                          </p>
                        </article>
                      ))}
                    </div>
                  </section>
                )}
              </>
            )}
          </div>
        </details>
      </div>
    </section>
  );
}

type SaintOfDayState =
  { status: "loading" } | { status: "loaded"; saint: SaintOfDayInfo } | { status: "error" };

type WeatherResponse = {
  current: {
    time: string;
    temperature_2m: number;
    relative_humidity_2m: number;
    apparent_temperature: number;
    weather_code: number;
    precipitation: number;
    cloud_cover: number;
    wind_speed_10m: number;
    wind_gusts_10m: number;
    wind_direction_10m: number;
    surface_pressure: number;
  };
  daily: {
    time: string[];
    weather_code: number[];
    temperature_2m_max: number[];
    temperature_2m_min: number[];
    precipitation_probability_max: number[];
    precipitation_sum: number[];
    wind_speed_10m_max: number[];
    wind_direction_10m_dominant: number[];
    uv_index_max: number[];
    sunrise: string[];
    sunset: string[];
  };
};

type WeatherState =
  | { status: "loading" }
  | {
      status: "loaded";
      current: WeatherResponse["current"];
      forecast: WeatherResponse["daily"];
    }
  | { status: "error"; message: string };

function formatForecastDay(date: string): string {
  return new Intl.DateTimeFormat("pt-BR", {
    weekday: "short",
    day: "2-digit",
    month: "short",
    timeZone: "UTC",
  }).format(new Date(`${date}T12:00:00Z`));
}

function formatForecastTime(dateTime: string): string {
  return dateTime.includes("T") ? dateTime.slice(11, 16) : dateTime.slice(0, 5);
}

function getWeatherDescription(code: number): string {
  if (code === 0) return "Céu limpo";
  if (code === 1) return "Predominantemente limpo";
  if (code === 2) return "Parcialmente nublado";
  if (code === 3) return "Nublado";
  if (code === 45 || code === 48) return "Neblina";
  if ([51, 53, 55, 56, 57].includes(code)) return "Garoa";
  if ([61, 63, 65, 66, 67, 80, 81, 82].includes(code)) return "Chuva";
  if ([71, 73, 75, 77, 85, 86].includes(code)) return "Neve";
  if ([95, 96, 99].includes(code)) return "Tempestade";
  return "Condição indisponível";
}

function MaringaWeather() {
  const [state, setState] = useState<WeatherState>({ status: "loading" });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    let isActive = true;

    const loadWeather = async () => {
      try {
        const params = new URLSearchParams({
          latitude: "-23.4205",
          longitude: "-51.9333",
          current:
            "temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,cloud_cover,wind_speed_10m,wind_gusts_10m,wind_direction_10m,surface_pressure",
          daily:
            "weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,precipitation_sum,wind_speed_10m_max,wind_direction_10m_dominant,uv_index_max,sunrise,sunset",
          forecast_days: "15",
          timezone: "America/Sao_Paulo",
        });
        const response = await fetch(`https://api.open-meteo.com/v1/forecast?${params}`, {
          signal: controller.signal,
        });
        if (!response.ok) {
          throw new Error(`Open-Meteo respondeu com status ${response.status}.`);
        }

        const data = (await response.json()) as WeatherResponse;
        const forecast = data.daily;
        if (
          !data.current ||
          ![
            data.current.temperature_2m,
            data.current.relative_humidity_2m,
            data.current.apparent_temperature,
            data.current.precipitation,
            data.current.weather_code,
            data.current.cloud_cover,
            data.current.wind_speed_10m,
            data.current.wind_gusts_10m,
            data.current.wind_direction_10m,
            data.current.surface_pressure,
          ].every(Number.isFinite) ||
          !forecast ||
          !Array.isArray(forecast.time) ||
          forecast.time.length !== 15 ||
          ![
            forecast.weather_code,
            forecast.temperature_2m_max,
            forecast.temperature_2m_min,
            forecast.precipitation_probability_max,
            forecast.precipitation_sum,
            forecast.wind_speed_10m_max,
            forecast.wind_direction_10m_dominant,
            forecast.uv_index_max,
          ].every(
            (values) =>
              Array.isArray(values) &&
              values.length === forecast.time.length &&
              values.every(Number.isFinite),
          ) ||
          ![forecast.sunrise, forecast.sunset].every(
            (values) => Array.isArray(values) && values.length === forecast.time.length,
          )
        ) {
          throw new Error("A resposta da previsão do tempo está em formato inválido.");
        }

        if (isActive) setState({ status: "loaded", current: data.current, forecast });
      } catch (error) {
        if (!isActive || (error instanceof Error && error.name === "AbortError")) return;
        console.error("Não foi possível carregar o clima de Maringá:", error);
        setState({
          status: "error",
          message:
            error instanceof Error ? error.message : "Não foi possível carregar a previsão.",
        });
      }
    };

    void loadWeather();
    const refresh = setInterval(() => void loadWeather(), 600000);

    return () => {
      isActive = false;
      controller.abort();
      clearInterval(refresh);
    };
  }, [attempt]);

  return (
    <div
      className="mt-2.5 w-full max-w-[24rem] rounded-[1.35rem] border border-[oklch(1_0_0/22%)] bg-[oklch(0.2_0.025_250/92%)] p-3 text-white shadow-[0_16px_40px_oklch(0_0_0/22%)] backdrop-blur-xl"
      aria-live="polite"
    >
      <div className="flex items-center gap-2">
        <CloudSun className="size-5 shrink-0 text-[oklch(1_0_0/85%)]" aria-hidden />
        <div>
          <p className="text-xs font-semibold">Maringá, Paraná</p>
          {state.status === "loading" && (
            <p className="text-[0.65rem] text-[oklch(1_0_0/68%)]">Carregando clima atual…</p>
          )}
          {state.status === "error" && (
            <button
              type="button"
              className="text-left text-[0.65rem] text-[oklch(1_0_0/75%)] underline underline-offset-2"
              onClick={() => setAttempt((current) => current + 1)}
            >
              Clima indisponível: {state.message} · tentar novamente
            </button>
          )}
          {state.status === "loaded" && (
            <p className="text-[0.65rem] text-[oklch(1_0_0/72%)]">
              {getWeatherDescription(state.current.weather_code)}
            </p>
          )}
        </div>
        {state.status === "loaded" && (
          <div className="ml-auto text-right">
            <p className="text-2xl font-semibold leading-none tabular-nums">
              {Math.round(state.current.temperature_2m)}°
            </p>
            <p className="mt-1 text-[0.58rem] text-[oklch(1_0_0/68%)]">
              Sensação {Math.round(state.current.apparent_temperature)}°
            </p>
          </div>
        )}
      </div>
      {state.status === "loaded" && (
        <div className="mt-2 grid grid-cols-2 gap-1 border-t border-[oklch(1_0_0/14%)] pt-2 text-[0.62rem] text-[oklch(1_0_0/72%)]">
          <p className="col-span-2">
            Atualizado em {state.current.time.replace("T", " ").slice(0, 16)}
          </p>
          <p>Umidade {state.current.relative_humidity_2m}%</p>
          <p>Chuva atual {state.current.precipitation} mm</p>
          <p>Vento {Math.round(state.current.wind_speed_10m)} km/h</p>
          <p>Rajadas {Math.round(state.current.wind_gusts_10m)} km/h</p>
          <p>Direção do vento {state.current.wind_direction_10m}°</p>
          <p>Nuvens {state.current.cloud_cover}%</p>
          <p>Pressão {Math.round(state.current.surface_pressure)} hPa</p>
        </div>
      )}
      {state.status === "loaded" && (
        <details className="mt-3 border-t border-[oklch(1_0_0/14%)] pt-2">
          <summary className="cursor-pointer list-none text-xs font-medium text-white/90 marker:content-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70">
            Ver previsão dos próximos {state.forecast.time.length} dias
          </summary>
          <div className="mt-3">
            <div className="mb-1 flex flex-wrap items-center justify-between gap-2 text-[0.62rem] text-white/80">
              <span>Temperaturas (°C)</span>
              <span className="flex gap-2">
                <span className="text-amber-200">● Máx.</span>
                <span className="text-sky-200">● Mín.</span>
              </span>
            </div>
            <div className="h-40 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                  data={state.forecast.time.map((date, index) => ({
                    day: formatForecastDay(date),
                    max: state.forecast.temperature_2m_max[index],
                    min: state.forecast.temperature_2m_min[index],
                  }))}
                  margin={{ top: 8, right: 4, left: -24, bottom: 0 }}
                >
                  <CartesianGrid stroke="rgba(255,255,255,0.14)" strokeDasharray="3 3" />
                  <XAxis
                    dataKey="day"
                    tick={{ fill: "rgba(255,255,255,0.72)", fontSize: 9 }}
                    tickLine={false}
                    axisLine={false}
                  />
                  <YAxis
                    tick={{ fill: "rgba(255,255,255,0.62)", fontSize: 9 }}
                    tickLine={false}
                    axisLine={false}
                    unit="°"
                  />
                  <Tooltip
                    contentStyle={{
                      background: "rgba(24, 34, 45, 0.94)",
                      border: "1px solid rgba(255,255,255,0.18)",
                      borderRadius: "12px",
                      color: "#fff",
                      fontSize: "11px",
                    }}
                    formatter={(value, name) => [
                      `${value}°C`,
                      name === "max" ? "Máxima" : "Mínima",
                    ]}
                  />
                  <Area
                    type="monotone"
                    dataKey="max"
                    name="max"
                    stroke="#fbbf24"
                    fill="#fbbf24"
                    fillOpacity={0.14}
                    strokeWidth={2}
                  />
                  <Area
                    type="monotone"
                    dataKey="min"
                    name="min"
                    stroke="#7dd3fc"
                    fill="#7dd3fc"
                    fillOpacity={0.1}
                    strokeWidth={2}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-2 divide-y divide-white/10">
              {state.forecast.time.map((date, index) => (
                <div
                  key={date}
                  className="grid grid-cols-[1.1fr_1fr_0.9fr] items-center gap-2 py-2 text-[0.65rem]"
                >
                  <div>
                    <p className="font-medium capitalize">{formatForecastDay(date)}</p>
                    <p className="text-[0.58rem] text-white/65">
                      {getWeatherDescription(state.forecast.weather_code[index])}
                    </p>
                  </div>
                  <p className="text-center text-white/80">
                    {Math.round(state.forecast.temperature_2m_min[index])}° /{" "}
                    <span className="font-semibold text-white">
                      {Math.round(state.forecast.temperature_2m_max[index])}°
                    </span>
                  </p>
                  <p className="text-right text-sky-100">
                    Chuva {state.forecast.precipitation_probability_max[index]}% ·{" "}
                    {state.forecast.precipitation_sum[index]} mm
                  </p>
                  <div className="col-span-3 mt-1 grid grid-cols-2 gap-x-2 gap-y-1 text-[0.58rem] text-white/65">
                    <p>
                      Vento máx. {Math.round(state.forecast.wind_speed_10m_max[index])} km/h ·{" "}
                      direção {state.forecast.wind_direction_10m_dominant[index]}°
                    </p>
                    <p>Índice UV máx. {state.forecast.uv_index_max[index]}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-2 grid grid-cols-2 gap-2 text-[0.6rem] text-white/75">
              <p>Nascer do sol: {formatForecastTime(state.forecast.sunrise[0])}</p>
              <p>Pôr do sol: {formatForecastTime(state.forecast.sunset[0])}</p>
            </div>
            <p className="mt-2 text-[0.55rem] text-white/50">
              Previsão sujeita a alterações. Fonte:{" "}
              <a
                href="https://open-meteo.com/"
                target="_blank"
                rel="noreferrer"
                className="underline underline-offset-2"
              >
                Open-Meteo (gratuito)
              </a>
              .
            </p>
          </div>
        </details>
      )}
    </div>
  );
}

function SaintOfDaySection() {
  const [state, setState] = useState<SaintOfDayState>({ status: "loading" });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let isActive = true;
    setState({ status: "loading" });

    fetchSaintOfDay()
      .then((saint) => {
        if (isActive) setState({ status: "loaded", saint });
      })
      .catch((error: unknown) => {
        if (!isActive) return;
        console.error("Não foi possível carregar o santo do dia:", error);
        setState({ status: "error" });
      });

    return () => {
      isActive = false;
    };
  }, [attempt]);

  return (
    <section className="section-y">
      <div className="container-page">
        <SectionTitle
          eyebrow="Santo do dia"
          title="Exemplos de fé para hoje"
          description="Conheça o santo celebrado neste dia."
        />
        <details open className="surface-card group mt-10 overflow-hidden">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset marker:content-none md:p-8">
            <span className="text-base font-semibold">Santo do dia</span>
            <ChevronDown
              className="size-5 shrink-0 text-muted-foreground transition-transform group-open:rotate-180"
              aria-hidden
            />
          </summary>
          <div className="border-t border-border p-6 md:p-8" aria-live="polite">
            {state.status === "loading" && (
              <p className="text-sm text-muted-foreground">Carregando o santo do dia…</p>
            )}
            {state.status === "error" && (
              <div className="flex flex-wrap items-center justify-between gap-4">
                <p className="text-sm text-muted-foreground">
                  Não foi possível carregar o santo do dia. Tente novamente em instantes.
                </p>
                <Button
                  type="button"
                  variant="outline"
                  className="rounded-full"
                  onClick={() => setAttempt((current) => current + 1)}
                >
                  Tentar novamente <RefreshCw className="size-4" aria-hidden />
                </Button>
              </div>
            )}
            {state.status === "loaded" && (
              <div className="flex flex-wrap items-start justify-between gap-6">
                <div>
                  <h3 className="text-xl font-semibold">{state.saint.name}</h3>
                  {state.saint.description && (
                    <p className="mt-3 max-w-3xl text-sm leading-7 text-muted-foreground">
                      {state.saint.description}
                    </p>
                  )}
                </div>
                <a
                  href={state.saint.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-medium text-primary underline-offset-4 hover:underline"
                >
                  Conhecer a história <ExternalLink className="size-4" aria-hidden />
                </a>
              </div>
            )}
          </div>
        </details>
      </div>
    </section>
  );
}

function Home() {
  const { news, schedules } = Route.useLoaderData() as {
    news: NewsPost[];
    schedules: Array<{ title: string; items: string[] }>;
  };
  const latest = news.slice(0, 3);

  return (
    <>
      <section className="relative isolate flex min-h-[92vh] flex-col overflow-hidden">
        <img
          src={heroImg}
          alt="Fachada da Igreja Matriz Nossa Senhora Aparecida ao entardecer"
          width={1920}
          height={1080}
          className="absolute inset-0 size-full object-cover"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-[linear-gradient(180deg,oklch(0.145_0_0/70%),oklch(0.145_0_0/45%),oklch(0.145_0_0/85%))]"
        />
        <div className="container-page pointer-events-none relative z-10 flex justify-center pt-24 sm:absolute sm:inset-x-0 sm:top-24 sm:justify-end sm:pt-0">
          <div className="pointer-events-auto w-full max-w-[18rem]">
            <JubileeCountdown variant="home" />
          </div>
        </div>
        <div className="container-page relative flex flex-1 flex-col justify-end pt-8 pb-12 sm:min-h-[92vh] sm:flex-none sm:pt-36 sm:pb-20">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-[oklch(1_0_0/25%)] bg-[oklch(1_0_0/12%)] px-4 py-1.5 text-xs font-medium tracking-wide text-[oklch(1_0_0)] uppercase backdrop-blur-md">
              Portal Oficial · Jubileu de Prata
            </span>
            <h1 className="mt-6 max-w-4xl text-4xl leading-[1.05] font-semibold text-[oklch(1_0_0)] sm:text-6xl md:text-7xl">
              Paróquia Nossa Senhora Aparecida
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[oklch(1_0_0/78%)]">
              Uma comunidade de fé em {parish.city}. Aqui você encontra a agenda das celebrações, as
              notícias da paróquia e todos os canais para caminhar conosco.
            </p>
          </Reveal>
          <Reveal delay={0.12} className="mt-9 flex flex-wrap gap-3">
            <Button asChild size="lg" className="rounded-full">
              <a
                href={`${parish.whatsapp}?text=${encodeURIComponent("Quero comprar a camiseta do jubileu")}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                Comprar camiseta <ArrowRight className="size-4" aria-hidden />
              </a>
            </Button>
            <Button asChild size="lg" variant="secondary" className="rounded-full">
              <a href={parish.ticketsUrl} target="_blank" rel="noopener noreferrer">
                Comprar cartela
              </a>
            </Button>
            <Button asChild size="lg" variant="secondary" className="rounded-full">
              <a href="https://colmeiafm.com.br/" target="_blank" rel="noopener noreferrer">
                Ouvir rádio <Radio className="size-4" aria-hidden />
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="rounded-full border-[oklch(1_0_0/35%)] bg-[oklch(1_0_0/10%)] text-[oklch(1_0_0)] backdrop-blur-md hover:bg-[oklch(1_0_0/20%)] hover:text-[oklch(1_0_0)]"
            >
              <Link to="/a-paroquia">Conheça a paróquia</Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="rounded-full border-[oklch(1_0_0/35%)] bg-[oklch(1_0_0/10%)] text-[oklch(1_0_0)] backdrop-blur-md hover:bg-[oklch(1_0_0/20%)] hover:text-[oklch(1_0_0)]"
            >
              <Link to="/centro-catequetico">Conhecer o Centro Catequético</Link>
            </Button>
          </Reveal>
        </div>
      </section>

      <section className="section-y bg-surface">
        <div className="container-page">
          <SectionTitle
            eyebrow="Acesso rápido"
            title="Tudo o que você precisa, em um toque"
            description="Os serviços mais procurados da comunidade, sempre à mão."
          />
          {quickCardGroups.map((group) => (
            <div key={group.title} className="mt-8 first:mt-10">
              <h3 className="text-sm font-semibold text-muted-foreground">{group.title}</h3>
              <div className="mt-4 grid items-start gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {group.cards.map((card, i) => {
                  const content = (
                    <>
                      <span className="flex size-11 items-center justify-center rounded-2xl bg-accent text-accent-foreground">
                        <card.icon className="size-5" aria-hidden />
                      </span>
                      <h4 className="mt-5 text-base font-semibold">{card.title}</h4>
                      <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                        {card.text}
                      </p>
                    </>
                  );
                  return (
                    <Reveal key={card.title} delay={i * 0.05}>
                      {card.to ? (
                        <Link to={card.to} className="surface-card block p-6">
                          {content}
                        </Link>
                      ) : (
                        <a
                          href={card.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="surface-card block p-6"
                        >
                          {content}
                        </a>
                      )}
                    </Reveal>
                  );
                })}
                {group.cards.some((card) => card.title === "Localização") && <MaringaWeather />}
                {group.title === "Informações e serviços" && (
                  <Reveal delay={group.cards.length * 0.05} className="sm:col-span-2 lg:col-span-3">
                    <div className="overflow-hidden rounded-3xl border border-white/25 bg-gradient-to-br from-[#5b3928] via-[#34241b] to-[#17110d] text-white shadow-xl">
                      <a
                        href="/ave12#jubilee-videos"
                        className="group relative block p-4 focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-white sm:p-6"
                      >
                        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_12%_0%,rgba(255,224,184,0.28),transparent_55%)]" />
                        <div className="relative grid gap-5 md:grid-cols-[minmax(15rem,0.8fr)_minmax(0,1.2fr)]">
                          <div className="flex min-h-40 items-center justify-center overflow-hidden rounded-2xl border border-white/25 bg-white/10 p-5 shadow-lg backdrop-blur-xl sm:min-h-48">
                            <img
                              src={jubileeMemoriesLogo}
                              alt=""
                              className="max-h-36 w-full object-contain transition duration-500 group-hover:scale-105 sm:max-h-40"
                            />
                          </div>
                          <div className="flex flex-col items-start justify-center py-2">
                            <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3 py-1 text-xs font-medium text-white/85 backdrop-blur-xl">
                              <Film className="size-3.5 text-primary" aria-hidden />
                              Documentário do Jubileu
                            </span>
                            <h4 className="mt-3 text-2xl font-semibold sm:text-3xl">
                              Memórias do Jubileu
                            </h4>
                            <p className="mt-2 max-w-xl text-sm leading-relaxed text-white/75">
                              Uma história de fé e comunidade. Acesse os episódios do documentário
                              comemorativo dos 25 anos da paróquia.
                            </p>
                            <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-white">
                              Assistir episódios
                              <ArrowRight
                                className="size-4 transition-transform group-hover:translate-x-1"
                                aria-hidden
                              />
                            </span>
                          </div>
                        </div>
                      </a>

                      <div className="border-t border-white/15 bg-black/10 p-4 sm:p-6">
                        <h5 className="text-sm font-semibold tracking-[0.14em] text-white/90 uppercase">
                          Ficha técnica
                        </h5>
                        <dl className="mt-4 grid gap-x-6 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
                          <div className="sm:col-span-2 lg:col-span-3">
                            <dt className="text-xs font-semibold tracking-wide text-white/55 uppercase">
                              Título
                            </dt>
                            <dd className="mt-1 text-sm leading-relaxed text-white/85">
                              Memórias do Jubileu – O que a nossa comunidade guarda no coração
                            </dd>
                          </div>
                          <div>
                            <dt className="text-xs font-semibold tracking-wide text-white/55 uppercase">
                              Idealização e criação
                            </dt>
                            <dd className="mt-1 text-sm leading-relaxed text-white/85">
                              André Luís
                            </dd>
                          </div>
                          <div>
                            <dt className="text-xs font-semibold tracking-wide text-white/55 uppercase">
                              Produção
                            </dt>
                            <dd className="mt-1 text-sm leading-relaxed text-white/85">
                              Nostra Produzione e PASCOM – Paróquia Nossa Senhora Aparecida
                            </dd>
                          </div>
                          <div>
                            <dt className="text-xs font-semibold tracking-wide text-white/55 uppercase">
                              Realização
                            </dt>
                            <dd className="mt-1 text-sm leading-relaxed text-white/85">
                              Paróquia Nossa Senhora Aparecida
                            </dd>
                          </div>
                          <div>
                            <dt className="text-xs font-semibold tracking-wide text-white/55 uppercase">
                              Local
                            </dt>
                            <dd className="mt-1 text-sm leading-relaxed text-white/85">
                              Paróquia Nossa Senhora Aparecida, Vila Esperança, Maringá – Paraná,
                              Brasil
                            </dd>
                          </div>
                          <div className="sm:col-span-2 lg:col-span-2">
                            <dt className="text-xs font-semibold tracking-wide text-white/55 uppercase">
                              Projeto especial
                            </dt>
                            <dd className="mt-1 text-sm leading-relaxed text-white/85">
                              Jubileu de Prata – 25 anos da Paróquia Nossa Senhora Aparecida.
                            </dd>
                          </div>
                        </dl>
                      </div>
                    </div>
                  </Reveal>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      <DailyLiturgySection />
      <SaintOfDaySection />

      <section className="section-y">
        <div className="container-page">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionTitle
              eyebrow="Agenda"
              title="Agenda"
              description="Sincronizado com o calendário oficial da Arquidiocese de Maringá."
            />
            <Button asChild variant="ghost" className="rounded-full">
              <Link to="/agenda">
                Ver agenda completa <ArrowRight className="size-4" aria-hidden />
              </Link>
            </Button>
          </div>
          {/* Próximos eventos removidos — manter apenas o link para a agenda completa */}
        </div>
      </section>

      <section className="section-y bg-surface">
        <div className="container-page">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionTitle eyebrow="Notícias" title="Últimas da comunidade" />
            <Button asChild variant="ghost" className="rounded-full">
              <Link to="/noticias">
                Todas as notícias <ArrowRight className="size-4" aria-hidden />
              </Link>
            </Button>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {latest.map((post, i) => (
              <Reveal key={post.slug} delay={i * 0.06}>
                <Link
                  to="/noticias/$slug"
                  params={{ slug: post.slug }}
                  className="surface-card group block h-full overflow-hidden"
                >
                  <NewsImage
                    post={post}
                    alt={post.title}
                    loading="lazy"
                    width={1600}
                    height={1000}
                    className="block h-auto w-full"
                  />
                  <div className="p-6">
                    <span className="text-xs font-medium text-primary uppercase">
                      {post.category}
                    </span>
                    <h3 className="mt-2 text-lg leading-snug font-semibold">{post.title}</h3>
                    <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted-foreground">
                      {post.excerpt}
                    </p>
                    <p className="mt-4 text-xs text-muted-foreground">{formatDate(post.date)}</p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-y">
        <div className="container-page grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <div className="surface-card overflow-hidden">
              <img
                src={interiorImg}
                alt="Interior da igreja matriz durante a celebração"
                loading="lazy"
                width={1600}
                height={1000}
                className="aspect-video size-full object-cover"
              />
            </div>
          </Reveal>
          <div>
            <SectionTitle
              eyebrow="Institucional"
              title="Conheça a nossa casa"
              description="Um convite a caminhar com a comunidade: a história, as pastorais e as pessoas que fazem desta paróquia um lar."
            />
            <Reveal delay={0.1} className="mt-8">
              <figure className="surface-card p-7">
                <Quote className="size-6 text-primary" aria-hidden />
                <blockquote className="mt-4 text-base leading-relaxed text-foreground">
                  “A igreja não é apenas um lugar ao qual se vai para rezar, mas uma família da qual
                  se participa, uma missão que se abraça e uma obra que se constrói conjuntamente”
                </blockquote>
                <figcaption className="mt-5 text-sm text-muted-foreground">
                  <span className="block">Padre Valter Antonio Brandão</span>
                  <a
                    href="https://drive.google.com/file/d/1bbn4myk-W21d7NvBwTjKp04LHWXXUv5_/view?utm_source=ig&utm_medium=social&utm_content=link_in_bio&fbclid=PAb21jcAWNBYNleHRuA2FlbQIxMQBwZG9mAnNydGMGYXBwX2lkDzU2NzA2NzM0MzM1MjQyNwABpyj-KayFzd7TaQIvPD7hIST6ZSYbBcweEXVEm1a-2Ehv6CF_CmjFZN5ltoCJ_aem_yhxWeT8aE8FBRL2j5DWlzw"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1 text-primary underline-offset-4 hover:underline"
                  >
                    Fonte <ExternalLink className="size-3.5" aria-hidden />
                  </a>
                </figcaption>
              </figure>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Galeria removida */}

      <section className="section-y">
        <div className="container-page">
          <div className="relative overflow-hidden rounded-4xl bg-gradient-brand px-8 py-16 md:px-12 md:py-20">
            <div className="grid items-center gap-10 md:grid-cols-[minmax(0,1fr)_minmax(240px,38%)]">
              <Reveal className="text-center">
                <span className="text-xs font-semibold tracking-[0.2em] text-primary-foreground/80 uppercase">
                  Jubileu de Prata
                </span>
                <h2 className="mx-auto mt-4 max-w-2xl text-3xl font-semibold text-primary-foreground md:text-5xl">
                  "Fazei tudo o que Ele vos disser" Jo 2,5
                </h2>
                <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-primary-foreground/85">
                  25 anos de fé, comunhão e missão
                </p>
                <div className="mt-9 flex flex-wrap justify-center gap-3">
                  <Button asChild size="lg" variant="secondary" className="rounded-full">
                    <Link to="/ave12">Conhecer o Jubileu de Prata</Link>
                  </Button>
                  <Button
                    asChild
                    size="lg"
                    className="rounded-full bg-[#d6aa54] text-[#24190b] shadow-[0_8px_24px_rgba(214,170,84,0.24)] hover:bg-[#e2bd73]"
                  >
                    <a href="/ave12#jubilee-videos">
                      Documentário do Jubileu <Film className="size-4" aria-hidden />
                    </a>
                  </Button>
                  <Button
                    asChild
                    size="lg"
                    variant="outline"
                    className="rounded-full border-[oklch(1_0_0/40%)] bg-transparent text-primary-foreground hover:bg-[oklch(1_0_0/15%)] hover:text-primary-foreground"
                  >
                    <Link to="/show-de-premios">Show de Prêmios</Link>
                  </Button>
                </div>
              </Reveal>
              <Reveal delay={0.1} className="flex justify-center">
                <img
                  src={paroquiaLogo}
                  alt=""
                  aria-hidden="true"
                  className="w-56 opacity-90 md:w-full md:max-w-[400px]"
                />
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="pb-24">
        <div className="container-page grid gap-4 md:grid-cols-3">
          {schedules.slice(0, 3).map((block, i) => (
            <Reveal key={block.title} delay={i * 0.05}>
              <div className="surface-card h-full p-6">
                <Newspaper className="size-5 text-primary" aria-hidden />
                <h3 className="mt-4 text-base font-semibold">{block.title}</h3>
                <ul className="mt-3 space-y-1.5 text-sm text-muted-foreground">
                  {block.items.slice(0, 3).map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
