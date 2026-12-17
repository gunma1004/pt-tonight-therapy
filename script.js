const PHONE = "0507-1280-3199";

function bindCopy(id) {
  const el = document.getElementById(id);
  const feedback = document.getElementById("copyFeedback");
  if (!el) return;

  el.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(PHONE);
      if (feedback) feedback.textContent = `연락처(${PHONE})가 복사되었습니다.`;
    } catch {
      if (feedback) feedback.textContent = `연락처: ${PHONE}`;
    }
  });
}

bindCopy("copyBtn");
bindCopy("copyStickyBtn");

const timePills = document.querySelectorAll(".time-pill");
const timeLabels = document.querySelectorAll(".js-time-label");

timePills.forEach((pill) => {
  pill.addEventListener("click", () => {
    const selected = pill.dataset.time;
    timePills.forEach((p) => p.classList.remove("active"));
    pill.classList.add("active");
    timeLabels.forEach((label) => {
      label.textContent = selected;
    });
  });
});

document.querySelectorAll(".acc-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const item = btn.closest(".acc-item");
    if (!item) return;
    const open = item.classList.toggle("open");
    btn.setAttribute("aria-expanded", String(open));
    const sign = btn.querySelector(".acc-sign");
    if (sign) sign.textContent = open ? "−" : "+";
  });
});