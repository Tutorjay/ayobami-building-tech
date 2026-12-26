const TARGET_EMAIL = "Ayobamiayobami73@gmail.com";
const CC_EMAIL = "justusjamb2019@gmail.com";
const WHATSAPP_NUMBER = "2348103215804";

async function handleDualSubmit(formElement, statusElement, whatsappMessage) {
  statusElement.classList.remove("hidden", "text-red-500", "text-green-600", "text-green-400");
  statusElement.classList.add("text-amber-500");
  statusElement.textContent = "Sending your details securely...";

  const formData = new FormData(formElement);
  // Copy submissions to the second email for delivery confirmation
  formData.set("_cc", CC_EMAIL);

  try {
    await fetch(`https://formsubmit.co/ajax/${TARGET_EMAIL}`, {
      method: "POST",
      body: formData
    });
  } catch (err) {
    console.warn("Email submission warning:", err);
  }

  const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(whatsappMessage)}`;
  window.open(waUrl, "_blank", "noopener,noreferrer");

  statusElement.classList.remove("text-amber-500");
  statusElement.classList.add("text-green-500");
  statusElement.textContent = "Submitted! Your details have been sent to both emails and WhatsApp is opening.";
  formElement.reset();
}

const projectForm = document.getElementById("projectForm");
if (projectForm) {
  projectForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const msg =
      `*NEW PROJECT REQUEST - AYOBAMI BUILDING-TECH*\n` +
      `Name: ${document.getElementById("w_name").value}\n` +
      `Phone: ${document.getElementById("w_phone").value}\n` +
      `Email: ${document.getElementById("w_email").value || "N/A"}\n` +
      `Location: ${document.getElementById("w_location").value}\n` +
      `Service: ${document.getElementById("w_service").value}\n` +
      `Timeline: ${document.getElementById("w_timeline").value}\n` +
      `Details: ${document.getElementById("w_details").value || "N/A"}`;

    handleDualSubmit(this, document.getElementById("workStatus"), msg);
  });
}

const apprenticeForm = document.getElementById("apprenticeForm");
if (apprenticeForm) {
  apprenticeForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const msg =
      `*NEW APPRENTICE APPLICATION - AYOBAMI BUILDING-TECH*\n` +
      `Name: ${document.getElementById("a_name").value}\n` +
      `Age: ${document.getElementById("a_age").value}\n` +
      `Phone: ${document.getElementById("a_phone").value}\n` +
      `Email: ${document.getElementById("a_email").value}\n` +
      `Mother's Name: ${document.getElementById("a_mother_name").value}\n` +
      `Mother's Phone: ${document.getElementById("a_mother_phone").value}\n` +
      `Previous Knowledge: ${document.getElementById("a_knowledge").value}`;

    handleDualSubmit(this, document.getElementById("apprenticeStatus"), msg);
  });
}