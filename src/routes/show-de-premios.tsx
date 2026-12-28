import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  CalendarDays,
  Clock,
  Gift,
  LockKeyhole,
  MapPin,
  MessageCircle,
  Sparkles,
  Ticket,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionTitle } from "@/components/site/Section";
import { Reveal } from "@/components/site/Reveal";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { parish } from "@/data/site";
import { fetchShowPrizeEvent, type ShowPrizeEvent } from "@/lib/content";
import heroImage from "@/assets/hero-igreja.jpeg";

export const Route = createFileRoute("/show-de-premios")({
  loader: async () => ({
    event: await fetchShowPrizeEvent(),
  }),
  component: ShowDePremios,
  head: () => ({
    meta: [
      { title: "Show de Prêmios 2027 — Paróquia Nossa Senhora Aparecida" },
      {
        name: "description",
        content:
          "Show de Prêmios da paróquia: data, horário, premiações, regulamento e compra de cartelas pela Nomine Ingressos.",
      },
      { property: "og:title", content: "Show de Prêmios 2027" },
      { property: "og:description", content: "Participe do maior evento da nossa comunidade." },
      { property: "og:url", content: "/show-de-premios" },
      { property: "og:type", content: "article" },
    ],
    links: [{ rel: "canonical", href: "/show-de-premios" }],
  }),
});

const faqs = [
  {
    q: "Preciso estar presente para concorrer?",
    a: "Não. Os sorteios são acompanhados ao vivo e os ganhadores são contatados pelos dados informados no momento da compra da cartela.",
  },
  {
    q: "Posso comprar mais de uma cartela?",
    a: "Sim, não há limite de cartelas por participante enquanto houver disponibilidade.",
  },
  {
    q: "Como recebo o prêmio?",
    a: "A entrega é feita na secretaria paroquial mediante apresentação de documento com foto e da cartela premiada.",
  },
  {
    q: "As cartelas são vendidas na secretaria?",
    a: "A venda oficial é feita pela plataforma Nomine Ingressos. A secretaria auxilia quem tiver dificuldade com a compra online.",
  },
];

