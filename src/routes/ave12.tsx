import { createFileRoute } from "@tanstack/react-router";
import { useRef, useState } from "react";
import {
  CalendarDays,
  Clock,
  HandHeart,
  MapPin,
  Maximize,
  Pause,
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
import jubileeMemoriesImage from "@/assets/MEMORIAS DO JUBILEU.svg";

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

      <section className="section-y">
        <div className="container-page">
          <SectionTitle eyebrow="Multimídia" title="Documentário: Memórias do Jubileu" />
          <Reveal className="mt-10">
            <article className="mx-auto max-w-3xl">
              <img
                src={jubileeMemoriesImage}
                alt="Memórias do Jubileu"
                className="mt-8 block h-auto w-full rounded-2xl"
              />
              <div className="mt-8 space-y-5">
                <p className="text-sm font-semibold tracking-wide text-primary uppercase">
                  Documentário | Especial Jubileu de Prata – 25 anos
                </p>
                <p className="text-base leading-relaxed text-muted-foreground">
                  Uma história construída por muitas mãos, vivida por inúmeras pessoas e preservada
                  na memória de uma comunidade de fé.
                </p>
                <p className="text-base leading-relaxed text-muted-foreground">
                  Em preparação para a celebração dos 25 anos da Paróquia Nossa Senhora Aparecida,
                  em Maringá (PR), nasce o documentário Memórias do Jubileu – O que a nossa
                  comunidade guarda no coração. Uma produção dedicada ao resgate da memória
                  comunitária, à valorização das pessoas e ao reconhecimento de uma trajetória
                  marcada pela fé, pela devoção e pela dedicação de tantos fiéis.
                </p>
                <p className="text-base leading-relaxed text-muted-foreground">
                  Para a realização deste documentário, algumas pessoas da comunidade foram
                  selecionadas e convidadas a compartilhar suas lembranças, experiências de fé e
                  momentos marcantes vividos na paróquia.
                </p>
                <p className="text-base leading-relaxed text-muted-foreground">
                  Cada participante carrega consigo diferentes capítulos dessa história. Por meio de
                  seus testemunhos, somos convidados a conhecer experiências, desafios, conquistas,
                  vínculos e sentimentos que atravessam gerações.
                </p>
                <p className="text-base leading-relaxed text-muted-foreground">
                  Os relatos foram registrados em um ambiente de acolhida e conversa, respeitando a
                  singularidade de cada história e permitindo que as memórias fossem compartilhadas
                  de maneira espontânea e verdadeira.
                </p>
                <p className="text-base leading-relaxed text-muted-foreground">
                  É importante destacar que a seleção dos entrevistados não representa uma lista de
                  pessoas que construíram a paróquia, mas uma oportunidade de reunir algumas das
                  muitas histórias que fazem parte dela.
                </p>
                <p className="text-base leading-relaxed text-muted-foreground">
                  Afinal, todos fazem parte desta história. Mesmo aqueles que não participaram das
                  gravações, mas que estiveram presentes em algum momento dessa caminhada,
                  contribuíram para formar a comunidade que conhecemos hoje. Cada família, cada
                  pastoral, cada celebração, cada oração e cada gesto de serviço deixaram marcas
                  nessa trajetória.
                </p>
                <p className="pt-2 text-center text-lg font-bold text-primary uppercase">
                  25 anos de uma história que continua
                </p>
              </div>
            </article>
          </Reveal>

          <section
            className="mx-auto mt-16 max-w-6xl border-t border-border pt-12"
            aria-label="Vídeos do documentário"
          >
            <h3 className="text-2xl font-semibold">Vídeos do documentário</h3>
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 14 }).map((_, i) => (
                <Reveal key={i} delay={i * 0.04}>
                  <JubileeVideoFrame number={i + 1} />
                </Reveal>
              ))}
            </div>
          </section>
        </div>
      </section>
    </>
  );
}

function JubileeVideoFrame({ number }: { number: number }) {
  const frameRef = useRef<HTMLDivElement>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const videoUrl =
    number === 1
      ? "https://www.youtube-nocookie.com/embed/JrCEjg92SbI?controls=0&enablejsapi=1&rel=0&vq=highres&cc_load_policy=0&iv_load_policy=3"
      : number === 2
        ? "https://www.youtube-nocookie.com/embed/OlB2q6jWxWk?controls=0&enablejsapi=1&rel=0&vq=highres&cc_load_policy=0&iv_load_policy=3"
        : undefined;

  return (
    <div data-jubilee-video={number} role="group" aria-label={`Quadro do vídeo ${number}`}>
      <div
        ref={frameRef}
        className="relative flex aspect-video flex-col items-center justify-center overflow-hidden rounded-2xl bg-foreground text-sm font-medium text-background [&:fullscreen]:h-screen [&:fullscreen]:w-screen [&:fullscreen]:aspect-auto [&:fullscreen]:rounded-none"
      >
        {videoUrl ? (
          <iframe
            ref={iframeRef}
            src={videoUrl}
            title={`Vídeo ${number} do documentário`}
            className="pointer-events-none size-full border-0 bg-black"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        ) : (
          <div className="flex items-center gap-2">
            <Play className="size-5 fill-current" aria-hidden />
            Vídeo {number}
          </div>
        )}
      </div>
      <div className="mt-2 flex items-center justify-between gap-3 text-xs text-foreground">
        {videoUrl && (
          <button
            type="button"
            onClick={() => {
              const nextIsPlaying = !isPlaying;
              iframeRef.current?.contentWindow?.postMessage(
                JSON.stringify({
                  event: "command",
                  func: nextIsPlaying ? "playVideo" : "pauseVideo",
                  args: [],
                }),
                "https://www.youtube-nocookie.com",
              );
              setIsPlaying(nextIsPlaying);
            }}
            aria-label={isPlaying ? "Pausar vídeo" : "Reproduzir vídeo"}
            className="inline-flex size-9 items-center justify-center rounded-lg border border-border hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            {isPlaying ? (
              <Pause className="size-4" aria-hidden />
            ) : (
              <Play className="size-4 fill-current" aria-hidden />
            )}
          </button>
        )}
        <button
          type="button"
          onClick={() => void frameRef.current?.requestFullscreen()}
          aria-label={`Assistir vídeo ${number} em tela cheia`}
          className="inline-flex size-9 items-center justify-center rounded-lg border border-border hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          <Maximize className="size-4" aria-hidden />
        </button>
      </div>
    </div>
  );
}
