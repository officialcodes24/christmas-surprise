import { createSurprise } from "./surprise.js";
import { createSubmission, sendSubmission } from "./submission.js";

const form = document.querySelector("#surprise-form");
const nameField = document.querySelector("#guest-name");
const relationshipField = document.querySelector("#relationship");
const hostNameField = document.querySelector("#host-name");
const consentField = document.querySelector("#email-consent");
const submitButton = form.querySelector('button[type="submit"]');
const submitLabel = document.querySelector("#submit-label");
const formStatus = document.querySelector(".form-status");
const dialog = document.querySelector("#surprise-dialog");
const closeDialogButton = document.querySelector("#close-dialog");
const guestGreeting = document.querySelector("#guest-greeting");
const dialogGreeting = document.querySelector("#dialog-greeting");
const openGiftButton = document.querySelector("#open-gift");
const giftBoxPrompt = document.querySelector("#gift-box-prompt");
const revealedGift = document.querySelector("#revealed-gift");
const giftTitle = document.querySelector("#gift-title");
const giftDescription = document.querySelector("#gift-description");

function prepareSurprise() {
  const surprise = createSurprise({
    name: nameField.value,
    hostName: hostNameField.value,
    relationship: relationshipField.value,
  });

  const submission = createSubmission({
    name: nameField.value,
    hostName: hostNameField.value,
    relationship: relationshipField.selectedOptions[0].textContent,
    gift: surprise.gift,
    consent: consentField.checked,
  });

  guestGreeting.textContent = nameField.value.trim();
  dialogGreeting.textContent = surprise.greeting;
  giftTitle.textContent = surprise.gift.title;
  giftDescription.textContent = surprise.gift.description;

  revealedGift.hidden = true;
  openGiftButton.disabled = false;
  openGiftButton.classList.remove("is-open");
  openGiftButton.setAttribute("aria-expanded", "false");
  giftBoxPrompt.textContent = "Tap to open your surprise";

  return submission;
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!form.reportValidity()) {
    return;
  }

  submitButton.disabled = true;
  form.setAttribute("aria-busy", "true");
  submitLabel.textContent = "Sending your answers…";
  formStatus.hidden = false;
  formStatus.textContent = "Sending your consented answers through FormSubmit…";

  try {
    const submission = prepareSurprise();
    await sendSubmission(submission);
    formStatus.hidden = true;
    dialog.showModal();
    openGiftButton.focus();
  } catch {
    formStatus.textContent = "We couldn't confirm your response. If you already received a confirmation, please don't submit it again. Otherwise, check your connection and try again.";
  } finally {
    submitButton.disabled = false;
    form.removeAttribute("aria-busy");
    submitLabel.textContent = "Send my answers & reveal";
  }
});

openGiftButton.addEventListener("click", () => {
  if (openGiftButton.disabled) {
    return;
  }

  revealedGift.hidden = false;
  openGiftButton.disabled = true;
  openGiftButton.classList.add("is-open");
  openGiftButton.setAttribute("aria-expanded", "true");
  giftBoxPrompt.textContent = "Surprise unwrapped!";
  giftTitle.focus();
});

closeDialogButton.addEventListener("click", () => dialog.close());
dialog.addEventListener("close", () => submitButton.focus());
