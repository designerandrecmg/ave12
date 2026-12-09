import { useEffect, useRef, useState } from "react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { JubileeCountdown } from "@/components/site/JubileeCountdown";
import parishIllustration from "@/assets/PAROQUIA.svg";

export function JubileeDesktopPopup() {
  const [isDesktop, setIsDesktop] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const dismissed = useRef(false);

  useEffect(() => {
    const desktopQuery = window.matchMedia("(min-width: 1024px)");
    const syncVisibility = () => {
      setIsDesktop(desktopQuery.matches);
      setIsOpen(desktopQuery.matches && !dismissed.current);
    };

    syncVisibility();
    desktopQuery.addEventListener("change", syncVisibility);
    return () => desktopQuery.removeEventListener("change", syncVisibility);
  }, []);

  if (!isDesktop) return null;

  return (
    <Dialog
      open={isOpen}
      onOpenChange={(open) => {
        if (!open) dismissed.current = true;
        setIsOpen(open);
      }}
    >
      <DialogContent
        overlayClassName="bg-black/15 backdrop-blur-[2px]"
        className="max-h-[94vh] w-[min(94vw,1100px)] max-w-none overflow-y-auto border-0 bg-transparent p-0 shadow-none outline-none sm:rounded-none [&>button:last-child]:right-3 [&>button:last-child]:top-3 [&>button:last-child]:z-10 [&>button:last-child]:size-9 [&>button:last-child]:rounded-full [&>button:last-child]:border [&>button:last-child]:border-white/40 [&>button:last-child]:bg-white/15 [&>button:last-child]:p-2 [&>button:last-child]:text-white [&>button:last-child]:opacity-100 [&>button:last-child]:shadow-[0_4px_16px_rgb(0_0_0/25%)] [&>button:last-child]:backdrop-blur-xl [&>button:last-child]:transition-colors [&>button:last-child:hover]:bg-white/25"
      >
        <DialogTitle className="sr-only">Jubileu de Prata</DialogTitle>
        <section className="relative overflow-hidden rounded-[2rem] border border-white/55 bg-[#3b3c36]/65 px-6 py-8 text-white shadow-[0_28px_90px_rgb(0_0_0/35%)] backdrop-blur-lg backdrop-saturate-150 sm:px-10 sm:py-9 lg:px-14">
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-br from-white/20 via-white/5 to-black/20"
          />
          <div className="relative">
            <h2 className="mx-auto max-w-4xl text-center text-2xl leading-tight font-bold text-white uppercase [text-shadow:0_1px_3px_rgb(0_0_0/35%)] sm:text-3xl lg:text-4xl">
              Prepare o coração! A contagem regressiva já começou para celebrarmos o Jubileu de Prata
            </h2>
            <div className="mt-7 grid items-center gap-6 md:grid-cols-2 lg:mt-9 lg:gap-10">
              <JubileeCountdown variant="popup" />
              <img
                src={parishIllustration}
                alt="Ilustração da igreja matriz"
                className="mx-auto max-h-56 w-full max-w-sm object-contain opacity-90 drop-shadow-[0_1px_2px_rgb(0_0_0/25%)] sm:max-h-64"
              />
            </div>
            <p className="mt-7 text-center text-xl leading-tight font-bold text-white uppercase [text-shadow:0_1px_3px_rgb(0_0_0/35%)] sm:mt-9 sm:text-2xl lg:text-3xl">
              Acesse: ave12.com.br e confira para mais!
            </p>
          </div>
        </section>
      </DialogContent>
    </Dialog>
  );
}
