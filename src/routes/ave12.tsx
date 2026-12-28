import { createFileRoute } from "@tanstack/react-router";
import { useRef, useState } from "react";
import {
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Clock,
  Film,
  HandHeart,
  MapPin,
  Maximize,
  Play,
  Target,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHero, SectionTitle } from "@/components/site/Section";
import { Reveal } from "@/components/site/Reveal";
import { JubileeCountdown } from "@/components/site/JubileeCountdown";
import { formatDate, parish } from "@/data/site";
import { fetchAgenda, type AgendaItem } from "@/lib/content";
import comunidadeImg from "@/assets/comunidade.jpg";
import jubileePrayerAudio from "@/assets/AUD ORAÇÃO JUBILEU.mp3";
import parishBackground from "@/assets/PAROQUIA.svg";
import jubileeMemoriesLogo from "@/assets/IMG LOGO AND MEMORIA.svg";

export const Route = createFileRoute("/ave12")({
  loader: async () => ({ agenda: await fetchAgenda() }),
  component: Ave12,
  head: () => ({
    meta: [
      { title: "Paróquia Nossa Senhora Aparecida" },
      {
        name: "description",
        content:
          "Conheça o Jubileu de Prata: celebrando 25 anos de missão da Paróquia Nossa Senhora Aparecida.",
      },
      { property: "og:title", content: "Jubileu de Prata - Paróquia Nossa Senhora Aparecida" },
      {
        property: "og:description",
        content: "Celebre 25 anos de missão com a Paróquia Nossa Senhora Aparecida.",
      },
      { property: "og:url", content: "/ave12" },
      { property: "og:type", content: "article" },
    ],
    links: [{ rel: "canonical", href: "/ave12" }],
  }),
});

const pillars = [
  {
    icon: Target,
    title: "Objetivos",
    text: "O Jubileu representa um tempo de memória, gratidão e renovação. É uma oportunidade de recordar os caminhos percorridos, reconhecer as conquistas e agradecer a Deus por todos aqueles que contribuíram para a construção desta história.",
  },
  {
    icon: Sparkles,
    title: "Como surgiu",
    text: "Ao longo desses 25 anos, sacerdotes, religiosos, lideranças, agentes de pastoral, benfeitores e fiéis participaram ativamente da missão evangelizadora da Paróquia, fortalecendo a vida comunitária e testemunhando a fé em Jesus Cristo.",
  },
  {
    icon: HandHeart,
    title: "Finalidade",
    text: "Mais do que celebrar uma data, este jubileu convida toda a comunidade a valorizar sua história, renovar o compromisso com a missão da Igreja e continuar construindo, juntos, os próximos capítulos dessa caminhada de fé.",
  },
];

const jubileePrayer = [
  "Senhor Jesus, Pastor eterno, neste Jubileu colocamo-nos aos teus pés com o coração agradecido pelos 24 anos da Paróquia Nossa Senhora Aparecida; Tu foste nossa luz nas noites, força nas lutas e esperança nas travessias.",
  "Recordamos Contigo cada gesto de evangelização, cada pastoral, cada comunidade que, entre lágrimas e sorrisos, fez florescer o teu Reino.",
  "Maria Santíssima, Mãe Aparecida, envolve-nos com teu manto e ensina-nos a guardar no íntimo a tua palavra: “Faça o que Ele vos disser”.",
  "Jesus te pedimos, se esfriarmos, reacende-nos; se cansarmos, renova-nos; se vacilarmos, sustenta-nos.",
  "Derrama sobre nós um novo Pentecostes e faze de nossas sete comunidades discípulas ardentes e missionárias corajosas.",
  "E agora, Senhor, humildemente suplicamos: dai-nos a tua bênção e faze deste Ano Jubilar um tempo de graça, fidelidade e profundo amor a Ti.",
  "Amém.",
];

