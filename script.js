/* =====================================================
   1. EDIT HERE: your links and details
   ===================================================== */
const PHONE = "917386693267";                       // country code + number (call & WhatsApp)
const PHONE_FMT = "+91 73866 93267";                // shown on the buttons
const LINKS = {
  instagram: "https://instagram.com/getsia.in",     // <-- ADD/CHECK Instagram link
  facebook:  "",                                    // <-- ADD Facebook page link
  website:   "https://siawebservices.vercel.app/",  // main website
  menu:      "#catalogue"                           // "Our menu" opens the catalogue popup (edit CATALOG below)
};

/* =====================================================
   2. EDIT HERE: standees you have delivered
   img: path to a photo (e.g. "images/shop1.jpg"). Leave "" to show a placeholder.
   link: the NFC page / interface made for that business (shows as "Open their page" in the popup)
   ===================================================== */
const WORK = [
  { name: "IAON Gallery",    type: "Premium men's wear",           area: "",          img: "images/iaon-gallery.jpg",   link: "https://siaworks03.github.io/iaongallery/" },
  { name: "The Broast Factory", type: "Fried chicken & broast",    area: "Malakpet",  img: "images/broast-factory.jpg", link: "https://siaworks03.github.io/thebroastfactory/" },
  { name: "Crown & Cub",     type: "Kids wear & accessories",      area: "Hyderabad", img: "images/crown-and-cub.jpg",  link: "https://siaworks03.github.io/crown-cub/" },
  { name: "A.N Footwear",    type: "Footwear",                     area: "Saidabad",  img: "images/an-footwear.jpg",    link: "https://siaworks03.github.io/anfootwear/" },
  { name: "Gulf Bites",      type: "Arabian restaurant",           area: "",          img: "images/gulf-bites.jpg",     link: "https://siaworks03.github.io/gulfbites/" }
  // add more: copy a line above, then change name, type, area, img and link
];

/* About us: edit names and roles here */
const TEAM = [
  ["Affanuddin", "Developer and Marketing Strategist"],
  ["Shoeb Iqbal", "Marketing and Video Editing"],
  ["Asim Izaan", "Design and Web Development"]
];

/* =====================================================
   3. EDIT HERE: standee types, services, steps
   ===================================================== */
/* Catalogue popup ("Our menu"): [label, title, description]. Add or edit freely. */
const CATALOG = [
  ["01. NFC Products", "NFC Smart Cards & Standees", "Custom-branded NFC business cards, tabletop QR/NFC review standees, and smart tap tags linked to your digital profile."],
  ["02. Engineering & UI/UX", "Web & App Design with Architecture", "End-to-end modern websites, mobile applications, and scalable full-stack software architecture tailored to your brand."],
  ["03. Creative Media", "Video Editing & Motion Production", "High-retention reels, commercial brand films, product showcases, and crisp post-production editing."],
  ["04. Growth & Branding", "Social Media Management", "Complete content strategy, profile curation, creative scheduling, and audience engagement across Instagram and Facebook."],
  ["05. NFC Standees", "Customized Business Standees", "Tap-to-open standees for your menu, Instagram, WhatsApp group, Facebook, Google reviews or any link, with your branding."],
  ["06. Digital Presence", "Connect Page for Your Business", "A one-page contact hub with all your links, menu, location and Save Contact, opened with one tap."]
];
/* What the customized standee can open (chips) */
const CHIPS = ["Menu", "Instagram", "WhatsApp group", "Facebook", "Google reviews", "Website", "Location", "Any other link"];
const STEPS = [
  ["Tell us what you need", "Share your business and the link your customers should open."],
  ["We design it", "Your logo and colours on a standee, approved by you first."],
  ["We set it up", "The NFC chip is programmed and tested before it ships."],
  ["Place it, start getting taps", "Put it at your counter. Change the link anytime."]
];

/* =====================================================
   Code below: no need to edit
   ===================================================== */
