import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowUpRight,
  CalendarDays,
  Clock3,
  Facebook,
  Heart,
  Instagram,
  MapPin,
  MessageCircle,
  Phone,
  UsersRound,
} from "lucide-react";
import { useState } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { parish } from "@/data/site";
import parishImage from "@/assets/pnsa_mga.jpg";

export const Route = createFileRoute("/link-bio")({
  component: LinkBio,
  head: () => ({
    meta: [
      { title: "Paróquia Nossa Senhora Aparecida — Maringá" },
      {
        name: "description",
        content:
          "Horários, localização, grupos e canais oficiais da Paróquia Nossa Senhora Aparecida.",
      },
      { property: "og:title", content: "Paróquia Nossa Senhora Aparecida — Maringá" },
      {
        property: "og:description",
        content: "Horários, localização, grupos e canais oficiais da paróquia.",
      },
      { property: "og:url", content: "/link-bio" },
    ],
    links: [{ rel: "canonical", href: "/link-bio" }],
  }),
});

const massSchedules = [
  { day: "Sexta-feira", time: "07h" },
  { day: "Sábado", time: "19h30" },
  { day: "Domingo", time: "08h · 18h" },
  {
    day: "1ª sexta-feira do mês",
    detail: "Missa do Sagrado Coração de Jesus",
    time: "20h",
  },
  { day: "1º domingo do mês", detail: "Missa com as Crianças", time: "10h" },
  { day: "Dia 12 de cada mês", detail: "Missa da Padroeira", time: "20h" },
];

const devotions = [
  { day: "1º sábado do mês", detail: "Mil Ave-Marias", time: "07h" },
  { day: "2º sábado do mês", detail: "Adoração ao Santíssimo", time: "06h" },
  { day: "Quinta-feira", detail: "Terço dos Homens", time: "20h" },
  { day: "Último sábado do mês", detail: "Terço da Misericórdia", time: "15h" },
];

const confessionSchedules = [
  { day: "Quarta-feira", time: "14h–16h" },
  { day: "Sexta-feira", time: "08h30–11h" },
  { day: "Sábado", time: "08h30–11h" },
];

const chapelMasses = [
  { day: "Quarta-feira", time: "20h" },
  { day: "Domingo", time: "10h" },
  { day: "Dia 13 de cada mês", detail: "Missa em honra a N. Sra. de Fátima", time: "20h" },
];

const prayerGroups = [
  {
    name: "JDM — Jovens de Maria",
    schedule: "Todo domingo, 19h30",
    instagram: "https://www.instagram.com/jdm.jovensdemaria/",
  },
  {
    name: "Grupo de oração Caminhando com Maria",
    schedule: "Toda segunda-feira, 20h",
    instagram: "https://www.instagram.com/grupocaminhandocommariamga/",
  },
  {
    name: "Nossa Senhora de Pentecostes",
    schedule: "Toda terça-feira, 20h",
    instagram: "https://www.instagram.com/gonspentecostes_mga/",
  },
];

const pixKey = "79.154.076/0050-00";

function ScheduleRows({ rows }: { rows: Array<{ day: string; detail?: string; time: string }> }) {
  return (
    <div>
      {rows.map((row) => (
        <div
          key={`${row.day}-${row.time}`}
          className="flex items-center justify-between gap-3 border-t border-white/10 py-3"
        >
          <div className="min-w-0">
            <p className="text-sm font-semibold">{row.day}</p>
            {row.detail && <p className="mt-0.5 text-xs text-white/55">{row.detail}</p>}
          </div>
          <span className="shrink-0 rounded-full border border-sky-400/30 bg-sky-400/10 px-3 py-1 text-xs font-bold text-sky-300">
            {row.time}
          </span>
        </div>
      ))}
    </div>
  );
}

function BioSectionTitle({ children }: { children: string }) {
  return (
    <h2 className="flex items-center gap-3 text-[11px] font-bold tracking-[0.16em] text-white/45 uppercase">
      {children}
      <span className="h-px flex-1 bg-white/10" aria-hidden />
    </h2>
  );
}

