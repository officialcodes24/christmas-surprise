import { createSurprise } from "./surprise.js";
import { createSubmission, sendSubmission } from "./submission.js";

const form = document.querySelector("#surprise-form");
const nameField = document.querySelector("#guest-name");
const relationshipField = document.querySelector("#relationship");
const hostNameField = document.querySelector("#host-name");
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
const giftImage = document.querySelector("#gift-image");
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
  });

  guestGreeting.textContent = nameField.value.trim();
  dialogGreeting.textContent = surprise.greeting;
  giftImage.src = surprise.gift.image;
  giftImage.alt = surprise.gift.imageAlt;
  giftTitle.textContent = surprise.gift.title;
  giftDescription.textContent = surprise.gift.description;

  revealedGift.hidden = true;
  revealedGift.classList.remove("is-revealed");
  openGiftButton.disabled = false;
  openGiftButton.classList.remove("is-open");
  openGiftButton.setAttribute("aria-expanded", "false");
  giftBoxPrompt.textContent = "Tap or press Enter or Space to open your surprise";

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
  formStatus.textContent = "Sending your answers through FormSubmit…";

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
  revealedGift.classList.remove("is-revealed");
  openGiftButton.disabled = true;
  openGiftButton.classList.add("is-open");
  openGiftButton.setAttribute("aria-expanded", "true");
  giftBoxPrompt.textContent = "Surprise unwrapped!";
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    revealedGift.classList.add("is-revealed");
  } else {
    window.requestAnimationFrame(() => revealedGift.classList.add("is-revealed"));
  }
  giftTitle.focus();
});

closeDialogButton.addEventListener("click", () => dialog.close());
dialog.addEventListener("close", () => submitButton.focus());
