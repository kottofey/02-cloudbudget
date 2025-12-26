import { langSelect, usFlag, ruFlag } from "@/scripts/elements";

// -----------------------------------------------------------------------------
// Actions
// -----------------------------------------------------------------------------

const showFlag = (lang: "ru" | "en") => {
  if (lang === "ru") {
    ruFlag?.classList.remove("header__lang--hide-flag");
    usFlag?.classList.add("header__lang--hide-flag");
  } else {
    usFlag?.classList.remove("header__lang--hide-flag");
    ruFlag?.classList.add("header__lang--hide-flag");
  }
};

// -----------------------------------------------------------------------------
// Listeners
// -----------------------------------------------------------------------------
langSelect?.addEventListener("change", (e: Event) => {
  const target = e.target;

  if (target !== null && target instanceof HTMLSelectElement) {
    showFlag(target.value as "ru" | "en");
  }
});
