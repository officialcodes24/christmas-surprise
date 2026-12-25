const ILLUSTRATIONS = Object.freeze({
  books: Object.freeze({
    image: "./assets/twemoji/books.svg",
    imageAlt: "A colorful stack of books",
  }),
  cinema: Object.freeze({
    image: "./assets/twemoji/cinema.svg",
    imageAlt: "A film clapperboard",
  }),
  cooking: Object.freeze({
    image: "./assets/twemoji/cooking.svg",
    imageAlt: "A pan with breakfast cooking",
  }),
  games: Object.freeze({
    image: "./assets/twemoji/games.svg",
    imageAlt: "A colorful game die",
  }),
  music: Object.freeze({
    image: "./assets/twemoji/music.svg",
    imageAlt: "A blue musical note",
  }),
  walking: Object.freeze({
    image: "./assets/twemoji/walking.svg",
    imageAlt: "A person out for a walk",
  }),
  coffee: Object.freeze({
    image: "./assets/twemoji/coffee.svg",
    imageAlt: "A steaming cup of coffee",
  }),
  home: Object.freeze({
    image: "./assets/twemoji/home.svg",
    imageAlt: "A cozy house",
  }),
  camera: Object.freeze({
    image: "./assets/twemoji/camera.svg",
    imageAlt: "A camera with flash",
  }),
  cookie: Object.freeze({
    image: "./assets/twemoji/cookie.svg",
    imageAlt: "A chocolate chip cookie",
  }),
  seedling: Object.freeze({
    image: "./assets/twemoji/seedling.svg",
    imageAlt: "A green seedling",
  }),
  mail: Object.freeze({
    image: "./assets/twemoji/mail.svg",
    imageAlt: "An envelope arriving in the mail",
  }),
  heart: Object.freeze({
    image: "./assets/twemoji/heart.svg",
    imageAlt: "A red heart",
  }),
  palette: Object.freeze({
    image: "./assets/twemoji/palette.svg",
    imageAlt: "A painter's palette",
  }),
});

function makeGift(title, description, illustration) {
  const artwork = ILLUSTRATIONS[illustration];
  if (!artwork) {
    throw new TypeError("A local gift illustration is required.");
  }

  return Object.freeze({ title, description, ...artwork });
}

export const RELATIONSHIPS = Object.freeze({
  family: Object.freeze([
    makeGift("The after-dinner story swap", "Trade favorite little moments from the year, with phones tucked away.", "books"),
    makeGift("The all-request movie night", "You choose the film. Everyone else takes snack duty.", "cinema"),
    makeGift("A breakfast worth lingering over", "Make the first meal of the day a slow, together kind of affair.", "cooking"),
    makeGift("A kitchen-table game night", "Pick a favorite game and let the rematch become the tradition.", "games"),
    makeGift("The cookie-decorating session", "Bake a batch, share the icing, and make wonderfully uneven stars.", "cookie"),
  ]),
  friend: Object.freeze([
    makeGift("A no-plans mini adventure", "Pick a place neither of you has visited and see where the afternoon goes.", "walking"),
    makeGift("The playlist handoff", "Swap five songs that say a little something about your year.", "music"),
    makeGift("A proper catch-up", "Make room for a long chat and the stories that never fit in a text.", "coffee"),
    makeGift("The friendly rematch", "Choose a two-player game and settle one very important score.", "games"),
    makeGift("A photo-walk detour", "Take a slow walk and snap one small detail you would normally pass by.", "camera"),
  ]),
  partner: Object.freeze([
    makeGift("A date-night blank cheque", "You pick the mood. The other person makes the plan.", "heart"),
    makeGift("The long way home", "Take a winter walk together with nowhere else you need to be.", "walking"),
    makeGift("One quiet evening, together", "A favorite meal, a shared blanket, and nothing on the schedule.", "home"),
    makeGift("A home-cooked night in", "Make one favorite dish together and let the kitchen be the date.", "cooking"),
    makeGift("A little memory-lane photo swap", "Choose one favorite photo each and trade the story behind it.", "camera"),
  ]),
  colleague: Object.freeze([
    makeGift("A coffee-break reset", "Step away from the to-do list and enjoy a proper pause.", "coffee"),
    makeGift("A just-because thank-you", "Tell them one small thing you appreciated about working together.", "mail"),
    makeGift("The afternoon recharge", "Claim a few screen-free minutes and come back when you're ready.", "walking"),
    makeGift("A desk-side sweet treat", "Bring a little something to share and take a real break together.", "cookie"),
    makeGift("A lunch away from screens", "Take lunch somewhere different and leave the inbox for later.", "cooking"),
  ]),
  neighbor: Object.freeze([
    makeGift("A neighborhood hello", "Take a moment to catch up with the person just around the corner.", "home"),
    makeGift("A little doorstep cheer", "Share a kind note and a warm wish for the season.", "mail"),
    makeGift("The friendly wave, upgraded", "Turn a passing hello into a proper chat when the timing feels right.", "walking"),
    makeGift("A shared garden moment", "Swap a cutting, a seed, or one tip that keeps a plant happy.", "seedling"),
    makeGift("The borrow-and-return book swap", "Trade a favorite read and the reason it stayed with you.", "books"),
  ]),
  other: Object.freeze([
    makeGift("A pocket of calm", "Give yourself a quiet moment with a warm drink and no rush.", "coffee"),
    makeGift("One good thing, on purpose", "Notice a small bright spot and let it have the whole moment.", "seedling"),
    makeGift("A treat-yourself intermission", "Take a well-earned break and do one thing just because you enjoy it.", "cookie"),
    makeGift("A sunrise walk for fresh air", "Step outside for a little daylight and let the day start gently.", "walking"),
    makeGift("A tiny creative reset", "Make something small with color, no plan, and no need to be perfect.", "palette"),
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
