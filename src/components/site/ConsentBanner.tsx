import { useEffect, useRef, useState } from "react";

import { needsAnswer, onConsentChange, readChoice, saveChoices } from "@/lib/consent";

import { PageLink } from "./PageLink";

const BTN =
  "inline-flex min-h-11 items-center justify-center rounded-full border border-foreground bg-card px-5 py-2.5 font-display text-sm font-semibold text-foreground hover:bg-accent";

interface Props {
  /** Vrai sur la page de politique de confidentialité : le bandeau ne bloque pas la lecture. */
  onPolicyPage: boolean;
  settingsOpen: boolean;
  onSettingsOpenChange: (open: boolean) => void;
  /** Signale si la fenêtre bloque la page (pour rendre le reste inerte). */
  onBlockingChange: (blocking: boolean) => void;
}

export function ConsentBanner({ onPolicyPage, settingsOpen, onSettingsOpenChange, onBlockingChange }: Props) {
  const [asking, setAsking] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [gpc, setGpc] = useState(false);
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let alive = true;
    const refresh = () => {
      void needsAnswer(["analytics"]).then((needed) => {
        if (alive) setAsking(needed);
      });
      setAnalytics(readChoice("analytics") === "granted");
    };
    setGpc((navigator as unknown as { globalPrivacyControl?: boolean }).globalPrivacyControl === true);
    refresh();
    const off = onConsentChange(refresh);
    return () => {
      alive = false;
      off();
    };
  }, []);

  const visible = asking || settingsOpen;
  const blocking = visible && !onPolicyPage;

  useEffect(() => {
    onBlockingChange(blocking);
    if (!blocking) return;
    const previous = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    panel.current?.focus();
    return () => {
      document.documentElement.style.overflow = previous;
    };
  }, [blocking, onBlockingChange]);

  // Sur la page de politique, le panneau est fixé en bas : on réserve sa hauteur.
  useEffect(() => {
    if (!visible || !onPolicyPage || !panel.current) return;
    document.body.style.paddingBottom = `${panel.current.offsetHeight + 24}px`;
    return () => {
      document.body.style.paddingBottom = "";
    };
  }, [visible, onPolicyPage, settingsOpen]);

  if (!visible) return null;

  const close = () => {
    setAsking(false);
    onSettingsOpenChange(false);
  };
  const answer = (choice: "granted" | "denied") => {
    saveChoices({ analytics: choice });
    close();
  };

  const trapFocus = (event: React.KeyboardEvent) => {
    if (!blocking || event.key !== "Tab" || !panel.current) return;
    const items = panel.current.querySelectorAll<HTMLElement>("a[href], button:not([disabled]), input:not([disabled])");
    const first = items[0];
    const last = items[items.length - 1];
    if (!first || !last) return;
    if (event.shiftKey && (document.activeElement === first || document.activeElement === panel.current)) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  const content = (
    <div
      ref={panel}
      tabIndex={-1}
      onKeyDown={trapFocus}
      {...(blocking
        ? { role: "dialog", "aria-modal": true, "aria-labelledby": "consent-title" }
        : { role: "region", "aria-labelledby": "consent-title" })}
      className="w-full max-w-xl rounded-3xl border border-foreground bg-card p-6 shadow-card outline-hidden md:p-8"
    >
      <h2 id="consent-title" className="font-display text-xl font-bold">
        {settingsOpen ? "Paramètres des cookies" : "Mesure d'audience"}
      </h2>
      <p className="mt-3 text-sm leading-relaxed">
        Nous comptons les visites sans vous identifier. Si vous acceptez, nous mesurons aussi les clics et d'autres
        actions. Cela nous aide à améliorer le site.{" "}
        <PageLink slug="politique-confidentialite" className="link-ink">
          Politique de confidentialité
        </PageLink>
      </p>

      {settingsOpen ? (
        <div className="mt-5 grid gap-3">
          <div className="rounded-xl border border-border p-4">
            <p className="font-display font-semibold">Nécessaires</p>
            <p className="mt-1 text-sm text-muted-foreground">Toujours actifs : ils assurent le fonctionnement du site.</p>
          </div>
          <label className="flex items-start justify-between gap-4 rounded-xl border border-border p-4">
            <span>
              <span className="block font-display font-semibold">Mesure d'audience, fournie par Lovable</span>
              <span className="mt-1 block text-sm text-muted-foreground">
                Clics et actions sur le site. En cas de refus, nous comptons les visites sans vous identifier.
              </span>
            </span>
            <input
              type="checkbox"
              className="mt-1 size-5 shrink-0 accent-(--color-primary)"
              checked={!gpc && analytics}
              disabled={gpc}
              onChange={(event) => setAnalytics(event.target.checked)}
            />
          </label>
          {gpc ? (
            <p className="text-sm text-muted-foreground">
              Le signal de confidentialité de votre navigateur s'applique : la mesure reste désactivée.
            </p>
          ) : null}
          <button type="button" className={BTN} onClick={() => answer(!gpc && analytics ? "granted" : "denied")}>
            Enregistrer mes choix
          </button>
        </div>
      ) : (
        <div className="mt-6 grid gap-3">
          <div className="grid grid-cols-2 gap-3">
            <button type="button" className={BTN} onClick={() => answer("denied")}>
              Tout refuser
            </button>
            <button type="button" className={BTN} onClick={() => answer("granted")}>
              Tout accepter
            </button>
          </div>
          <button
            type="button"
            className="justify-self-start rounded-md text-sm text-muted-foreground underline underline-offset-4"
            onClick={() => onSettingsOpenChange(true)}
          >
            Paramètres des cookies
          </button>
        </div>
      )}
    </div>
  );

  if (blocking) {
    return <div className="fixed inset-0 z-50 grid place-items-center bg-foreground/60 p-4">{content}</div>;
  }
  return <div className="fixed inset-x-0 bottom-0 z-50 flex justify-center p-4">{content}</div>;
}