function Ave12() {
  const { agenda } = Route.useLoaderData() as { agenda: AgendaItem[] };
  const jubileeSchedule = agenda.filter((item) => item.category === "Jubileu de Prata");
  const episodesRowRef = useRef<HTMLDivElement>(null);

  return (
    <>
      <PageHero
        eyebrow="Jubileu de Prata"
        title="Jubileu de Prata"
        description="Doze meses. Uma comunidade. Um compromisso comum com a missão da Paróquia Nossa Senhora Aparecida."
        image={<JubileeCountdown variant="page" />}
      >
        <div className="flex flex-wrap gap-3">
          <Button asChild size="lg" variant="outline" className="rounded-full">
            <a
              href={`${parish.whatsapp}?text=${encodeURIComponent("Quero comprar a camiseta do jubileu")}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              Comprar camiseta do Jubileu de Prata
            </a>
          </Button>
        </div>
      </PageHero>

      <section className="section-y bg-surface">
        <div className="container-page">
          <SectionTitle
            eyebrow="Programação"
            title="Jubileu de Prata"
            description="Acompanhe as atividades e celebrações especiais da nossa comunidade."
          />
          {jubileeSchedule.length > 0 ? (
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              {jubileeSchedule.map((item, i) => (
                <Reveal key={`${item.date}-${item.title}`} delay={i * 0.04}>
                  <article className="surface-card h-full p-6">
                    <span className="text-xs font-semibold tracking-wide text-primary uppercase">
                      {item.category}
                    </span>
                    <h3 className="mt-2 text-lg font-semibold">{item.title}</h3>
                    <div className="mt-4 space-y-2 text-sm text-muted-foreground">
                      <p className="flex items-center gap-2">
                        <CalendarDays className="size-4 shrink-0 text-primary" aria-hidden />
                        {formatDate(item.date)}
                      </p>
                      <p className="flex items-center gap-2">
                        <Clock className="size-4 shrink-0 text-primary" aria-hidden />
                        {item.time}
                      </p>
                      <p className="flex items-center gap-2">
                        <MapPin className="size-4 shrink-0 text-primary" aria-hidden />
                        {item.place}
                      </p>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          ) : (
            <p className="mt-8 rounded-2xl border border-dashed border-border bg-background p-6 text-sm text-muted-foreground">
              A programação do Jubileu de Prata será divulgada em breve.
            </p>
          )}
        </div>
      </section>

      <section className="section-y">
        <div className="container-page grid gap-6 md:grid-cols-3">
          {pillars.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.06}>
              <article className="surface-card h-full p-7">
                <span className="flex size-11 items-center justify-center rounded-2xl bg-accent text-accent-foreground">
                  <p.icon className="size-5" aria-hidden />
                </span>
                <h2 className="mt-5 text-lg font-semibold">{p.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section-y bg-surface">
        <div className="container-page grid items-center gap-12 lg:grid-cols-2">
          <div className="space-y-6">
            <Reveal>
              <img
                src={comunidadeImg}
                alt="Comunidade reunida em ação do Jubileu de Prata"
                loading="lazy"
                width={1600}
                height={1000}
                className="w-full rounded-3xl object-cover shadow-[var(--shadow-lift)]"
              />
            </Reveal>
            <Reveal delay={0.1}>
              <div className="glass rounded-3xl p-6 shadow-[var(--shadow-soft)]">
                <h3 className="text-sm font-semibold">Áudio Oração do Jubileu</h3>
                <audio
                  controls
                  controlsList="nodownload"
                  preload="metadata"
                  className="mt-4 w-full"
                >
                  <source src={jubileePrayerAudio} type="audio/mpeg" />
                  Seu navegador não oferece suporte à reprodução de áudio.
                </audio>
              </div>
            </Reveal>
          </div>
          <div>
            <SectionTitle
              eyebrow="Oração"
              title="Oração do Jubileu"
              description="Uma oração de entrega, fé e esperança para este tempo especial da comunidade."
            />
            <Reveal delay={0.1} className="mt-8">
              <div className="rounded-3xl border border-border bg-background p-7 shadow-[var(--shadow-soft)]">
                <p className="whitespace-pre-line text-sm leading-relaxed text-muted-foreground">
                  {jubileePrayer.join("\n\n")}
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section-y relative isolate overflow-hidden bg-[#2d2018] text-white">
        <div aria-hidden className="absolute inset-0 -z-10 overflow-hidden">
          <img
            src={parishBackground}
            alt=""
            className="size-full scale-105 object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-[#24170f]/95 via-[#5b3928]/85 to-[#c18d5c]/55" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_15%,rgba(255,224,184,0.3),transparent_48%)]" />
        </div>
        <div className="container-page">
          <div className="mx-auto max-w-6xl">
            <div className="mb-5 flex items-center gap-2 text-sm font-semibold tracking-[0.18em] text-white/80 uppercase">
              <Film className="size-4 text-primary" aria-hidden />
              Espaço do documentário
            </div>
            <div className="grid gap-4 md:grid-cols-[13rem_minmax(0,1fr)]">
              <aside className="rounded-3xl border border-white/25 bg-white/15 p-4 shadow-xl backdrop-blur-2xl">
                <div className="flex items-center gap-3">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-white text-[#39271c] shadow-lg">
                    <Film className="size-5" aria-hidden />
                  </span>
                  <div>
                    <p className="text-xs text-white/65">Coleção especial</p>
                    <h2 className="font-semibold">Jubileu de Prata</h2>
                  </div>
                </div>
                <nav
                  aria-label="Navegação do documentário"
                  className="mt-5 flex gap-2 overflow-x-auto md:flex-col"
                >
                  <a
                    href="#jubilee-story"
                    className="flex shrink-0 items-center gap-3 rounded-xl bg-white px-3 py-2.5 text-sm font-semibold text-[#302016] transition hover:bg-white/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    <Film className="size-4" aria-hidden />
                    Documentário
                  </a>
                  <a
                    href="#jubilee-videos"
                    className="flex shrink-0 items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-white/80 transition hover:bg-white/15 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    <Play className="size-4" aria-hidden />
                    Episódios
                  </a>
                </nav>
                <p className="mt-auto hidden pt-8 text-xs leading-relaxed text-white/60 md:block">
                  Uma coleção de histórias, fé e lembranças da nossa comunidade.
                </p>
              </aside>

              <div className="min-w-0 overflow-hidden rounded-3xl border border-white/25 bg-[#3a291f]/45 shadow-2xl backdrop-blur-2xl">
                <section id="jubilee-story" className="p-5 sm:p-8">
                  <div className="grid gap-6 md:grid-cols-[minmax(0,1fr)_minmax(15rem,0.72fr)]">
                    <div className="flex flex-col items-start justify-center">
                      <p className="text-sm font-semibold tracking-[0.16em] text-primary uppercase">
                        Documentário · Especial Jubileu de Prata
                      </p>
                      <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
                        Memórias do Jubileu
                      </h2>
                      <p className="mt-4 max-w-xl leading-relaxed text-white/75">
                        25 anos de uma história construída por muitas mãos e preservada na memória
                        de uma comunidade de fé.
                      </p>
                      <a
                        href="#jubilee-videos"
                        className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-[#302016] shadow-lg transition hover:bg-white/85 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                      >
                        <Play className="size-4 fill-current" aria-hidden />
                        Ver episódios
                        <ChevronRight className="size-4" aria-hidden />
                      </a>
                    </div>
                    <div className="relative flex h-40 items-center justify-center overflow-hidden rounded-2xl border border-white/15 bg-black/20 p-4 sm:h-48">
                      <img
                        src={jubileeMemoriesLogo}
                        alt="Identidade visual do documentário Memórias do Jubileu"
                        className="max-h-32 w-full object-contain sm:max-h-40"
                      />
                    </div>
                  </div>
                  <details className="group mt-7 border-t border-white/15 pt-4">
                    <summary className="flex cursor-pointer list-none items-center gap-2 text-sm font-semibold text-white/85 marker:content-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
                      <ChevronRight
                        className="size-4 transition group-open:rotate-90"
                        aria-hidden
                      />
                      Sobre o documentário
                    </summary>
                    <div className="mt-4 max-w-3xl space-y-4 text-sm leading-relaxed text-white/70">
                      <p>
                        Uma história construída por muitas mãos, vivida por inúmeras pessoas e
                        preservada na memória de uma comunidade de fé.
                      </p>
                      <p>
                        Em preparação para a celebração dos 25 anos da Paróquia Nossa Senhora
                        Aparecida, em Maringá (PR), nasce o documentário Memórias do Jubileu – O que
                        a nossa comunidade guarda no coração. Uma produção dedicada ao resgate da
                        memória comunitária, à valorização das pessoas e ao reconhecimento de uma
                        trajetória marcada pela fé, pela devoção e pela dedicação de tantos fiéis.
                      </p>
                      <p>
                        Para a realização deste documentário, algumas pessoas da comunidade foram
                        selecionadas e convidadas a compartilhar suas lembranças, experiências de fé
                        e momentos marcantes vividos na paróquia.
                      </p>
                      <p>
                        Cada participante carrega consigo diferentes capítulos dessa história. Por
                        meio de seus testemunhos, somos convidados a conhecer experiências,
                        desafios, conquistas, vínculos e sentimentos que atravessam gerações.
                      </p>
                      <p>
                        Os relatos foram registrados em um ambiente de acolhida e conversa,
                        respeitando a singularidade de cada história e permitindo que as memórias
                        fossem compartilhadas de maneira espontânea e verdadeira.
                      </p>
                      <p>
                        É importante destacar que a seleção dos entrevistados não representa uma
                        lista de pessoas que construíram a paróquia, mas uma oportunidade de reunir
                        algumas das muitas histórias que fazem parte dela.
                      </p>
                      <p>
                        Afinal, todos fazem parte desta história. Mesmo aqueles que não participaram
                        das gravações, mas que estiveram presentes em algum momento dessa caminhada,
                        contribuíram para formar a comunidade que conhecemos hoje. Cada família,
                        cada pastoral, cada celebração, cada oração e cada gesto de serviço deixaram
                        marcas nessa trajetória.
                      </p>
                      <p className="pt-2 text-center font-bold text-primary uppercase">
                        25 anos de uma história que continua
                      </p>
                    </div>
                  </details>
                </section>

                <section
                  id="jubilee-videos"
                  className="border-t border-white/15 bg-black/10 p-5 sm:p-8"
                  aria-label="Vídeos do documentário"
                >
                  <div className="flex flex-wrap items-end justify-between gap-4">
                    <div>
                      <p className="text-sm font-semibold tracking-[0.16em] text-primary uppercase">
                        Assista
                      </p>
                      <h3 className="mt-2 text-2xl font-semibold sm:text-3xl">
                        Episódios disponíveis
                      </h3>
                    </div>
                    <span className="text-xs text-white/60 sm:hidden">
                      Deslize para ver os episódios
                    </span>
                    <div className="hidden items-center gap-2 sm:flex">
                      <span className="text-sm text-white/60">Memórias do Jubileu</span>
                      <button
                        type="button"
                        onClick={() =>
                          episodesRowRef.current?.scrollBy({ left: -360, behavior: "smooth" })
                        }
                        aria-label="Episódios anteriores"
                        className="flex size-9 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white/80 backdrop-blur-xl transition hover:bg-white/20 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                      >
                        <ChevronLeft className="size-4" aria-hidden />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          episodesRowRef.current?.scrollBy({ left: 360, behavior: "smooth" })
                        }
                        aria-label="Próximos episódios"
                        className="flex size-9 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white/80 backdrop-blur-xl transition hover:bg-white/20 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                      >
                        <ChevronRight className="size-4" aria-hidden />
                      </button>
                    </div>
                  </div>
                  <div
                    ref={episodesRowRef}
                    className="mt-7 flex touch-pan-x snap-x snap-mandatory gap-5 overflow-x-auto overscroll-x-contain pb-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                  >
                    {[1, 2, 3, 4, 5].map((number, i) => (
                      <Reveal
                        key={number}
                        delay={i * 0.04}
                        className="w-[min(82vw,25rem)] shrink-0 snap-start"
                      >
                        <JubileeVideoFrame number={number} />
                      </Reveal>
                    ))}
                    <div className="flex w-[min(82vw,25rem)] shrink-0 snap-start flex-col justify-center rounded-2xl border border-dashed border-white/30 bg-white/10 p-6 text-white/75 backdrop-blur-xl">
                      <span className="flex size-11 items-center justify-center rounded-full bg-white/15 text-primary">
                        <Film className="size-5" aria-hidden />
                      </span>
                      <h4 className="mt-4 text-lg font-semibold text-white">
                        Mais histórias em breve
                      </h4>
                      <p className="mt-2 text-sm leading-relaxed">
                        Novos relatos da comunidade serão adicionados a esta coleção.
                      </p>
                    </div>
                  </div>
                </section>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function JubileeVideoFrame({ number }: { number: number }) {
  const frameRef = useRef<HTMLDivElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const videoId =
    number === 1
      ? "JrCEjg92SbI"
      : number === 2
        ? "m_FXeehovxY"
        : number === 3
          ? "BmDx0DjIB8g"
          : number === 4
            ? "gRgGesbOhi0"
            : number === 5
              ? "wNyOPL-deeU"
            : undefined;
  const videoUrl = videoId
    ? `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`
    : undefined;

  return (
    <article data-jubilee-video={number} className="group">
      <div
        ref={frameRef}
        className="relative aspect-video overflow-hidden rounded-2xl bg-white/10 [&:fullscreen]:h-screen [&:fullscreen]:w-screen [&:fullscreen]:aspect-auto [&:fullscreen]:rounded-none"
      >
        {videoUrl && isPlaying ? (
          <iframe
            src={videoUrl}
            title={`Parte ${number} do documentário Memórias do Jubileu`}
            className="size-full border-0 bg-black"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        ) : videoId ? (
          <>
            <img
              src={`https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`}
              alt=""
              loading="lazy"
              className="size-full object-cover transition duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/35 transition group-hover:bg-black/20" />
            <button
              type="button"
              onClick={() => setIsPlaying(true)}
              className="absolute inset-0 flex items-center justify-center focus-visible:outline-2 focus-visible:outline-white"
              aria-label={`Reproduzir parte ${number} do documentário`}
            >
              <span className="flex size-14 items-center justify-center rounded-full bg-white text-black shadow-lg transition group-hover:scale-110">
                <Play className="ml-1 size-6 fill-current" aria-hidden />
              </span>
            </button>
          </>
        ) : (
          <div className="flex size-full items-center justify-center text-sm text-white/70">
            Vídeo {number}
          </div>
        )}
      </div>
      <div className="flex items-center justify-between gap-3 px-1 pt-3">
        <h4 className="text-base font-semibold text-white">Ep.{String(number).padStart(2, "0")}</h4>
        <button
          type="button"
          onClick={() => void frameRef.current?.requestFullscreen()}
          aria-label={`Assistir parte ${number} em tela cheia`}
          className="inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-white/20 text-white/80 transition hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          <Maximize className="size-4" aria-hidden />
        </button>
      </div>
    </article>
  );
}