const $ = s => document.querySelector(s);
const wa = t => `https://wa.me/${PHONE}?text=${encodeURIComponent(t)}`;
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const ic = d => `<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
const ICON = {
  instagram: ic('<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".6"/>'),
  whatsapp: ic('<path d="M21 11.5a8.4 8.4 0 0 1-12.4 7.4L3 21l2.1-5.5A8.4 8.4 0 1 1 21 11.5z"/>'),
  facebook: ic('<path d="M15 3h-2a4 4 0 0 0-4 4v3H6v4h3v7h4v-7h3l1-4h-4V7a1 1 0 0 1 1-1h2z"/>'),
  menu: ic('<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>'),
  website: ic('<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18 14 14 0 0 1 0-18"/>'),
  phone: ic('<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>'),
  work: ic('<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.5 2.9 1-6.1L3 9.5l6.1-.9z"/>')
};

/* Connect buttons */
const BTNS = [
  { k: "work", t: "Our work", s: "NFC standees we have delivered", h: "#work", feat: 1 },
  { k: "instagram", t: "Instagram", s: "@getsia.in", h: LINKS.instagram },
  { k: "whatsapp", t: "WhatsApp", s: PHONE_FMT, h: wa("Hi SIA, I'd like to know more.") },
  { k: "facebook", t: "Facebook", s: "Follow our page", h: LINKS.facebook },
  { k: "menu", t: "Our menu", s: "NFC products & services", h: LINKS.menu },
  { k: "website", t: "Website", s: "Overview & inquiry", h: LINKS.website },
  { k: "phone", t: "Call us", s: PHONE_FMT, h: `tel:+${PHONE}` }
];
$("#links").innerHTML = BTNS.map(b => {
  const ext = /^https?:/.test(b.h);
  return `<a class="link${b.feat ? " feat" : ""}" href="${b.h || "#"}"${b.h === "#catalogue" ? ' data-cat' : ""}${ext ? ' target="_blank" rel="noopener"' : ""}>
    <span class="ico">${ICON[b.k]}</span><div><b>${b.t}</b><span>${b.s}</span></div></a>`;
}).join("");

/* Work grid + popup */
const nfc = ic('<g fill="none"><path d="M9 8a5 5 0 0 1 0 8M13 5a9 9 0 0 1 0 14M17 2a13 13 0 0 1 0 20"/></g>');
const photo = w => w.img ? `style="background-image:url('${esc(w.img)}')"` : "";
const meta = w => esc(w.type) + (w.area ? ", " + esc(w.area) : "");
$("#work-grid").innerHTML = WORK.map((w, i) => `<article class="card" tabindex="0" role="button" data-i="${i}" aria-label="${esc(w.name)}">
  <div class="ph" ${photo(w)}>${w.img ? "" : nfc}</div>
  <div class="tx"><h3>${esc(w.name)}</h3><p>${meta(w)}</p>
  ${w.link ? `<a class="q" href="${esc(w.link)}" target="_blank" rel="noopener">Open their page</a>` : ""}</div></article>`).join("");
const pop = $("#pop");
function openPop(i) {
  const w = WORK[i];
  $("#popBody").innerHTML = `<div class="ph" ${photo(w)}></div><div class="tx"><h3>${esc(w.name)}</h3>
    <p>${meta(w)}. NFC standee by SIA.</p>
    ${w.link ? `<a class="q" href="${esc(w.link)}" target="_blank" rel="noopener">Open their page</a> ` : ""}
    <a class="q" href="${wa("Hi SIA, I saw the standee for " + w.name + ". I want one for my business.")}" target="_blank" rel="noopener">Get one for my business</a></div>`;
  pop.showModal();
}
$("#work-grid").addEventListener("click", e => { if (e.target.closest("a")) return; const c = e.target.closest(".card"); if (c) openPop(c.dataset.i); });
$("#work-grid").addEventListener("keydown", e => { if (e.key === "Enter" && !e.target.closest("a")) { const c = e.target.closest(".card"); if (c) openPop(c.dataset.i); } });
$("#popX").onclick = () => pop.close();
pop.addEventListener("click", e => { if (e.target === pop) pop.close(); });

/* Customized standee chips */
$("#chips").innerHTML = CHIPS.map(c => `<a class="chip" href="${wa("Hi SIA, I want a customized standee that opens my " + c + ".")}" target="_blank" rel="noopener">${c}</a>`).join("");
$("#customCta").href = wa("Hi SIA, I want to get a customized standee for my business.");

/* Catalogue popup */
const cat = $("#cat");
$("#catBody").innerHTML = `<h2>Our menu of products &amp; services</h2><p class="sub">SIA Webservices catalogue</p>` +
  CATALOG.map(i => `<div class="item"><small>${esc(i[0])}</small><h3>${esc(i[1])}</h3><p>${esc(i[2])}</p>
  <a href="${wa("Hi SIA, I want to enquire about " + i[1] + ".")}" target="_blank" rel="noopener">Enquire on WhatsApp</a></div>`).join("");
document.addEventListener("click", e => { if (e.target.closest("[data-cat]")) { e.preventDefault(); cat.showModal(); } });
$("#catX").onclick = () => cat.close();
cat.addEventListener("click", e => { if (e.target === cat) cat.close(); });

/* Steps */
$("#steps").innerHTML = STEPS.map(s => `<li><div><b>${s[0]}</b><span>${s[1]}</span></div></li>`).join("");

/* Contact form -> WhatsApp */
$("#svc").innerHTML = ["Customized NFC standee", "NFC smart card", "Web & app design", "Video editing", "Social media management", "Connect page"].map(o => `<option>${o}</option>`).join("");
$("#form").addEventListener("submit", e => {
  e.preventDefault();
  const f = new FormData(e.target);
  const msg = `Hi SIA, my name is ${f.get("name")}.\nBusiness: ${f.get("biz")}\nI need: ${f.get("svc")}\n${f.get("msg") || ""}`;
  window.open(wa(msg), "_blank", "noopener");
});

/* About us team */
$("#team").innerHTML = TEAM.map(m => `<div class="member"><div class="av">${esc(m[0].split(" ").map(x => x[0]).join(""))}</div><b>${esc(m[0])}</b><span>${esc(m[1])}</span></div>`).join("");

/* Footer */
$("#foot-links").innerHTML = [["Our work", "#work"], ["Customized standee", "#custom"], ["Catalogue", "#catalogue", 1], ["Contact", "#contact"], ["Instagram", LINKS.instagram], ["Facebook", LINKS.facebook], ["Website", LINKS.website]]
  .filter(l => l[1]).map(l => `<a href="${l[1]}"${l[2] ? " data-cat" : ""}>${l[0]}</a>`).join("");
$("#yr").textContent = new Date().getFullYear();

/* Floating buttons */
const waF = $("#waFloat");
waF.href = wa("Hi SIA, I'd like to know more.");
waF.innerHTML = ICON.whatsapp;
$("#shareBtn").onclick = async () => {
  const d = { title: "SIA Webservices", text: "NFC standees, web & app design", url: location.href };
  try { navigator.share ? await navigator.share(d) : (await navigator.clipboard.writeText(d.url), alert("Link copied")); } catch (_) {}
};

/* Save contact (vCard) */
$("#saveBtn").onclick = () => {
  const v = `BEGIN:VCARD\nVERSION:3.0\nFN:SIA Webservices\nORG:SIA Webservices\nTEL;TYPE=CELL:+${PHONE}\nURL:${LINKS.website || location.href}\nNOTE:NFC standees, web and app design\nEND:VCARD`;
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([v], { type: "text/vcard" }));
  a.download = "SIA-Webservices.vcf";
  a.click();
};
