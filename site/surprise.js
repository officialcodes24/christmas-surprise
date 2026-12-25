export const RELATIONSHIPS = Object.freeze({
  family: Object.freeze([
    Object.freeze({
      title: "The after-dinner story swap",
      description: "Trade favorite little moments from the year, with phones tucked away.",
      symbol: "✳",
    }),
    Object.freeze({
      title: "The all-request movie night",
      description: "You choose the film. Everyone else takes snack duty.",
      symbol: "▣",
    }),
    Object.freeze({
      title: "A breakfast worth lingering over",
      description: "Make the first meal of the day a slow, together kind of affair.",
      symbol: "☼",
    }),
  ]),
  friend: Object.freeze([
    Object.freeze({
      title: "A no-plans mini adventure",
      description: "Pick a place neither of you has visited and see where the afternoon goes.",
      symbol: "↗",
    }),
    Object.freeze({
      title: "The playlist handoff",
      description: "Swap five songs that say a little something about your year.",
      symbol: "♫",
    }),
    Object.freeze({
      title: "A proper catch-up",
      description: "Make room for a long chat and the stories that never fit in a text.",
      symbol: "✦",
    }),
  ]),
  partner: Object.freeze([
    Object.freeze({
      title: "A date-night blank cheque",
      description: "You pick the mood. The other person makes the plan.",
      symbol: "♡",
    }),
    Object.freeze({
      title: "The long way home",
      description: "Take a winter walk together with nowhere else you need to be.",
      symbol: "⌁",
    }),
    Object.freeze({
      title: "One quiet evening, together",
      description: "A favorite meal, a shared blanket, and nothing on the schedule.",
      symbol: "☾",
    }),
  ]),
  colleague: Object.freeze([
    Object.freeze({
      title: "A coffee-break reset",
      description: "Step away from the to-do list and enjoy a proper pause.",
      symbol: "☕",
    }),
    Object.freeze({
      title: "A just-because thank-you",
      description: "Tell them one small thing you appreciated about working together.",
      symbol: "✦",
    }),
    Object.freeze({
      title: "The afternoon recharge",
      description: "Claim a few screen-free minutes and come back when you're ready.",
      symbol: "☼",
    }),
  ]),
  neighbor: Object.freeze([
    Object.freeze({
      title: "A neighborhood hello",
      description: "Take a moment to catch up with the person just around the corner.",
      symbol: "⌂",
    }),
    Object.freeze({
      title: "A little doorstep cheer",
      description: "Share a kind note and a warm wish for the season.",
      symbol: "✳",
    }),
    Object.freeze({
      title: "The friendly wave, upgraded",
      description: "Turn a passing hello into a proper chat when the timing feels right.",
      symbol: "↗",
    }),
  ]),
  other: Object.freeze([
    Object.freeze({
      title: "A pocket of calm",
      description: "Give yourself a quiet moment with a warm drink and no rush.",
      symbol: "☾",
    }),
    Object.freeze({
      title: "One good thing, on purpose",
      description: "Notice a small bright spot and let it have the whole moment.",
      symbol: "✦",
    }),
    Object.freeze({
      title: "A treat-yourself intermission",
      description: "Take a well-earned break and do one thing just because you enjoy it.",
      symbol: "✳",
    }),
  ]),
});

export function createSurprise({ name, hostName, relationship, random = Math.random }) {
  if (typeof name !== "string" || !name.trim()) {
    throw new TypeError("Enter a name to make the greeting personal.");
  }

  if (name.trim().length > 60) {
    throw new RangeError("Names must be 60 characters or fewer.");
  }

  if (typeof hostName !== "string" || !hostName.trim()) {
    throw new TypeError("Tell us what you call the host.");
  }

  if (hostName.trim().length > 60) {
    throw new RangeError("What you call the host must be 60 characters or fewer.");
  }

  if (!Object.hasOwn(RELATIONSHIPS, relationship)) {
    throw new TypeError("Choose a relationship from the list.");
  }

  if (typeof random !== "function") {
    throw new TypeError("The random source must be a function.");
  }

  const gifts = RELATIONSHIPS[relationship];
  const value = random();
  if (!Number.isFinite(value) || value < 0 || value >= 1) {
    throw new RangeError("The random value must be at least 0 and less than 1.");
  }

  const gift = gifts[Math.floor(value * gifts.length)];
  const greeting = `Merry Christmas, ${hostName.trim()}!`;

  return Object.freeze({ gift, greeting });
}
