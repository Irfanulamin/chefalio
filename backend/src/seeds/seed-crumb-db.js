/**
 * Builds the Crumb dataset in a fresh database from a curated slice of the
 * old Chefalio database, plus generated activity.
 *
 * Two worlds, kept apart by `isDemo` (public catalogues already hide
 * content whose author is a demo account):
 *
 * PUBLIC: what a real visitor browses. Small and believable: 5 chefs,
 *   12 recipes, 8 cookbooks, 5 shoppers, 6 orders, 20 loves/saves.
 *
 * DEMO: what the three one-tap demo accounts see. Deliberately busy, so the
 * dashboards have something to show: Demo Chef owns every other invented
 * recipe and cookbook, with a year of orders from DEMO_BUYER_COUNT shoppers,
 * thousands of loves/saves, follows, and chef applications for Demo Admin.
 *
 * Only invented people and their invented recipes/cookbooks are copied.
 * Chefs named after real people (and everything they authored), and real
 * people's own accounts, are left behind. The site owner's admin account
 * (OWNER_USERNAMES) is copied unchanged. Profile photos are dropped from
 * everyone else. Chef applications are generated, never copied (the old ones
 * link to identity documents). "Chefalio" in copied text becomes "Crumb". Images stay on
 * Cloudinary and are referenced, not copied.
 *
 * Usage:
 *   node src/seeds/seed-crumb-db.js                   preview, no writes
 *   node src/seeds/seed-crumb-db.js --write           into an empty target
 *   node src/seeds/seed-crumb-db.js --write --reset   drop TARGET_DB first
 *
 * Generated data uses a fixed random seed, so every run produces the same
 * dataset.
 */

const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const fs = require("fs");
const path = require("path");

const SOURCE_DB = "chefalio-db";
const TARGET_DB = "crumb-db";

/** Shared by every seeded account except the owner's. */
const DEMO_PASSWORD = "CrumbDemo123!";
const EMAIL_DOMAIN = "crumb-demo.com";

const OWNER_USERNAMES = ["irfan"];
const DEMO_ACCOUNTS = { user: "demouser", chef: "demochef", admin: "demoadmin" };

const PUBLIC_CHEFS = ["isabellaconti", "marcoalderighi", "samuelokafor", "elenavasquez", "yukitanaka"];
/** Invented chefs whose content moves to Demo Chef; they stay as demo chefs. */
const DEMO_SIDE_CHEFS = [
  "dmitrivolkov", "niaadeyemi", "malikreeves", "kenjiwatanabe", "jonasberg",
  "priyanandakumar", "sofiaherrera", "camillelaurent",
  "fatimaalsayed", "adrianvoss",
];

const PUBLIC_BUYER_COUNT = 5;
const PUBLIC_ORDER_COUNT = 6;
const PUBLIC_INTERACTION_COUNT = 20;

const DEMO_BUYER_COUNT = 150;
const DEMO_ORDER_COUNT = 1400;

// ── Helpers ──────────────────────────────────────────────────────────────

function loadEnvUri() {
  if (process.env.MONGODB_URI) return process.env.MONGODB_URI;
  const envPath = path.join(__dirname, "..", "..", ".env");
  const content = fs.readFileSync(envPath, "utf8");
  const match = content.match(/MONGODB_URI=(.*)/);
  if (!match) throw new Error("MONGODB_URI not found in .env");
  return match[1].trim();
}

/** mulberry32: small seeded PRNG so reruns produce identical data. */
function makeRandom(seed) {
  let a = seed;
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const rand = makeRandom(20261210);
const pick = (arr) => arr[Math.floor(rand() * arr.length)];
const sample = (arr, n) => {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy.slice(0, n);
};
const oid = () => new mongoose.Types.ObjectId();
const DAY = 86_400_000;
const NOW = Date.now();
/** A date within the last `days`, skewed toward recent so charts grow. */
const recentDate = (days, skew = 1.6) => new Date(NOW - Math.pow(rand(), skew) * days * DAY);

function rebrand(value) {
  if (typeof value === "string") {
    return value.replace(/ChefAlio|Chefalio/g, "Crumb").replace(/chefalio-demo\.com/g, EMAIL_DOMAIN);
  }
  if (Array.isArray(value)) return value.map(rebrand);
  if (value && typeof value === "object" && !(value instanceof mongoose.Types.ObjectId) && !(value instanceof Date)) {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, rebrand(v)]));
  }
  return value;
}

