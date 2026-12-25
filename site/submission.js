export const FORMSUBMIT_AJAX_ENDPOINT = "https://formsubmit.co/ajax/suazgaazy@gmail.com";

const CONSENT_RECORD = "Visitor agreed to FormSubmit processing; submissions may be retained for up to 30 days.";

export function createSubmission({ name, relationship, hostName, gift, consent }) {
  if (consent !== true) {
    throw new TypeError("Consent is required before sending your answers.");
  }
  if (![name, relationship, hostName].every((value) => typeof value === "string" && value.trim())) {
    throw new TypeError("Complete your name, relationship, and host name before sending.");
  }
  if (!gift || typeof gift.title !== "string" || typeof gift.description !== "string") {
    throw new TypeError("A surprise is required before sending your answers.");
  }

  return Object.freeze({
    _subject: "A Christmas surprise response",
    Name: name.trim(),
    Relationship: relationship.trim(),
    "What they call the host": hostName.trim(),
    "Surprise gift": gift.title,
    "Surprise idea": gift.description,
    Consent: CONSENT_RECORD,
  });
}

export async function sendSubmission(submission, fetchImpl = globalThis.fetch) {
  if (!submission || submission.Consent !== CONSENT_RECORD) {
    throw new TypeError("A consented response is required before sending.");
  }
  if (typeof fetchImpl !== "function") {
    throw new TypeError("This browser cannot send the response. Try a current browser.");
  }

  const response = await fetchImpl(FORMSUBMIT_AJAX_ENDPOINT, {
    method: "POST",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
    },
    body: JSON.stringify(submission),
  });

  let result;
  try {
    result = await response.json();
  } catch {
    throw new Error("FormSubmit returned an unreadable response.");
  }

  const accepted = result?.success === true
    || result?.success === "true"
    || result?.status === "success";

  if (!response.ok || !accepted) {
    const message = typeof result?.message === "string" && result.message
      ? result.message
      : "FormSubmit could not confirm the response.";
    throw new Error(message);
  }

  return result;
}
