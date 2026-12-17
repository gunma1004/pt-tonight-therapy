const CONTACT_PHONE = "0507-1280-3199";

const regions = [
  {
    name: "평택 전체",
    summary: "오늘밤테라피 평택점의 평택 전 지역 안내 및 상담 연결을 제공합니다.",
    phone: CONTACT_PHONE
  },
  {
    name: "평택역·비전동",
    summary: "평택역 및 비전동 권역 이용 안내와 상담 정보를 확인하실 수 있습니다.",
    phone: CONTACT_PHONE
  },
  {
    name: "소사벌·합정동",
    summary: "소사벌 및 합정동 권역 안내와 문의 연결을 지원합니다.",
    phone: CONTACT_PHONE
  },
  {
    name: "안중·포승·팽성",
    summary: "안중·포승·팽성 등 평택 서부·남부 권역 이용 안내를 제공합니다.",
    phone: CONTACT_PHONE
  }
];

const regionButtonsEl = document.getElementById("regionButtons");
const regionPanelEl = document.getElementById("regionPanel");
const copyBtnEl = document.getElementById("copyBtn");
const copyStatusEl = document.getElementById("copyStatus");
const contactNumberEl = document.getElementById("contactNumber");
const yearEl = document.getElementById("year");

if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

if (contactNumberEl) {
  contactNumberEl.textContent = CONTACT_PHONE;
}

function renderRegion(index) {
  const selected = regions[index];
  if (!selected) return;

  const buttons = regionButtonsEl.querySelectorAll(".region-btn");
  buttons.forEach((btn, idx) => {
    btn.classList.toggle("active", idx === index);
  });

  regionPanelEl.innerHTML = `
    <h3>오늘밤테라피 평택점 · ${selected.name}</h3>
    <p style="margin-top: 8px; color: #4b5563;">${selected.summary}</p>
    <p style="margin-top: 10px; font-size: 0.95rem;">
      <strong>상담 전화:</strong> <a href="tel:${selected.phone}" style="color: #0f62fe; font-weight: 600;">${selected.phone}</a>
    </p>
  `;
}

regions.forEach((region, idx) => {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "region-btn";
  btn.textContent = region.name;
  btn.addEventListener("click", () => renderRegion(idx));
  regionButtonsEl.appendChild(btn);
});

renderRegion(0);

if (copyBtnEl && contactNumberEl) {
  copyBtnEl.addEventListener("click", async () => {
    const textToCopy = contactNumberEl.textContent.trim();
    try {
      await navigator.clipboard.writeText(textToCopy);
      copyStatusEl.textContent = `연락처(${textToCopy})가 클립보드에 복사되었습니다.`;
    } catch {
      copyStatusEl.textContent = `연락처: ${textToCopy}`;
    }
  });
}