const FIRST = ["Ava", "Noah", "Zara", "Leo", "Maya", "Ethan", "Ines", "Omar", "Chloe", "Ravi", "Nora", "Kai", "Lena", "Theo", "Amara", "Felix", "Hana", "Luca", "Sana", "Jude", "Elif", "Mateo", "Ivy", "Arjun", "Rosa", "Finn", "Lila", "Yusuf", "Mila", "Hugo"];
const LAST = ["Bennett", "Okoye", "Lindqvist", "Moreau", "Castillo", "Haddad", "Sato", "Kowalski", "Brennan", "Iyer", "Fischer", "Novak", "Duarte", "Rahman", "Whitaker", "Costa", "Varga", "Ahmed", "Larsen", "Quinn"];
const CITIES = [
  ["Austin", "TX", "US"], ["Toronto", "ON", "CA"], ["London", "", "GB"], ["Dhaka", "", "BD"],
  ["Berlin", "", "DE"], ["Melbourne", "VIC", "AU"], ["Lisbon", "", "PT"], ["Seattle", "WA", "US"],
];
const billing = (name) => {
  const [city, state, country] = pick(CITIES);
  return { name, address: `${10 + Math.floor(rand() * 890)} Market Street`, city, state, postalCode: String(10000 + Math.floor(rand() * 89999)), country };
};

// ── Build ────────────────────────────────────────────────────────────────

