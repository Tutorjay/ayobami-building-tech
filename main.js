const WHATSAPP_NUMBER = "2348103215804";
const PRIMARY_EMAIL = "Ayobamiayobami73@gmail.com";
const CC_EMAIL = "justusjamb2019@gmail.com";

const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

const menuBtn = document.getElementById("menuBtn");
const mobileMenu = document.getElementById("mobileMenu");
if (menuBtn && mobileMenu) {
  menuBtn.addEventListener("click", () => {
    mobileMenu.classList.toggle("hidden");
  });
}

document.querySelectorAll(".faq-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const panel = btn.nextElementSibling;
    const icon = btn.querySelector(".faq-icon");
    if (!panel) return;
    const isHidden = panel.classList.contains("hidden");
    panel.classList.toggle("hidden", !isHidden);
    if (icon) icon.textContent = isHidden ? "\u2212" : "+";
  });
});

async function handleFormSubmit(event) {
  event.preventDefault();
  const form = event.target;
  const statusEl = form.querySelector("#formStatus") || document.getElementById("formStatus");
  const submitBtn = form.querySelector("button[type='submit']");
  const formType = form.dataset.formType || "Website Inquiry";

  const formData = new FormData(form);
  formData.append("_subject", `New ${formType} - AYOBAMI BUILDING-TECH`);
  formData.append("_cc", CC_EMAIL);
  formData.append("_captcha", "false");
  formData.append("_template", "table");

  const lines = [`*New ${formType}*`, ""];
  for (const [key, value] of formData.entries()) {
    if (!key.startsWith("_") && String(value).trim() !== "") {
      lines.push(`*${key.replace(/_/g, " ")}:* ${value}`);
    }
  }
  const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;

  if (submitBtn) submitBtn.disabled = true;
  if (statusEl) statusEl.textContent = "Dispatching to email before opening WhatsApp...";

  try {
    await fetch(`https://formsubmit.co/ajax/${PRIMARY_EMAIL}`, {
      method: "POST",
      headers: { Accept: "application/json" },
      body: formData,
    });
    if (statusEl) statusEl.textContent = "Sent. Opening WhatsApp...";
  } catch (err) {
    if (statusEl) statusEl.textContent = "Opening WhatsApp...";
  } finally {
    if (submitBtn) submitBtn.disabled = false;
    window.location.href = waUrl;
  }
}

["workForm", "apprenticeForm"].forEach((id) => {
  const form = document.getElementById(id);
  if (form) form.addEventListener("submit", handleFormSubmit);
});
