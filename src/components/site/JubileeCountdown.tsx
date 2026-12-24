import { useEffect, useState } from "react";
import { Share2 } from "lucide-react";
import jubileeBanner from "@/assets/BANNER EM FRENTE A IGREJA.svg";

type CountdownResponse = {
  targetDate: string;
  remainingMilliseconds: number;
  remaining: {
    days: number;
    hours: number;
    minutes: number;
    seconds: number;
  };
};

type JubileeCountdownProps = {
  variant?: "home" | "popup" | "page";
};

export function JubileeCountdown({ variant = "home" }: JubileeCountdownProps) {
  const [countdown, setCountdown] = useState<CountdownResponse["remaining"] | null>(null);
  const [targetDate, setTargetDate] = useState("2027-01-26");
  const [error, setError] = useState<string | null>(null);
  const [isSharing, setIsSharing] = useState(false);

  useEffect(() => {
    let remainingMilliseconds = 0;
    let active = true;

    const updateLocalCountdown = () => {
      remainingMilliseconds = Math.max(0, remainingMilliseconds - 1000);
      const remainingSeconds = Math.floor(remainingMilliseconds / 1000);
      setCountdown({
        days: Math.floor(remainingSeconds / 86400),
        hours: Math.floor((remainingSeconds % 86400) / 3600),
        minutes: Math.floor((remainingSeconds % 3600) / 60),
        seconds: remainingSeconds % 60,
      });
    };

    const fetchCountdown = async () => {
      try {
        const response = await fetch("/api/countdown", { cache: "no-store" });
        if (!response.ok) throw new Error("Não foi possível carregar a contagem regressiva.");

        const data = (await response.json()) as CountdownResponse;
        if (!active) return;
        remainingMilliseconds = data.remainingMilliseconds;
        setTargetDate(data.targetDate);
        setCountdown(data.remaining);
        setError(null);
      } catch (error) {
        if (!active) return;
        console.error("Não foi possível carregar a contagem regressiva do Jubileu.", error);
        setError("Não foi possível carregar a contagem regressiva.");
      }
    };

    void fetchCountdown();
    const localTimer = setInterval(updateLocalCountdown, 1000);
    const apiTimer = setInterval(() => void fetchCountdown(), 60000);

    return () => {
      active = false;
      clearInterval(localTimer);
      clearInterval(apiTimer);
    };
  }, []);

  const units = [
    { value: countdown?.days ?? 0, label: "Dias" },
    { value: countdown?.hours ?? 0, label: "Horas" },
    { value: countdown?.minutes ?? 0, label: "Minutos" },
    { value: countdown?.seconds ?? 0, label: "Segundos" },
  ];

  const shareCountdown = async () => {
    if (isSharing) return;
    setIsSharing(true);

    try {
      const days = countdown?.days ?? 0;
      const bannerResponse = await fetch(jubileeBanner);
      if (!bannerResponse.ok) throw new Error("Não foi possível carregar o banner.");
      const bannerBlob = await bannerResponse.blob();
      const bannerUrl = URL.createObjectURL(bannerBlob);
      const banner = new Image();
      banner.src = bannerUrl;
      await banner.decode();

      const canvas = document.createElement("canvas");
      canvas.width = 810;
      canvas.height = 1440;
      const context = canvas.getContext("2d");
      if (!context) throw new Error("Não foi possível criar a imagem.");

      context.drawImage(banner, 0, 0, canvas.width, canvas.height);
      URL.revokeObjectURL(bannerUrl);

      const number = String(days).padStart(2, "0");
      const box = { x: 67, y: 1218, width: 306, height: 164 };
      const maximumFontSize = 150;
      let fontSize = maximumFontSize;
      context.textAlign = "center";
      context.textBaseline = "middle";
      context.fillStyle = "#003ba5";
      context.font = `900 ${fontSize}px "Arial Narrow", Arial, sans-serif`;

      while (context.measureText(number).width > box.width - 24 && fontSize > 80) {
        fontSize -= 10;
        context.font = `900 ${fontSize}px "Arial Narrow", Arial, sans-serif`;
      }

      context.fillText(number, box.x + box.width / 2, box.y + box.height / 2);

      const blob = await new Promise<Blob>((resolve, reject) => {
        canvas.toBlob((result) => {
          if (result) resolve(result);
          else reject(new Error("Não foi possível gerar a imagem."));
        }, "image/png");
      });

      const file = new File([blob], `faltam-${days}-dias.png`, { type: "image/png" });
      const shareUrl = `${window.location.origin}/ave12`;
      const shareData: ShareData = {
        title: "Jubileu de Prata",
        text: `Faltam ${days} dias para o Jubileu de Prata da Paróquia Nossa Senhora Aparecida.`,
        url: shareUrl,
      };

      const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
      if (
        isMobile &&
        navigator.share &&
        navigator.canShare &&
        navigator.canShare({ files: [file] })
      ) {
        await navigator.share({ ...shareData, files: [file] });
      } else {
        const downloadUrl = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = downloadUrl;
        link.download = file.name;
        document.body.appendChild(link);
        link.click();
        window.setTimeout(() => {
          link.remove();
          URL.revokeObjectURL(downloadUrl);
        }, 1000);
      }
    } catch (shareError) {
      if (shareError instanceof DOMException && shareError.name === "AbortError") return;
      console.error("Não foi possível compartilhar a contagem do Jubileu.", shareError);
    } finally {
      setIsSharing(false);
    }
  };

  const shareButton = (className: string) => (
    <button
      type="button"
      onClick={() => void shareCountdown()}
      disabled={isSharing || !countdown}
      className={className}
    >
      <Share2 className="size-4" aria-hidden />
      {isSharing
        ? "Preparando..."
        : variant === "page"
          ? "Baixar contagem"
          : "Compartilhar contagem"}
    </button>
  );

  if (error) {
    return (
      <p
        className={
          variant === "popup" || variant === "page" ? "text-center text-sm text-white" : "text-sm"
        }
      >
        {error}
      </p>
    );
  }

  if (variant === "page") {
    return (
      <div
        className="w-full max-w-[24rem] rounded-[1.5rem] border border-white/65 bg-[#2db3df] p-4 text-[#08364c] shadow-[0_20px_50px_rgb(45_179_223/35%)]"
        role="timer"
      >
        <div className="mb-3 flex items-center justify-between gap-2">
          <span className="text-xs font-bold tracking-wide text-[#08364c] uppercase">
            Jubileu de Prata
          </span>
          <span className="text-xs font-semibold text-[#08364c]">
            26 jan {targetDate.slice(0, 4)}
          </span>
        </div>
        <div className="grid grid-cols-4 gap-2">
          {units.map((unit) => (
            <div
              key={unit.label}
              className="flex min-h-20 flex-col items-center justify-center rounded-xl border border-white/75 bg-white/70 px-1 shadow-[inset_0_1px_rgb(255_255_255/60%)] backdrop-blur-sm"
            >
              <strong className="text-2xl font-semibold tracking-tight text-[#08364c] tabular-nums sm:text-3xl">
                {String(unit.value).padStart(2, "0")}
              </strong>
              <span className="mt-1 text-[0.6rem] font-semibold text-[#164b61] uppercase sm:text-xs">
                {unit.label}
              </span>
            </div>
          ))}
        </div>
        {shareButton(
          "mt-3 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#08364c] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#0b4b67] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#08364c] disabled:cursor-wait disabled:opacity-70",
        )}
      </div>
    );
  }

  if (variant === "popup") {
    return (
      <div
        className="w-full rounded-[1.35rem] border border-white/45 bg-white/10 p-5 shadow-[0_16px_40px_rgb(0_0_0/20%)] backdrop-blur-xl backdrop-saturate-150 sm:p-6"
        role="timer"
      >
        <div className="mb-3 flex items-center justify-between gap-2">
          <span className="text-xs font-bold tracking-wide text-white uppercase">
            Jubileu de Prata
          </span>
          <span className="text-xs font-semibold text-white">26 jan {targetDate.slice(0, 4)}</span>
        </div>
        <div className="grid grid-cols-4 gap-2">
          {units.map((unit) => (
            <div
              key={unit.label}
              className="flex min-h-24 flex-col items-center justify-center rounded-xl border border-white/40 bg-white/15 px-1 text-white shadow-[inset_0_1px_rgb(255_255_255/25%)] backdrop-blur-lg backdrop-saturate-150"
            >
              <strong className="text-3xl font-semibold tracking-tight tabular-nums sm:text-4xl">
                {String(unit.value).padStart(2, "0")}
              </strong>
              <span className="mt-1 text-[0.65rem] font-semibold uppercase sm:text-sm">
                {unit.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div
      className="w-full max-w-[18rem] rounded-[1.35rem] border border-[oklch(1_0_0/22%)] bg-[oklch(1_0_0/10%)] p-2.5 shadow-[0_16px_40px_oklch(0_0_0/22%)] backdrop-blur-xl"
      role="timer"
    >
      <div className="mb-2 flex items-center justify-between px-0.5">
        <span className="text-[0.58rem] font-semibold tracking-[0.14em] text-[oklch(1_0_0/72%)] uppercase">
          Jubileu de Prata
        </span>
        <span className="text-[0.68rem] font-medium text-[oklch(1_0_0/90%)]">
          26 jan{targetDate ? ` ${targetDate.slice(0, 4)}` : ""}
        </span>
      </div>
      <div className="grid grid-cols-4 gap-1.5">
        {units.map((unit) => (
          <div
            key={unit.label}
            className="flex min-h-16 flex-col items-center justify-center rounded-[0.85rem] border border-[oklch(1_0_0/16%)] bg-[oklch(1_0_0/10%)] px-1 shadow-[inset_0_1px_oklch(1_0_0/14%)]"
          >
            <strong className="text-xl font-semibold tracking-tight text-white tabular-nums sm:text-2xl">
              {String(unit.value).padStart(2, "0")}
            </strong>
            <span className="mt-1 text-[0.52rem] font-medium text-[oklch(1_0_0/68%)] uppercase sm:text-[0.58rem]">
              {unit.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
