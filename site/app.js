import { createShareMessage, createSurprise, createWhatsAppUrl } from "./surprise.js";

const form = document.querySelector("#surprise-form");
const nameField = document.querySelector("#guest-name");
const relationshipField = document.querySelector("#relationship");
const result = document.querySelector("#gift-result");
const greetingLine = document.querySelector("#greeting-line");
const giftTitle = document.querySelector("#gift-title");
const giftDescription = document.querySelector("#gift-description");
const giftSymbol = document.querySelector("#gift-symbol");
const shareMessage = document.querySelector("#share-message");
const shareLink = document.querySelector("#share-link");
const anotherButton = document.querySelector("#another-surprise");

function currentPageUrl() {
  const pageUrl = new URL(window.location.href);
  pageUrl.search = "";
  pageUrl.hash = "";
  if (["localhost", "127.0.0.1", "::1"].includes(pageUrl.hostname)) {
    return "";
  }
  return pageUrl.href;
}

function updateShareLink() {
  const message = shareMessage.value.trim();
  if (!message) {
    shareLink.href = "#";
    shareLink.setAttribute("aria-disabled", "true");
    shareLink.tabIndex = -1;
    return;
  }

  shareLink.href = createWhatsAppUrl(message);
  shareLink.removeAttribute("aria-disabled");
  shareLink.removeAttribute("tabindex");
}

function showSurprise() {
  const style = form.querySelector('input[name="style"]:checked')?.value;
  const currentSurprise = createSurprise({
    name: nameField.value,
    relationship: relationshipField.value,
    style,
  });

  greetingLine.textContent = currentSurprise.greeting;
  giftTitle.textContent = currentSurprise.gift.title;
  giftDescription.textContent = currentSurprise.gift.description;
  giftSymbol.textContent = currentSurprise.gift.symbol;
  shareMessage.value = createShareMessage({
    name: nameField.value.trim(),
    greeting: currentSurprise.greeting,
    gift: currentSurprise.gift,
    pageUrl: currentPageUrl(),
  });
  result.hidden = false;
  updateShareLink();
  giftTitle.focus();
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  showSurprise();
});

anotherButton.addEventListener("click", showSurprise);
shareMessage.addEventListener("input", updateShareLink);
shareLink.addEventListener("click", (event) => {
  if (shareLink.getAttribute("aria-disabled") === "true") {
    event.preventDefault();
  }
});