function ShowDePremios() {
  const { event } = Route.useLoaderData() as { event: ShowPrizeEvent };
  const eventDate = new Intl.DateTimeFormat("pt-BR", {
    timeZone: "America/Sao_Paulo",
  }).format(new Date(`${event.date}T12:00:00-03:00`));
  const eventYear = event.date.slice(0, 4);
  const info = [
    { icon: CalendarDays, label: "Data", value: eventDate },
    { icon: Clock, label: "Horário", value: event.time },
    {
      icon: MapPin,
      label: "Local",
      value: parish.address,
    },
    { icon: Ticket, label: "Cartela", value: "R$ 25,00 por cartela" },
  ];

  return (
    <>
      <header className="relative isolate min-h-[46rem] overflow-hidden bg-[#080b12] pt-28 text-white md:min-h-[52rem] md:pt-36">
        <img
          src={heroImage}
          alt=""
          aria-hidden
          className="absolute inset-0 size-full object-cover object-center opacity-55"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,#080b12_8%,rgba(8,11,18,.88)_42%,rgba(8,11,18,.18)_100%),linear-gradient(0deg,#080b12_0%,transparent_38%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_78%_32%,rgba(255,130,0,.28),transparent_23%)]" />
        <svg
          viewBox="0 0 1440 180"
          preserveAspectRatio="none"
          className="absolute bottom-[-1px] left-0 w-full text-white"
          aria-hidden="true"
        >
          <path
            d="M0 180V92C240 18 420 142 720 82C1020 22 1248 18 1440 74V180H0Z"
            fill="currentColor"
          />
        </svg>
        <div className="container-page relative grid min-h-[40rem] items-center gap-10 pb-28 md:min-h-[44rem] lg:grid-cols-[1fr_22rem]">
          <Reveal>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold tracking-[0.18em] uppercase backdrop-blur-xl">
              <Sparkles className="size-4 text-[#ff8200]" aria-hidden />
              Grande evento da comunidade
            </div>
            <h1 className="mt-7 max-w-4xl text-5xl font-semibold leading-[0.92] md:text-7xl lg:text-[5.5rem]">
              Show de
              <span className="block text-[#ff8200]">Prêmios {eventYear}</span>
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-white/72 md:text-xl">
              Uma tarde de alegria, comunhão e grandes prêmios em benefício das obras da nossa paróquia.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Button
                asChild
                size="lg"
                className="h-14 rounded-full bg-[#ff8200] px-7 text-[#071018] hover:bg-[#ff9a35]"
              >
                <a href={parish.ticketsUrl} target="_blank" rel="noopener noreferrer">
                  <Ticket className="size-5" aria-hidden />
                  Comprar cartela
                  <ArrowRight className="size-4" aria-hidden />
                </a>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="h-14 rounded-full border-white/20 bg-white/10 px-7 text-white hover:bg-white/18 hover:text-white"
              >
                <Link to="/regulamento">Ler o regulamento</Link>
              </Button>
            </div>
          </Reveal>

          <Reveal delay={0.12} className="lg:justify-self-end">
            <div className="w-full rounded-[2rem] border border-white/15 bg-black/35 p-5 shadow-[0_30px_100px_rgba(0,0,0,.45)] backdrop-blur-2xl sm:w-[22rem]">
              <div className="flex items-center justify-between">
                <p className="text-xs font-semibold tracking-[0.22em] text-[#ff8200] uppercase">
                  Reserve esta data
                </p>
                <span className="flex size-10 items-center justify-center rounded-[14px] border border-white/10 bg-white/10 text-[#ff8200] shadow-inner">
                  <CalendarDays className="size-5" strokeWidth={1.8} aria-hidden />
                </span>
              </div>
              <div className="mt-5 overflow-hidden border-y border-white/10 py-6 text-center">
                <div
                  className="select-none blur-[100px]"
                  aria-hidden="true"
                  title="Data a ser anunciada"
                >
                  <p className="text-7xl font-semibold leading-none">{event.date.slice(8)}</p>
                  <p className="mt-3 text-sm font-semibold tracking-[0.22em] text-white/65 uppercase">
                    {new Intl.DateTimeFormat("pt-BR", {
                      timeZone: "America/Sao_Paulo",
                      month: "long",
                    }).format(new Date(`${event.date}T12:00:00-03:00`))}
                  </p>
                </div>
                <span className="sr-only">Data a ser anunciada</span>
              </div>
              <div className="mt-5 grid grid-cols-2 gap-3">
                <div className="rounded-[1.25rem] border border-white/8 bg-white/8 p-4">
                  <span className="flex size-9 items-center justify-center rounded-[12px] bg-[#ff8200]/12 text-[#ff8200]">
                    <Clock className="size-4" strokeWidth={1.8} aria-hidden />
                  </span>
                  <p className="mt-3 text-xs text-white/55">Horário</p>
                  <p className="mt-1 font-semibold">{event.time}</p>
                </div>
                <div className="rounded-[1.25rem] border border-white/8 bg-white/8 p-4">
                  <span className="flex size-9 items-center justify-center rounded-[12px] bg-[#ff8200]/12 text-[#ff8200]">
                    <Ticket className="size-4" strokeWidth={1.8} aria-hidden />
                  </span>
                  <p className="mt-3 text-xs text-white/55">Cartela</p>
                  <p className="mt-1 font-semibold">R$ 25</p>
                </div>
              </div>
              <a
                href={parish.maps}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 flex items-center gap-3 rounded-2xl px-1 py-3 text-sm text-white/75 transition hover:text-white"
              >
                <MapPin className="size-4 shrink-0 text-[#ff8200]" aria-hidden />
                <span>{parish.address}</span>
              </a>
            </div>
          </Reveal>
        </div>
      </header>

      <section className="relative z-10 -mt-8 bg-white pb-8">
        <div className="container-page grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {info.map((item, i) => (
            <Reveal key={item.label} delay={i * 0.05}>
              <div className="flex min-h-36 items-start gap-4 rounded-[1.75rem] border border-black/[0.06] bg-white p-6 shadow-[0_12px_40px_rgba(15,23,42,.07)]">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-[16px] bg-[#fff1e5] text-[#c96500]">
                  <item.icon className="size-5" strokeWidth={1.7} aria-hidden />
                </span>
                <div>
                  <p className="text-xs font-semibold tracking-[0.16em] text-muted-foreground uppercase">
                    {item.label}
                  </p>
                  <p
                    className={`mt-2 text-sm font-semibold leading-relaxed ${
                      item.label === "Data" ? "select-none blur-[100px]" : ""
                    }`}
                    aria-hidden={item.label === "Data" ? true : undefined}
                  >
                    {item.value}
                  </p>
                  {item.label === "Data" ? (
                    <span className="sr-only">Data a ser anunciada</span>
                  ) : null}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="relative overflow-hidden section-y">
        <div className="pointer-events-none absolute top-20 left-1/2 size-[38rem] -translate-x-1/2 rounded-full bg-[#ff8200]/10 blur-[100px]" />
        <div className="container-page">
          <SectionTitle
            eyebrow="Premiações"
            title="O que você pode ganhar"
            description="A comissão prepara as premiações. Os detalhes serão anunciados em breve."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {[0, 1, 2].map((index) => (
              <Reveal key={index} delay={index * 0.05}>
                <MysteryPrizeCard index={index} />
              </Reveal>
            ))}
          </div>
          <p className="mt-8 text-center text-sm font-semibold tracking-[0.2em] text-muted-foreground uppercase">
            Em breve
          </p>
        </div>
      </section>

      <section className="pb-8 md:pb-16">
        <div className="container-page">
          <Reveal>
            <div className="relative overflow-hidden rounded-[2.5rem] bg-[#071018] px-6 py-10 text-white sm:px-10 md:flex md:items-center md:justify-between md:px-14 md:py-12">
              <div className="absolute -right-16 -top-20 size-72 rounded-full bg-[#ff8200]/20 blur-3xl" />
              <div className="relative max-w-xl">
                <p className="text-xs font-semibold tracking-[0.18em] text-[#ff8200] uppercase">
                  Sua sorte pode começar aqui
                </p>
                <h2 className="mt-3 text-3xl font-semibold md:text-4xl">
                  Garanta sua cartela e participe.
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-white/65">
                  Venda oficial pela Nomine Ingressos. Em caso de dúvida, fale diretamente com a secretaria.
                </p>
              </div>
              <div className="relative mt-7 flex flex-wrap gap-3 md:mt-0 md:justify-end">
                <Button asChild size="lg" className="rounded-full bg-[#ff8200] px-6 text-[#071018] hover:bg-[#ff9a35]">
                  <a href={parish.ticketsUrl} target="_blank" rel="noopener noreferrer">
                    <Ticket className="size-4" aria-hidden />
                    Comprar agora
                  </a>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="rounded-full border-white/20 bg-white/8 text-white hover:bg-white/15 hover:text-white"
                >
                  <a href={parish.whatsapp} target="_blank" rel="noopener noreferrer">
                    <MessageCircle className="size-4" strokeWidth={1.8} aria-hidden />
                    Falar com a secretaria
                  </a>
                </Button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-y">
        <div className="container-page max-w-3xl">
          <SectionTitle eyebrow="Dúvidas" title="Perguntas frequentes do evento" />
          <Reveal delay={0.1} className="mt-8">
            <Accordion
              type="single"
              collapsible
              className="w-full overflow-hidden rounded-[2rem] border border-black/[0.06] bg-white px-6 shadow-[0_18px_50px_rgba(15,23,42,.08)]"
            >
              {faqs.map((item, i) => (
                <AccordionItem key={item.q} value={`item-${i}`}>
                  <AccordionTrigger className="text-left text-base font-medium">
                    {item.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
                    {item.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </Reveal>
        </div>
      </section>
    </>
  );
}

function MysteryPrizeCard({ index }: { index: number }) {
  return (
    <article
      className="group relative flex h-72 flex-col items-center justify-center overflow-hidden rounded-[2.25rem] border border-white/10 bg-[linear-gradient(145deg,#071018,#123449_58%,#09131d)] p-7 text-center text-white shadow-[0_30px_80px_rgba(7,16,24,.2)]"
      aria-label={`Premiação ${index + 1}, detalhes em breve`}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(255,130,0,.16),transparent_44%)]" />
      <div className="absolute -right-20 -bottom-36 size-80 rounded-full border border-white/10 transition-transform duration-700 group-hover:scale-110" />
      <div className="absolute -right-10 -bottom-28 size-64 rounded-full border border-white/10" />
      <div className="absolute -right-1 -bottom-20 size-48 rounded-full border border-white/10" />
      <div className="relative flex size-24 items-center justify-center rounded-[2rem] border border-white/10 bg-white/[0.06] shadow-[inset_0_1px_0_rgba(255,255,255,.1),0_20px_50px_rgba(0,0,0,.2)] backdrop-blur-xl">
        <Gift className="size-11 text-[#ff8200]/35 blur-[3px]" aria-hidden />
        <span className="absolute -right-2 -bottom-2 flex size-9 items-center justify-center rounded-full border border-white/10 bg-[#0c1a25] text-[#ff8200]">
          <LockKeyhole className="size-4" aria-hidden />
        </span>
      </div>
      <p className="relative mt-6 text-xs font-semibold tracking-[0.24em] text-[#ff8200]/75 uppercase">
        Premiação {String(index + 1).padStart(2, "0")}
      </p>
      <p className="relative mt-2 text-lg font-medium text-white/75">Premiação em preparação</p>
      <p className="relative mt-2 text-sm text-white/45">Detalhes em breve</p>
    </article>
  );
}
