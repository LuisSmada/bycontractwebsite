export const SCROLL_KEY = "bycontract:scroll-anchor";

// Sections repérables de la page, de haut en bas.
const ANCHORS = [
  "top",
  "comment-ca-marche",
  "fonctionnalites",
  "echeances",
  "pour-qui",
  "tarifs",
  "faq",
  "cta",
  "footer",
];

// Mémorise la section visible et la distance entre son bord haut et le haut de l'écran.
export const captureScrollAnchor = () => {
  let anchor: { id: string; offset: number } | null = null;
  for (const id of ANCHORS) {
    const el = document.getElementById(id);
    if (!el) continue;
    const top = el.getBoundingClientRect().top;
    if (top <= 1) anchor = { id, offset: top };
  }
  if (anchor) sessionStorage.setItem(SCROLL_KEY, JSON.stringify(anchor));
};

// Remet l'utilisateur au même endroit après un changement de langue.
export const restoreScrollAnchor = () => {
  const raw = sessionStorage.getItem(SCROLL_KEY);
  if (!raw) return;
  sessionStorage.removeItem(SCROLL_KEY);

  try {
    const { id, offset } = JSON.parse(raw) as { id: string; offset: number };
    const apply = () => {
      const el = document.getElementById(id);
      if (!el) return;
      window.scrollTo({
        top: el.getBoundingClientRect().top + window.scrollY - offset,
        behavior: "instant",
      });
    };
    apply();
    // Les images chargent après coup et décalent légèrement la mise en page.
    window.setTimeout(apply, 300);
  } catch {
    // Valeur illisible : on laisse la page où elle est.
  }
};
