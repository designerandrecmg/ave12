import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import {
  Check,
  HeartHandshake,
  Minus,
  PackageCheck,
  Plus,
  Ruler,
  ShoppingBag,
  Store,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHero } from "@/components/site/Section";
import { Reveal } from "@/components/site/Reveal";
import { parish } from "@/data/site";
import camisetaImg from "@/assets/camiseta.svg";

export const Route = createFileRoute("/camisetas")({
  component: Camisetas,
  head: () => ({
    meta: [
      { title: "Camiseta Oficial Jubileu de Prata — Paróquia Nossa Senhora Aparecida" },
      {
        name: "description",
        content:
          "Camiseta da campanha Jubileu de Prata: consulte tamanhos e faça seu pedido pelo WhatsApp da secretaria paroquial.",
      },
      { property: "og:title", content: "Camiseta Oficial Jubileu de Prata" },
      { property: "og:description", content: "Vista a camisa da nossa comunidade." },
      { property: "og:url", content: "/camisetas" },
      { property: "og:type", content: "product" },
    ],
    links: [{ rel: "canonical", href: "/camisetas" }],
  }),
});

function Camisetas() {
  const adultSizes = ["P", "M", "G", "GG", "XG"];
  const childSizes = ["06", "08", "10"];
  const [sizeCategory, setSizeCategory] = useState("Adulto");
  const [selectedModel, setSelectedModel] = useState("Tradicional");
  const [selectedSize, setSelectedSize] = useState("M");
  const [selectedPayment, setSelectedPayment] = useState("Pix");
  const [quantity, setQuantity] = useState(1);
  const unitPrice = 35;
  const total = unitPrice * quantity;
  const purchaseMessage = `Olá! Quero comprar ${quantity} camiseta${quantity > 1 ? "s" : ""} do Jubileu de Prata, modelo ${selectedModel}, tamanho ${sizeCategory === "Infantil" ? "infantil " : ""}${selectedSize}, forma de pagamento: ${selectedPayment}, no valor total de R$ ${total.toFixed(2).replace(".", ",")}.`;

  return (
    <>
      <PageHero
        eyebrow="Venda pela secretaria"
        title="Camiseta Jubileu de Prata"
        description="Vista uma peça da nossa história e participe do 25º aniversário da Paróquia Nossa Senhora Aparecida."
      />

      <section className="section-y">
        <div className="container-page grid items-start gap-10 lg:grid-cols-[minmax(0,1.08fr)_minmax(22rem,.92fr)] lg:gap-16">
          <Reveal className="lg:sticky lg:top-28">
            <div className="relative overflow-hidden rounded-[2rem] border border-primary/10 bg-[radial-gradient(circle_at_50%_25%,#ffffff_0%,#edf9fd_58%,#d9f1f8_100%)] p-5 shadow-[0_24px_70px_rgba(45,179,223,.16)] sm:p-8">
              <img
                src={camisetaImg}
                alt="Camiseta oficial Jubileu de Prata da Paróquia Nossa Senhora Aparecida"
                width={1200}
                height={1200}
                className="aspect-square w-full object-contain drop-shadow-[0_28px_25px_rgba(0,0,0,.16)]"
              />
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.16em] text-primary uppercase">
              <HeartHandshake className="size-4" aria-hidden />
              Campanha Jubileu de Prata
            </div>
            <h2 className="mt-4 text-3xl font-semibold md:text-5xl">
              Camiseta oficial da campanha
            </h2>
            <p className="mt-5 text-base leading-relaxed text-muted-foreground md:text-lg">
              Confeccionada em tecido macio e confortável, com a identidade visual do Jubileu de Prata.
              Uma lembrança especial para celebrar os 25 anos da nossa comunidade.
            </p>

            <div className="mt-7 flex items-end justify-between border-b border-border pb-7">
              <div>
                <p className="text-sm text-muted-foreground">Valor unitário</p>
                <p className="mt-1 text-4xl font-semibold text-gradient">R$ 35,00</p>
              </div>
              <span className="rounded-full bg-accent px-3 py-1.5 text-xs font-semibold text-primary">
                Pagamento na secretaria
              </span>
            </div>

            <div className="mt-5 rounded-2xl border border-border bg-surface p-4">
              <p className="text-sm font-semibold">Escolha a forma de pagamento</p>
              <div className="mt-3 grid grid-cols-2 gap-2">
                {["Pix", "Cartão de crédito", "Débito", "Dinheiro"].map((payment) => (
                  <button
                    key={payment}
                    type="button"
                    aria-pressed={selectedPayment === payment}
                    onClick={() => setSelectedPayment(payment)}
                    className={`min-h-11 rounded-xl border px-3 py-2 text-sm font-medium transition ${
                      selectedPayment === payment
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border bg-background hover:border-primary/50"
                    }`}
                  >
                    {payment}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-7">
              <p className="text-sm font-semibold">Escolha o modelo</p>
              <div className="mt-3 grid grid-cols-2 gap-3">
                {["Tradicional", "Babylook"].map((model) => (
                  <button
                    key={model}
                    type="button"
                    aria-pressed={selectedModel === model}
                    onClick={() => setSelectedModel(model)}
                    className={`h-12 rounded-xl border text-sm font-semibold transition ${
                      selectedModel === model
                        ? "border-primary bg-primary text-primary-foreground shadow-[0_8px_24px_rgba(45,179,223,.24)]"
                        : "border-border bg-background hover:border-primary/50"
                    }`}
                  >
                    {model}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-7">
              <div className="flex items-center justify-between">
                <p className="text-sm font-semibold">Escolha o tamanho</p>
                <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <Ruler className="size-4" aria-hidden />
                  Para {selectedModel}
                </span>
              </div>
              <div className="mt-3 grid grid-cols-2 gap-3">
                {["Adulto", "Infantil"].map((category) => (
                  <button
                    key={category}
                    type="button"
                    aria-pressed={sizeCategory === category}
                    onClick={() => {
                      setSizeCategory(category);
                      setSelectedSize(category === "Adulto" ? "M" : "08");
                    }}
                    className={`h-11 rounded-xl border text-sm font-semibold transition ${
                      sizeCategory === category
                        ? "border-primary bg-primary text-primary-foreground shadow-[0_8px_24px_rgba(45,179,223,.24)]"
                        : "border-border bg-background hover:border-primary/50"
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
              <div
                className={`mt-3 grid gap-2 ${sizeCategory === "Adulto" ? "grid-cols-5" : "grid-cols-3"}`}
              >
                {(sizeCategory === "Adulto" ? adultSizes : childSizes).map((size) => (
                  <button
                    key={size}
                    type="button"
                    aria-pressed={selectedSize === size}
                    onClick={() => setSelectedSize(size)}
                    className={`relative h-12 rounded-xl border text-sm font-semibold transition ${
                      selectedSize === size
                        ? "border-primary bg-primary text-primary-foreground shadow-[0_8px_24px_rgba(45,179,223,.24)]"
                        : "border-border bg-background hover:border-primary/50"
                    }`}
                  >
                    {size}
                    {selectedSize === size ? (
                      <span className="absolute -right-1 -top-1 flex size-4 items-center justify-center rounded-full bg-black text-white">
                        <Check className="size-2.5" strokeWidth={3} aria-hidden />
                      </span>
                    ) : null}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-6">
              <p className="text-sm font-semibold">Quantidade</p>
              <div className="mt-3 flex items-center gap-3">
                <div className="flex h-12 items-center rounded-xl border border-border bg-background p-1">
                  <button
                    type="button"
                    aria-label="Diminuir quantidade"
                    disabled={quantity === 1}
                    onClick={() => setQuantity((value) => Math.max(1, value - 1))}
                    className="flex size-10 items-center justify-center rounded-lg text-muted-foreground transition hover:bg-accent disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <Minus className="size-4" aria-hidden />
                  </button>
                  <span className="w-10 text-center text-sm font-semibold" aria-live="polite">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    aria-label="Aumentar quantidade"
                    disabled={quantity === 10}
                    onClick={() => setQuantity((value) => Math.min(10, value + 1))}
                    className="flex size-10 items-center justify-center rounded-lg text-muted-foreground transition hover:bg-accent disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <Plus className="size-4" aria-hidden />
                  </button>
                </div>
                <p className="text-sm text-muted-foreground">
                  Total: <strong className="text-foreground">R$ {total.toFixed(2).replace(".", ",")}</strong>
                </p>
              </div>
            </div>

            <Button asChild size="lg" className="mt-7 h-14 w-full rounded-full text-base">
              <a
                href={`${parish.whatsapp}?text=${encodeURIComponent(purchaseMessage)}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <ShoppingBag className="size-5" aria-hidden />
                Comprar pelo WhatsApp
              </a>
            </Button>
            <p className="mt-3 text-center text-xs leading-relaxed text-muted-foreground">
              A disponibilidade será confirmada pela secretaria paroquial pelo WhatsApp oficial.
            </p>

            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-border bg-surface p-4">
                <PackageCheck className="size-5 text-primary" aria-hidden />
                <p className="mt-3 text-xs text-muted-foreground">Disponibilidade</p>
                <p className="mt-1 text-sm font-semibold">Estoque por lote</p>
              </div>
              <div className="rounded-2xl border border-border bg-surface p-4">
                <Store className="size-5 text-primary" aria-hidden />
                <p className="mt-3 text-xs text-muted-foreground">Entrega</p>
                <p className="mt-1 text-sm font-semibold">Retirada na secretaria</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