async function main() {
  const write = process.argv.includes("--write");
  const reset = process.argv.includes("--reset");
  const conn = await mongoose.createConnection(loadEnvUri()).asPromise();
  const src = conn.useDb(SOURCE_DB).db;
  const dst = conn.useDb(TARGET_DB).db;

  const byUsername = async (names) => {
    const docs = await src.collection("users").find({ username: { $in: names } }).toArray();
    const missing = names.filter((n) => !docs.some((d) => d.username === n));
    if (missing.length) throw new Error(`Not found in ${SOURCE_DB}: ${missing.join(", ")}`);
    return names.map((n) => docs.find((d) => d.username === n));
  };

  const [owner] = await byUsername(OWNER_USERNAMES);
  const [demoUser, demoChef, demoAdmin] = await byUsername(Object.values(DEMO_ACCOUNTS));
  const publicChefs = await byUsername(PUBLIC_CHEFS);
  const sideChefs = await byUsername(DEMO_SIDE_CHEFS);

  const publicChefIds = publicChefs.map((c) => c._id);
  const publicRecipes = await src.collection("recipes").find({ authorId: { $in: publicChefIds } }).toArray();
  const publicCookbooks = await src.collection("cookbooks").find({ authorId: { $in: publicChefIds } }).toArray();

  // Demo Chef takes its own recipes and cookbooks plus the side chefs'.
  const donorIds = [demoChef._id, ...sideChefs.map((c) => c._id)];
  const demoRecipes = await src.collection("recipes").find({ authorId: { $in: donorIds } }).toArray();
  const demoCookbooks = await src.collection("cookbooks").find({ authorId: { $in: donorIds } }).toArray();

  const profiles = await src.collection("chefprofiles")
    .find({ chefId: { $in: [...publicChefIds, demoChef._id, ...sideChefs.map((c) => c._id)] } }).toArray();

  // ── Users ──
  const passwordHash = await bcrypt.hash(DEMO_PASSWORD, 10);
  const seeded = (u, extra = {}) => {
    const copy = rebrand(u);
    delete copy.profile_url;
    return { ...copy, email: `${u.username}@${EMAIL_DOMAIN}`, password: passwordHash, isEmailVerified: true, isActive: true, ...extra };
  };
  const users = [
    owner,
    seeded(demoUser, { email: `user@${EMAIL_DOMAIN}`, isDemo: true }),
    seeded(demoChef, { email: `chef@${EMAIL_DOMAIN}`, isDemo: true }),
    seeded(demoAdmin, { email: `admin@${EMAIL_DOMAIN}`, isDemo: true }),
    ...publicChefs.map((c) => seeded(c, { isDemo: false })),
    ...sideChefs.map((c) => seeded(c, { isDemo: true })),
  ];
  const usedNames = new Set();
  const person = (isDemo, days) => {
    let fullName;
    do fullName = `${pick(FIRST)} ${pick(LAST)}`; while (usedNames.has(fullName));
    usedNames.add(fullName);
    const username = fullName.toLowerCase().replace(/\s+/g, "");
    const createdAt = recentDate(days, 1.2);
    return {
      _id: oid(), fullName, username, email: `${username}@${EMAIL_DOMAIN}`, password: passwordHash, role: "user",
      isActive: true, isEmailVerified: true, isDemo, createdAt, updatedAt: createdAt,
    };
  };
  const publicBuyers = Array.from({ length: PUBLIC_BUYER_COUNT }, () => person(false, 120));
  const demoBuyers = Array.from({ length: DEMO_BUYER_COUNT }, () => person(true, 365));
  users.push(...publicBuyers, ...demoBuyers);

  // ── Content ──
  const recipes = [
    ...publicRecipes.map(rebrand),
    ...demoRecipes.map((r) => ({ ...rebrand(r), authorId: demoChef._id })),
  ];
  const cookbooks = [
    ...publicCookbooks.map(rebrand),
    ...demoCookbooks.map((c) => ({ ...rebrand(c), authorId: demoChef._id })),
  ];
  const chefProfiles = profiles.map(rebrand);

  // ── Orders ──
  const order = (buyer, cb, createdAt, status) => ({
    _id: oid(), cookbookId: cb._id, buyerId: buyer._id, cookbookTitle: cb.title, chefId: cb.authorId,
    cookbookImage: cb.cookbook_image, price: Math.round(cb.price * (1 - (cb.discount || 0) / 100) * 100) / 100,
    stripeSessionId: `cs_seed_${new mongoose.Types.ObjectId().toHexString()}`, paymentStatus: status,
    billingAddress: billing(buyer.fullName), receiptEmail: buyer.email, createdAt, updatedAt: createdAt, __v: 0,
  });
  const publicStatus = ["delivered", "delivered", "delivered", "shipped", "paid", "delivered"];
  const purchases = [];
  for (let i = 0; i < PUBLIC_ORDER_COUNT; i++) {
    purchases.push(order(publicBuyers[i % publicBuyers.length], publicCookbooks[i % publicCookbooks.length], recentDate(75), publicStatus[i]));
  }
  const demoCookbookDocs = cookbooks.filter((c) => String(c.authorId) === String(demoChef._id));
  const demoStatus = () => {
    const x = rand();
    return x < 0.62 ? "delivered" : x < 0.8 ? "shipped" : x < 0.93 ? "paid" : x < 0.97 ? "pending" : "failed";
  };
  for (let i = 0; i < DEMO_ORDER_COUNT; i++) {
    purchases.push(order(pick(demoBuyers), pick(demoCookbookDocs), recentDate(365), demoStatus()));
  }
  // The demo user's own order history.
  for (const cb of sample(demoCookbookDocs, 4)) purchases.push(order(users[1], cb, recentDate(60), pick(["delivered", "shipped", "paid"])));

  // ── Loves and saves ──
  const interactions = [];
  const interact = (userId, recipeId, when) => {
    const isLoved = rand() < 0.75;
    const isSaved = !isLoved || rand() < 0.45;
    interactions.push({
      _id: oid(), recipeId, userId, isLoved, isSaved,
      ...(isLoved && { lovedAt: when }), ...(isSaved && { savedAt: when }), updatedAt: when,
    });
  };
  const publicFans = publicBuyers;
  const publicPairs = new Set();
  while (interactions.length < PUBLIC_INTERACTION_COUNT) {
    const u = pick(publicFans);
    const r = pick(publicRecipes);
    if (String(r.authorId) === String(u._id) || publicPairs.has(`${u._id}${r._id}`)) continue;
    publicPairs.add(`${u._id}${r._id}`);
    interact(u._id, r._id, recentDate(80));
  }
  const demoRecipeDocs = recipes.filter((r) => String(r.authorId) === String(demoChef._id));
  for (const b of [...demoBuyers, users[1]]) {
    for (const r of sample(demoRecipeDocs, 8 + Math.floor(rand() * 22))) interact(b._id, r._id, recentDate(365));
  }
  const tally = {};
  for (const i of interactions) {
    const t = (tally[String(i.recipeId)] ??= { loved: 0, saved: 0 });
    if (i.isLoved) t.loved++;
    if (i.isSaved) t.saved++;
  }
  for (const r of recipes) {
    const t = tally[String(r._id)] ?? { loved: 0, saved: 0 };
    r.lovedCount = t.loved;
    r.savedCount = t.saved;
  }

  // ── Follows ──
  const follows = [];
  const follow = (followerId, chefId, when) => follows.push({ _id: oid(), followerId, chefId, createdAt: when, updatedAt: when, __v: 0 });
  publicBuyers.forEach((b) => sample(publicChefs, 1 + Math.floor(rand() * 2)).forEach((c) => follow(b._id, c._id, recentDate(80))));
  for (const b of [...demoBuyers, users[1]]) {
    follow(b._id, demoChef._id, recentDate(365));
    for (const c of sample(sideChefs, Math.floor(rand() * 3))) follow(b._id, c._id, recentDate(365));
  }

  // ── Chef applications, for Demo Admin's review queue ──
  // Generated from scratch: the "document" is a dish photo already on
  // Cloudinary, so nothing here points at a real person's ID.
  const photos = recipes.flatMap((r) => r.images || []);
  const applications = sample(demoBuyers, 8).map((b, i) => {
    const status = ["pending", "pending", "pending", "pending", "approved", "approved", "rejected", "rejected"][i];
    const specialty = pick(["Pastry", "Street food", "Plant-based", "Seafood", "Home baking", "Regional Indian", "Fermentation"]);
    const createdAt = recentDate(30);
    return {
      _id: oid(), userId: b._id, status, fullName: b.fullName, specialty,
      bio: `Home cook turned supper-club host. ${specialty} is where I spend most weekends.`,
      yearsOfExperience: 2 + Math.floor(rand() * 12), kycType: pick(["passport", "nid", "driving_license"]),
      kycDocumentUrl: pick(photos), referenceUrl: `https://example.com/${b.username}`, achievements: [],
      createdAt, updatedAt: createdAt, __v: 0,
      ...(status === "rejected" && { rejectionNote: "Please add a portfolio link with recent work.", reviewedAt: createdAt, reviewedBy: demoAdmin._id }),
      ...(status === "approved" && { reviewedAt: createdAt, reviewedBy: demoAdmin._id }),
    };
  });

  // ── Report ──
  const isPublic = (id) => [...publicChefIds, ...publicBuyers.map((b) => b._id)].some((x) => String(x) === String(id));
  const publicOrders = purchases.filter((p) => isPublic(p.chefId));
  console.log(`${SOURCE_DB} → ${TARGET_DB}`);
  console.log("PUBLIC: chefs", publicChefs.length, "| buyers", publicBuyers.length,
    "| recipes", publicRecipes.length, "| cookbooks", publicCookbooks.length,
    "| orders", publicOrders.length, "| loves/saves", PUBLIC_INTERACTION_COUNT);
  console.log("DEMO:   chefs", sideChefs.length + 1, "| buyers", demoBuyers.length,
    "| Demo Chef recipes", demoRecipeDocs.length, "| Demo Chef cookbooks", demoCookbookDocs.length,
    "| orders", purchases.length - publicOrders.length, "| loves/saves", interactions.length - PUBLIC_INTERACTION_COUNT,
    "| applications", applications.length);
  const demoRevenue = purchases.filter((p) => String(p.chefId) === String(demoChef._id) && ["paid", "shipped", "delivered"].includes(p.paymentStatus)).reduce((s, p) => s + p.price, 0);
  console.log(`Demo Chef earned revenue (before 80/20 split): $${demoRevenue.toFixed(2)}`);
  console.log("Totals: users", users.length, "| recipes", recipes.length, "| cookbooks", cookbooks.length, "| follows", follows.length);

  if (!write) {
    console.log("\nPreview only. Re-run with --write (and --reset to replace an existing target).");
    await conn.close();
    return;
  }

  if (reset) {
    if (TARGET_DB !== "crumb-db") throw new Error("--reset only drops crumb-db");
    await dst.dropDatabase();
    console.log(`Dropped ${TARGET_DB}.`);
  } else if ((await dst.collection("users").countDocuments()) > 0) {
    throw new Error(`${TARGET_DB} already has users; pass --reset to replace it.`);
  }

  const insert = async (name, docs) => {
    if (docs.length) await dst.collection(name).insertMany(docs);
    console.log(`  ${name}: ${docs.length}`);
  };
  console.log("\nWriting:");
  await insert("users", users);
  await insert("recipes", recipes);
  await insert("cookbooks", cookbooks);
  await insert("cookbookpurchases", purchases);
  await insert("recipeinteractions", interactions);
  await insert("follows", follows);
  await insert("chefprofiles", chefProfiles);
  await insert("chefapplications", applications);

  console.log(`\nDone. Demo logins: user@ / chef@ / admin@${EMAIL_DOMAIN}, password ${DEMO_PASSWORD}`);
  await conn.close();
}

main().catch((e) => {
  console.error(e.message);
  process.exit(1);
});
