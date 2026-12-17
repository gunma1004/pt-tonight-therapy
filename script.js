const PHONE = "0507-1280-3199";

function attachCopy(buttonId, toastId) {
  const btn = document.getElementById(buttonId);
  const toast = document.getElementById(toastId);
  if (!btn) return;

  btn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(PHONE);
      if (toast) toast.textContent = `연락처(${PHONE})가 복사되었습니다.`;
    } catch {
      if (toast) toast.textContent = `연락처: ${PHONE}`;
    }
  });
}

attachCopy("copyPhoneHero", "heroToast");
attachCopy("copyPhoneDock", "heroToast");

const chips = document.querySelectorAll(".filter-chip");
const cards = document.querySelectorAll(".zone-card");

chips.forEach((chip) => {
  chip.addEventListener("click", () => {
    const filter = chip.dataset.filter;
    chips.forEach((c) => c.classList.remove("active"));
    chip.classList.add("active");

    cards.forEach((card) => {
      const cat = card.dataset.category;
      const show = filter === "all" || cat === filter;
      card.classList.toggle("hidden", !show);
    });
  });
});