function BioAction({
  href,
  icon: Icon,
  title,
  detail,
  newTab = true,
}: {
  href: string;
  icon: typeof MapPin;
  title: string;
  detail: string;
  newTab?: boolean;
}) {
  return (
    <a
      href={href}
      target={newTab ? "_blank" : undefined}
      rel={newTab ? "noopener noreferrer" : undefined}
      className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-4 transition hover:-translate-y-0.5 hover:border-sky-400/40 hover:bg-white/[0.08] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300"
    >
      <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-sky-400/10 text-sky-300">
        <Icon className="size-5" aria-hidden />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-sm font-bold">{title}</span>
        <span className="mt-0.5 block text-xs leading-relaxed text-white/55">{detail}</span>
      </span>
      <ArrowUpRight
        className="size-4 shrink-0 text-white/40 transition group-hover:text-sky-300"
        aria-hidden
      />
    </a>
  );
}

function LinkBio() {
  const [pixMessage, setPixMessage] = useState("Copiar");

  const copyPixKey = async () => {
    try {
      await navigator.clipboard.writeText(pixKey);
      setPixMessage("Copiado!");
    } catch {
      setPixMessage("Copie a chave acima");
    }
  };

  return (
    <div className="link-bio-page relative isolate min-h-screen overflow-hidden bg-[#070A14] px-4 py-10 text-[#F3F5FA] sm:px-6 sm:py-14">
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden>
        <div className="absolute -top-56 -left-48 size-[36rem] rounded-full bg-sky-500/25 blur-[100px]" />
        <div className="absolute -right-52 -bottom-48 size-[34rem] rounded-full bg-blue-800/35 blur-[110px]" />
      </div>

      <div className="mx-auto flex w-full max-w-md flex-col items-center gap-8">
        <div className="flex h-7 w-[5.5rem] items-center justify-center gap-1.5 rounded-full border border-white/10 bg-black/50">
          <span className="size-2 rounded-full bg-gradient-to-r from-sky-300 to-blue-700" />
          <span className="size-1.5 rounded-full bg-white/20" />
          <span className="size-1.5 rounded-full bg-white/20" />
        </div>

        <header className="flex flex-col items-center text-center">
          <div className="mb-5 size-28 rounded-full bg-gradient-to-br from-sky-300 to-blue-800 p-1 shadow-[0_20px_42px_-14px_rgba(0,0,0,0.7),0_0_0_4px_rgba(24,172,255,0.14)]">
            <img
              src={parishImage}
              alt="Imagem da Paróquia Nossa Senhora Aparecida"
              className="size-full rounded-full object-cover"
            />
          </div>
          <h1 className="text-balance text-2xl font-semibold tracking-tight sm:text-[27px]">
            {parish.name}
          </h1>
          <p className="mt-1.5 text-sm font-medium text-white/60">
            Paróquia — {parish.archdiocese}
          </p>
          <p className="mt-3 text-sm font-medium italic">
            “Fazei tudo o que Ele vos disser” <span className="text-white/60">João 2,5</span>
          </p>
          <a
            href={parish.maps}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.08em] text-white/50 uppercase transition hover:text-sky-300"
          >
            <MapPin className="size-3" aria-hidden />
            Vila Esperança, Maringá
          </a>
        </header>

        <section className="w-full space-y-3">
          <BioSectionTitle>Igreja Matriz</BioSectionTitle>
          <Accordion type="single" collapsible defaultValue="matriz-missas" className="space-y-3">
            <ScheduleAccordion
              value="matriz-missas"
              title="Missas"
              icon={CalendarDays}
              rows={massSchedules}
            />
            <ScheduleAccordion
              value="devocoes"
              title="Devoções & Terços"
              icon={Heart}
              rows={devotions}
            />
            <ScheduleAccordion
              value="confissoes"
              title="Atendimento & Confissões"
              icon={Clock3}
              rows={confessionSchedules}
            />
          </Accordion>
        </section>

        <section className="w-full space-y-3">
          <BioSectionTitle>Capela N. Sra. de Fátima</BioSectionTitle>
          <Accordion type="single" collapsible className="space-y-3">
            <ScheduleAccordion
              value="capela-missas"
              title="Missas"
              icon={CalendarDays}
              rows={chapelMasses}
            />
          </Accordion>
        </section>

        <section className="w-full space-y-3">
          <BioSectionTitle>Grupos de oração</BioSectionTitle>
          <Accordion type="single" collapsible className="w-full">
            <AccordionItem
              value="grupos"
              className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] px-4"
            >
              <AccordionTrigger className="gap-3 py-4 text-left hover:no-underline">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-sky-400/10 text-sky-300">
                  <UsersRound className="size-5" aria-hidden />
                </span>
                <span className="flex-1 text-sm font-bold">Grupos</span>
                <span className="mr-2 text-xs text-white/45">3 grupos</span>
              </AccordionTrigger>
              <AccordionContent className="pb-3">
                {prayerGroups.map((group) => (
                  <div
                    key={group.name}
                    className="flex items-center justify-between gap-3 border-t border-white/10 py-3"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-semibold">{group.name}</p>
                      <p className="mt-0.5 text-xs text-white/55">{group.schedule}</p>
                    </div>
                    <a
                      href={group.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Instagram de ${group.name}`}
                      className="flex size-9 shrink-0 items-center justify-center rounded-xl border border-sky-400/30 bg-sky-400/10 text-sky-300 transition hover:bg-sky-400/20"
                    >
                      <Instagram className="size-4" aria-hidden />
                    </a>
                  </div>
                ))}
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </section>

        <section className="w-full space-y-3">
          <BioSectionTitle>Contato & Ofertas</BioSectionTitle>
          <div className="space-y-3">
            <button
              type="button"
              onClick={() => void copyPixKey()}
              className="group flex w-full items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-4 text-left transition hover:-translate-y-0.5 hover:border-sky-400/40 hover:bg-white/[0.08] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300"
            >
              <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-sky-400/10 text-sky-300">
                <Heart className="size-5" aria-hidden />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-bold">Dízimo & Ofertas — Pix</span>
                <span className="mt-0.5 block text-xs leading-relaxed text-white/55">
                  Chave (CNPJ) <span className="select-text">{pixKey}</span> · Mitra Arquidiocesana
                  de Maringá. Informe a finalidade na observação do Pix.
                </span>
              </span>
              <span
                role="status"
                className="shrink-0 rounded-full bg-sky-400/10 px-3 py-1.5 text-[11px] font-bold text-sky-300"
              >
                {pixMessage}
              </span>
            </button>

            <Link
              to="/show-de-premios"
              className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-4 transition hover:-translate-y-0.5 hover:border-sky-400/40 hover:bg-white/[0.08] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300"
            >
              <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-sky-400/10 text-sky-300">
                <CalendarDays className="size-5" aria-hidden />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-bold">Show de Prêmios</span>
                <span className="mt-0.5 block text-xs text-white/55">
                  Confira a programação e os prêmios
                </span>
              </span>
              <ArrowUpRight
                className="size-4 shrink-0 text-white/40 transition group-hover:text-sky-300"
                aria-hidden
              />
            </Link>

            <BioAction
              href={`tel:${parish.phone.replace(/\D/g, "")}`}
              icon={Phone}
              title="Telefone fixo"
              detail={parish.phone}
              newTab={false}
            />
            <BioAction
              href={parish.whatsapp}
              icon={MessageCircle}
              title="WhatsApp"
              detail="Fale com a secretaria paroquial"
            />
            <BioAction
              href={parish.instagram}
              icon={Instagram}
              title="Instagram"
              detail="@pnsa_mga"
            />
            <BioAction
              href={parish.facebook}
              icon={Facebook}
              title="Facebook"
              detail="@pnsa.maringa"
            />
            <BioAction
              href={parish.maps}
              icon={MapPin}
              title="Como chegar"
              detail="Praça N. Sra. Aparecida, Vila Esperança"
            />
          </div>
        </section>

        <footer className="pt-2 text-center text-[10px] leading-relaxed tracking-[0.08em] text-white/35 uppercase">
          {parish.name}
          <br />
          {parish.archdiocese} · 2026
        </footer>
      </div>
    </div>
  );
}

function ScheduleAccordion({
  value,
  title,
  icon: Icon,
  rows,
}: {
  value: string;
  title: string;
  icon: typeof CalendarDays;
  rows: Array<{ day: string; detail?: string; time: string }>;
}) {
  return (
    <AccordionItem
      value={value}
      className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] px-4"
    >
      <AccordionTrigger className="gap-3 py-4 text-left hover:no-underline">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-sky-400/10 text-sky-300">
          <Icon className="size-5" aria-hidden />
        </span>
        <span className="flex-1 text-sm font-bold">{title}</span>
      </AccordionTrigger>
      <AccordionContent className="pb-2">
        <ScheduleRows rows={rows} />
      </AccordionContent>
    </AccordionItem>
  );
}
