import { CO, CTA, REMOTE_JOURNEY, REMOTE_SUPPORT, REMOTE_FAQ, CONSTRUCTION, MARKETING_POSTS, SISTER_COMPANIES, JOBS, UK_PRICE_LIST, DISCOUNT_TIERS, RESERVATION_BANKS, RESERVATION_ACCOUNT_NAME, PRICE_CALC_PROMO } from "../data.mjs";
import { page, facts, alt, plate, img, btn, link, esc, jsonScript, ICON } from "../ui.mjs";
import { pageHero, ctaBand, inquiryForm, jobApplyForm } from "./parts.mjs";

const out = {};

const outlineIcon = (...paths) => `<svg class="uicon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths.map((path) => `<path pathLength="1" d="${path}"/>`).join("")}</svg>`;
const REMOTE_ICONS = [
  outlineIcon("M4 5h16v14H4Z", "M8 9h8M8 13h5"),
  outlineIcon("M3 6h18v12H3Z", "m8 10 3 2-3 2v-4ZM7 21h10"),
  outlineIcon("M12 3v18M7 7h7.5a2.5 2.5 0 0 1 0 5H9.5a2.5 2.5 0 0 0 0 5H17"),
  outlineIcon("M4 4h16v16H4Z", "m8 12 2.5 2.5L16 9"),
  outlineIcon("M3 11 12 4l9 7M5 10v10h14V10M9 20v-6h6v6"),
];
const SUPPORT_ICONS = [
  outlineIcon("M4 18V8M10 18V4M16 18v-6M22 18H2", "m4 8 6-4 6 8 6-5"),
  outlineIcon("M12 3 4 7v5c0 5 3.4 8 8 9 4.6-1 8-4 8-9V7l-8-4Z", "m8.5 12 2.2 2.2 4.8-5"),
  outlineIcon("M4 21V5h16v16M8 9h2M14 9h2M8 13h2M14 13h2M9 21v-4h6v4"),
];
const INFO_ICONS = [
  outlineIcon("M12 2v4M12 18v4M4.9 4.9l2.8 2.8M16.3 16.3l2.8 2.8M2 12h4M18 12h4M4.9 19.1l2.8-2.8M16.3 7.7l2.8-2.8"),
  outlineIcon("M5 4h14v16H5Z", "M8 8h8M8 12h8M8 16h5"),
  outlineIcon("M4 12h16M12 4v16", "M6 6h12v12H6Z"),
  outlineIcon("M12 2 14.6 8.6 22 9.3 16.5 14 18.2 21 12 17.3 5.8 21 7.5 14 2 9.3 9.4 8.6Z"),
];
const iconGrid = (items, icons = REMOTE_ICONS, className = "") => `<ol class="process-icon-grid ${className} rv">
  ${items.map((item, i) => `<li class="process-icon-card" style="--process-i:${i}">
    <span class="process-icon-card__icon">${icons[i % icons.length]}</span>
    <span class="process-icon-card__number">${String(i + 1).padStart(2, "0")}</span>
    <h3>${esc(item.t)}</h3>
    <p>${esc(item.d)}</p>
  </li>`).join("")}
</ol>`;

/* Construction photo marquee — a continuous, seamless-loop scrolling strip
   of real dated progress photos (not a timed-interval carousel), reusing
   the exact .delivery-marquee markup/CSS pattern from home.mjs's old
   delivered-proof section (rules live in assets/css/home-feedback.css and
   are kept there for this reuse). Each project supplies its own photos via
   PROJECTS_LIVE (progress_updates in Postgres) — see data.mjs CONSTRUCTION. */
const constructionProgressFrames = (photos, hidden = false) => `<div class="delivery-marquee__group"${hidden ? ' aria-hidden="true"' : ""}>${photos.map((p) => `<figure>${!hidden && p.milestoneLabel ? `<span class="delivery-marquee__tag">${esc(p.milestoneLabel)}</span>` : ""}<img src="${esc(p.url)}" alt="${hidden ? "" : esc(p.caption || "")}" loading="lazy" decoding="async"></figure>`).join("")}</div>`;
const constructionProgress = (c) => {
  if (!(c.progressPhotos && c.progressPhotos.length)) return "";
  return `
  <div class="construction-progress-wrap">
    <div class="construction-marquee">
      <p class="mark mark--accent">${esc(c.name)} · Current Construction Progress</p>
      <div class="delivery-marquee" data-marquee>
        <div class="delivery-marquee__track">
          ${constructionProgressFrames(c.progressPhotos)}
          ${constructionProgressFrames(c.progressPhotos, true)}
        </div>
      </div>
    </div>
  </div>`;
};

/* ===================== BUYING FROM ABROAD (audit §12, §28) =====================
   A standalone landing page rather than diaspora references scattered across
   the site. All copy carried over verbatim from the Diaspora page. */
const REMOTE_FAQ_JSONLD = `<script type="application/ld+json">${JSON.stringify({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": REMOTE_FAQ.map((f) => ({
    "@type": "Question",
    "name": f.q,
    "acceptedAnswer": { "@type": "Answer", "text": f.a },
  })),
})}</script>`;

out["buying-from-abroad.html"] = page({
  current: "buying-from-abroad.html",
  path: "buying-from-abroad.html",
  image: "kaza-members-01",
  title: "Buying Property in Ethiopia from Abroad | Hill Bottom",
  desc: "Buy a Hill Bottom residence in Addis Ababa from anywhere. Virtual tours, written confirmations, and milestone-linked payments for diaspora and international buyers.",
  bodyClass: "buying-abroad-page",
  head: REMOTE_FAQ_JSONLD,
  body: `
${pageHero(0, {
  title: "Buying from Abroad",
  sub: "You don't need to be in Addis to secure your piece of it. Floor plan review, virtual tours, and WhatsApp communication throughout. Many of our buyers purchase from the US, UK, and Europe without an in-person visit prior to handover.",
  imgName: "kaza-members-01", alt: "Members lounge, Urban Kaza",
  stations: [],
})}

<section class="ch ch--paper pad">
  <div class="wrap">
    <div class="head head--split rv" style="margin-bottom:clamp(44px,5vw,76px)">
      <h2 class="d2">Your Remote Buying Journey</h2>
      <div class="head__side">
        <p>From first browse to key collection, a transparent, guided roadmap designed specifically for international buyers.</p>
        <div class="btn-row" style="margin-top:26px">
          ${btn(CTA.diaspora, "contact.html", { kind: "btn--gold" })}
          <a class="btn btn--ghost" href="${CO.waHref}" target="_blank" rel="noreferrer">${ICON.wa}WhatsApp Sales Team</a>
        </div>
      </div>
    </div>
    ${iconGrid(REMOTE_JOURNEY)}
  </div>
</section>

<section class="ch ch--abyss pad">
  <div class="wrap">
    <h2 class="d2 rv" style="max-width:20ch;margin-bottom:clamp(44px,5vw,72px)">In another country. <em>Still in control.</em></h2>
    <div class="grid grid--3">
      ${REMOTE_SUPPORT.map((s, i) => `
      <div class="rv" style="display:grid;gap:16px;align-content:start;border-top:1px solid var(--line);padding-top:26px">
        <span class="support-icon">${SUPPORT_ICONS[i]}</span>
        <h3 class="d4">${esc(s.t)}</h3>
        <p class="story__d">${esc(s.d)}</p>
      </div>`).join("")}
    </div>
  </div>
</section>

<section class="ch ch--paper-2 pad">
  <div class="wrap">
    <div class="head head--split rv" style="margin-bottom:clamp(38px,4.5vw,60px)">
      <h2 class="d2">Diaspora Buyer FAQ</h2>
      <div class="head__side"><p>The most common questions from buyers in the US, UK, and Europe, answered honestly.</p></div>
    </div>
    <div class="faq rv">
      ${REMOTE_FAQ.map((f, i) => `
      <details class="faq__item"${i === 0 ? " open" : ""}>
        <summary><span>${esc(f.q)}</span><i class="faq__toggle" aria-hidden="true"></i></summary>
        <div class="faq__a"><p>${esc(f.a)}</p></div>
      </details>`).join("")}
    </div>
  </div>
</section>

<section class="ch ch--abyss pad" id="enquire">
  <div class="wrap">
    <div class="head head--split rv" style="margin-bottom:clamp(44px,5vw,72px)">
      <h2 class="d2">Start Your Journey</h2>
      <div class="head__side">
        <p>Fill out the form below to receive our investor prospectus and schedule a consultation.</p>
      </div>
    </div>
    ${inquiryForm(0, "abroad")}
  </div>
</section>
`,
});

/* ========================= CONSTRUCTION UPDATES (audit §14) =========================
   Stage and milestone are the real published states. Dated progress photography
   and a verified completion percentage do not exist yet, so neither is shown —
   the page says how updates are issued instead of inventing them. */
out["construction.html"] = page({
  current: "construction.html",
  path: "construction.html",
  image: "construction-hero-1400",
  title: "Construction Updates | Hill Bottom Properties, Addis Ababa",
  desc: "Current construction stage and next milestone for every Hill Bottom development. Dated photo and video updates are issued to buyers at every milestone.",
  bodyClass: "construction-page",
  body: `
${pageHero(0, {
  title: "Construction Updates",
  sub: "Receive dated photo and video updates at every construction milestone. You can request additional walkthroughs via video call at any stage.",
  imgName: "construction-hero", alt: "Hill Bottom residential development",
  stations: [],
})}

<section class="ch ch--paper pad">
  <div class="wrap">
    ${CONSTRUCTION.map((c, i) => `
    <article class="proj construction-card construction-card--panel ${i === 1 ? "construction-card--alt" : ""} ${i % 2 ? "proj--flip" : ""} rv" id="${esc(c.key)}"${i ? ' style="margin-top:clamp(70px,9vw,140px)"' : ""}>
      <div class="proj__media zoom">
        <a href="${c.href}" aria-label="${esc(c.name)}">${plate(c.img, `${c.name}, ${c.stage}`, { ar: "ar", sizes: "(min-width:1020px) 56vw, 100vw", par: true })}</a>
      </div>
      <div class="proj__body">
        <span class="construction-card__status">${esc(c.status)}</span>
        <p class="mark mark--accent">${esc(c.where)}</p>
        <h3 class="proj__name"><a href="${c.href}">${esc(c.name)}</a></h3>
        <div class="construction-card__infographic">
          <div><span>${INFO_ICONS[0]}</span><small>Current stage</small><strong>${esc(c.stage)}</strong></div>
          <div><span>${INFO_ICONS[1]}</span><small>Delivery Date</small><strong>${esc(c.milestone)}</strong></div>
          <div><span>${INFO_ICONS[2]}</span><small>Project status</small><strong>${esc(c.status)}</strong></div>
          ${c.amenities ? `<div><span>${INFO_ICONS[3]}</span><small>Amenities</small><strong>${esc(c.amenities.join(", "))}</strong></div>` : ""}
        </div>
        ${c.pct != null ? `
        <div class="construction-card__progress">
          <span class="live-badge"><i></i> Live progress</span>
          ${alt(c.pct, `${c.pct}% complete`, c.milestone)}
        </div>` : ""}
        <p class="story__d" style="max-width:44ch">See how things are shaping up. We post fresh photo and video updates right here at every major construction milestone.</p>
      </div>
      ${constructionProgress(c)}
      <div class="construction-card__cta">${btn("Request Site Visit", "contact.html", { kind: "btn--gold" })}</div>
    </article>`).join("")}
  </div>
</section>

${ctaBand(0, {
  title: "Buying from abroad?",
  body: "Follow construction from anywhere. Request dated progress packs and live video walkthroughs in your timezone.",
  primary: CTA.diaspora, primaryHref: "buying-from-abroad.html",
  secondary: "WhatsApp Us", secondaryHref: CO.waHref,
})}
`,
});

/* ===================== MARKETING FEED =====================
   A "floating campaign wall": masonry cards with a per-card scroll
   parallax drift and a large featured first post, not a flat grid.
   Fully database-driven (marketing_posts via admin) — no static fallback
   copy, since this is meant to read as current, not evergreen. Reuses
   the promo page's video-autoplay technique for YouTube/direct-video
   posts; text/image-only posts get a quieter editorial card treatment. */
const youtubeIdFrom = (url) => {
  const m = String(url || "").match(/(?:youtu\.be\/|[?&]v=|embed\/)([\w-]{6,})/);
  return m ? m[1] : null;
};
const isDirectVideo = (url) => /\.(mp4|webm|ogg)(\?|$)/i.test(String(url || ""));

const feedMedia = (post, { eager = false } = {}) => {
  const yt = youtubeIdFrom(post.mediaUrl);
  if (yt) {
    return `<div class="feed__media feed__media--video">
      <iframe src="https://www.youtube.com/embed/${yt}?autoplay=1&mute=1&loop=1&playlist=${yt}&controls=0&modestbranding=1&playsinline=1&rel=0" title="${esc(post.title)}" allow="autoplay; encrypted-media" loading="lazy"></iframe>
    </div>`;
  }
  if (isDirectVideo(post.mediaUrl)) {
    return `<div class="feed__media feed__media--video">
      <video autoplay muted loop playsinline preload="metadata"><source src="${esc(post.mediaUrl)}"></video>
    </div>`;
  }
  if (post.mediaUrl) {
    return `<div class="feed__media"><img src="${esc(post.mediaUrl)}" alt="${esc(post.title)}" loading="${eager ? "eager" : "lazy"}"${eager ? ' fetchpriority="high"' : ""}></div>`;
  }
  return "";
};

const feedCard = (post, i) => `
<div class="feed-stack__item" style="z-index:${i + 1}" data-feed-item>
  <div class="feed-stack__pin">
    <article class="feed-stack__card" data-feed-index="${i}" tabindex="0" role="button" aria-label="Open ${esc(post.title)}">
      ${feedMedia(post, { eager: i === 0 })}
      <div class="feed__body">
        ${post.campaignTag ? `<span class="feed__tag">${esc(post.campaignTag)}</span>` : ""}
        <h3>${esc(post.title)}</h3>
        ${post.body ? `<p>${esc(post.body)}</p>` : ""}
        <time datetime="${esc(post.publishedAt)}">${new Date(post.publishedAt).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" })}</time>
      </div>
    </article>
  </div>
</div>`;

const feedLightboxMedia = (post) => {
  const yt = youtubeIdFrom(post.mediaUrl);
  if (yt) return `<iframe src="https://www.youtube.com/embed/${yt}" title="" allow="accelerometer; autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`;
  if (isDirectVideo(post.mediaUrl)) return `<video controls preload="metadata"><source src="${esc(post.mediaUrl)}"></video>`;
  if (post.mediaUrl) return `<img src="${esc(post.mediaUrl)}" alt="">`;
  return "";
};

out["marketing.html"] = page({
  current: "marketing.html",
  path: "marketing.html",
  image: "urban-kaza-ext-v2",
  title: "Campaign Feed | Hill Bottom Properties",
  desc: "Live campaign updates, launches and announcements from Hill Bottom Properties, delivery milestones, offers and news as they happen.",
  bodyClass: "marketing-page",
  head: `<style>
    .feed-hero{padding-bottom:0}
    .feed-hero__kicker{display:block;margin-bottom:10px;font-family:var(--sans);font-size:.6875rem;font-weight:600;letter-spacing:.22em;text-transform:uppercase;color:var(--gold-lit)}
    /* ---- scroll-pinned stacking deck (Apple-style) ----
       Each .feed-stack__item is a tall track (220vh desktop / 150vh mobile).
       Its .feed-stack__pin child is position:sticky;top:0;height:100vh, so it
       rides pinned at the top of the viewport for the whole track. Because
       later items sit later in the DOM with a higher z-index, the next card's
       pin visually slides up and covers the current one purely from sticky +
       document flow — no JS needed for the covering mechanic itself. JS only
       tracks scroll progress through each track to scale/dim the card as the
       next one comes in (see the page script below), and still needs to flag
       which card is topmost for the lightbox's pointer-events. */
    .feed-stack{position:relative;margin-top:clamp(20px,3vw,36px)}
    .feed-stack__item{position:relative;height:220vh}
    .feed-stack__item:last-child{height:140vh}
    .feed-stack__pin{position:sticky;top:0;height:100vh;display:flex;align-items:center;justify-content:center;padding:clamp(16px,4vw,40px) var(--gut)}
    .feed-stack__card{
      position:relative;display:flex;flex-direction:column;width:min(1040px,100%);max-height:min(640px,82vh);
      border:1px solid var(--line);border-radius:6px;overflow:hidden;background:var(--raise);
      box-shadow:var(--lift-3);cursor:pointer;text-align:left;
      transform-origin:50% 100%;transition:transform .25s var(--ease-soft),filter .25s var(--ease-soft);
    }
    @media(min-width:860px){.feed-stack__card{flex-direction:row}.feed-stack__card .feed__media{flex:1.15 1 0;aspect-ratio:auto;min-height:0}.feed-stack__card .feed__body{flex:1 1 0;display:flex;flex-direction:column;justify-content:center;overflow-y:auto}}
    @media(max-width:859px){.feed-stack__card{flex-direction:column}.feed-stack__card .feed__media{flex:1 1 auto;aspect-ratio:auto;min-height:0}.feed-stack__card .feed__body{overflow-y:auto}}
    .feed__media{position:relative;width:100%;aspect-ratio:4/3;background:var(--raise);overflow:hidden}
    .feed__media img{width:100%;height:100%;object-fit:cover;display:block}
    .feed__media--video iframe,.feed__media--video video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;border:0}
    .feed__body{padding:clamp(18px,2.4vw,26px)}
    .feed__tag{display:inline-block;margin-bottom:10px;padding:4px 12px;border:1px solid color-mix(in srgb,var(--accent) 50%,transparent);border-radius:999px;font-family:var(--sans);font-size:.62rem;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:var(--accent)}
    .feed__body h3{margin:0;font-family:var(--display);font-weight:300;font-size:clamp(1.2rem,2.2vw,1.7rem);line-height:1.25;color:var(--fg)}
    .feed__body p{margin:.6em 0 0;font-family:var(--sans);font-size:.92rem;line-height:1.65;color:var(--fg-2)}
    .feed__body time{display:block;margin-top:14px;font-family:var(--sans);font-size:.68rem;letter-spacing:.1em;text-transform:uppercase;color:color-mix(in srgb,var(--fg-2) 70%,transparent)}
    .feed-empty{margin-top:40px;padding:clamp(40px,6vw,70px);text-align:center;border:1px dashed var(--line);border-radius:3px;color:var(--fg-2)}
    .feed-lb{position:fixed;inset:0;z-index:200;display:none;align-items:center;justify-content:center;padding:clamp(16px,4vw,48px);background:rgba(6,11,20,.92);backdrop-filter:blur(8px)}
    .feed-lb.is-open{display:flex}
    .feed-lb__panel{position:relative;width:100%;max-width:860px;max-height:92vh;overflow-y:auto;background:var(--abyss);border:1px solid rgba(232,219,184,.18);border-radius:4px}
    .feed-lb__media{width:100%;aspect-ratio:16/9;background:var(--raise);position:relative}
    .feed-lb__media iframe,.feed-lb__media video,.feed-lb__media img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;border:0}
    .feed-lb__body{padding:clamp(22px,4vw,38px)}
    .feed-lb__body h3{margin:.4em 0 0;font-family:var(--display);font-weight:300;font-size:clamp(1.3rem,3vw,1.8rem);color:#F6F8FB}
    .feed-lb__body p{margin:.8em 0 0;font-family:var(--sans);font-size:.95rem;line-height:1.7;color:#C7D1DE}
    .feed-lb__close{position:absolute;top:14px;right:14px;z-index:1;width:40px;height:40px;display:grid;place-items:center;border-radius:50%;background:rgba(6,11,20,.6);color:#fff;border:1px solid rgba(255,255,255,.2)}
    .feed-lb__close svg{width:18px;height:18px}
    @media(max-width:720px){
      .feed-stack__item{height:150vh}
      .feed-stack__item:last-child{height:112vh}
    }
    @media(prefers-reduced-motion:reduce){
      .feed-stack__card{transition:none!important;transform:none!important;filter:none!important}
    }
  </style>`,
  body: `
${pageHero(0, {
  title: "Campaign Feed",
  sub: `<span class="feed-hero__kicker">Scroll for what's new</span>Live updates from Hill Bottom Properties, launches, milestones, and offers as they happen.`,
  imgName: "urban-kaza-ext-v2", alt: "Hill Bottom Properties campaign updates",
  stations: [],
  heroClass: "feed-hero",
})}

<section class="ch ch--abyss pad">
  <div class="wrap">
    ${MARKETING_POSTS.length === 0 ? `
    <div class="feed-empty">
      <p class="mark" style="margin-bottom:10px">Nothing posted yet</p>
      <p>Campaign updates will appear here as soon as they're published from the admin panel.</p>
    </div>` : `
    <div class="feed-stack">
      ${MARKETING_POSTS.map(feedCard).join("")}
    </div>`}
  </div>
</section>

${ctaBand(0, {
  title: "Don't miss a launch.",
  body: "Message us on WhatsApp to be notified the moment a new project, unit release, or offer goes live.",
  primary: "WhatsApp Us", primaryHref: CO.waHref,
  secondary: "View Residences", secondaryHref: "projects.html",
})}

<div class="feed-lb" id="feed-lb">
  <div class="feed-lb__panel">
    <button class="feed-lb__close" type="button" data-feed-lb-close aria-label="Close">${ICON.close}</button>
    <div class="feed-lb__media" data-feed-lb-media></div>
    <div class="feed-lb__body">
      <span class="feed__tag" data-feed-lb-tag hidden></span>
      <h3 data-feed-lb-title></h3>
      <p data-feed-lb-body></p>
    </div>
  </div>
</div>
`,
  scripts: MARKETING_POSTS.length ? `<script>(function(){
  var posts = ${jsonScript(MARKETING_POSTS.map((p) => ({ title: p.title, body: p.body, campaignTag: p.campaignTag, media: feedLightboxMedia(p) })))};
  var lb = document.getElementById("feed-lb");
  if (!lb) return;
  var mediaEl = lb.querySelector("[data-feed-lb-media]");
  var titleEl = lb.querySelector("[data-feed-lb-title]");
  var bodyEl = lb.querySelector("[data-feed-lb-body]");
  var tagEl = lb.querySelector("[data-feed-lb-tag]");
  function open(i) {
    var p = posts[i];
    if (!p) return;
    mediaEl.innerHTML = p.media;
    titleEl.textContent = p.title;
    bodyEl.textContent = p.body || "";
    bodyEl.hidden = !p.body;
    tagEl.textContent = p.campaignTag || "";
    tagEl.hidden = !p.campaignTag;
    lb.classList.add("is-open");
    document.body.style.overflow = "hidden";
  }
  function close() {
    lb.classList.remove("is-open");
    mediaEl.innerHTML = "";
    document.body.style.overflow = "";
  }
  document.querySelectorAll("[data-feed-index]").forEach(function (card) {
    card.addEventListener("click", function () { open(Number(card.getAttribute("data-feed-index"))); });
    card.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(Number(card.getAttribute("data-feed-index"))); } });
  });
  lb.addEventListener("click", function (e) { if (e.target === lb) close(); });
  lb.querySelector("[data-feed-lb-close]").addEventListener("click", close);
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });

  /* Stacking deck: pure CSS (position:sticky + z-index) does the actual
     covering — this just drives the "receding" card's scale/dim as the next
     one scrolls up to cover it, reading scroll progress through each card's
     own tall track. */
  var reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduced) {
    var stackItems = Array.prototype.slice.call(document.querySelectorAll("[data-feed-item]"));
    var ticking = false;
    function updateStack() {
      var vh = window.innerHeight;
      stackItems.forEach(function (item) {
        var card = item.querySelector(".feed-stack__card");
        if (!card) return;
        var rect = item.getBoundingClientRect();
        var track = rect.height - vh;
        var progress = track > 0 ? Math.min(1, Math.max(0, -rect.top / track)) : 0;
        card.style.transform = "scale(" + (1 - progress * 0.08).toFixed(3) + ")";
        card.style.filter = "brightness(" + (1 - progress * 0.35).toFixed(3) + ")";
      });
      ticking = false;
    }
    window.addEventListener("scroll", function () {
      if (!ticking) { requestAnimationFrame(updateStack); ticking = true; }
    }, { passive: true });
    window.addEventListener("resize", updateStack);
    updateStack();
  }
})();</script>` : "",
});

/* ===================== SISTER COMPANIES =====================
   Hand-authored content (SISTER_COMPANIES in data.mjs), not DB-driven —
   see that file for why. Tona Coffee gets the full treatment since real
   content exists; "hold:true" entries (no confirmed content yet) render
   a quieter placeholder card instead of inventing copy. */
out["sister-companies.html"] = page({
  current: "sister-companies.html",
  path: "sister-companies.html",
  image: "urban-kaza-ext-v2",
  title: "Sister Companies | Hill Bottom Properties",
  desc: "The companies in the Hill Bottom family, from Tona Coffee to our wellness and recreation ventures.",
  bodyClass: "sister-page",
  head: `<style>
    .sister-hero{padding-bottom:0}
    .sister{padding:clamp(50px,7vw,90px) 0}
    .sister__top{display:flex;align-items:center;gap:22px;flex-wrap:wrap;margin-bottom:clamp(30px,4vw,48px)}
    .sister__logo{height:52px;width:auto;padding:10px 16px;background:#060B14;border:1px solid rgba(232,219,124,.22);border-radius:4px}
    .sister__top h2{margin:0;font-family:var(--display);font-weight:300;font-size:clamp(1.8rem,3.4vw,2.6rem);color:var(--fg)}
    .sister__tagline{margin:0;font-family:var(--sans);font-size:.95rem;font-style:italic;color:var(--accent)}
    .sister__grid{display:grid;gap:clamp(30px,4vw,54px);grid-template-columns:1.3fr 1fr}
    @media(max-width:860px){.sister__grid{grid-template-columns:1fr}}
    .sister__about p{font-family:var(--sans);font-size:.95rem;line-height:1.75;color:var(--fg-2);max-width:60ch}
    .sister__about p+p{margin-top:1.1em}
    .sister__pron{font-family:var(--sans);font-size:.8rem;color:var(--fg-2);border-left:2px solid var(--accent);padding-left:14px;margin:1.4em 0}
    .sister__pron b{display:block;color:var(--fg);margin-bottom:4px}
    .sister__pron ul{margin:.4em 0 0;padding-left:1.1em}
    .varieties{display:grid;grid-template-columns:repeat(2,1fr);gap:16px;margin-top:10px}
    .variety{border:1px solid var(--line);border-radius:3px;padding:16px 18px}
    .variety b{display:block;font-family:var(--display);font-weight:500;font-size:1rem;color:var(--fg);margin-bottom:6px}
    .variety span{font-family:var(--sans);font-size:.82rem;line-height:1.5;color:var(--fg-2)}
    .sister__side{border:1px solid var(--line);border-radius:3px;padding:clamp(22px,3vw,30px);align-self:start}
    .sister__side h4{margin:0 0 14px;font-family:var(--sans);font-size:.68rem;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:var(--accent)}
    .sister__side ul{list-style:none;margin:0;padding:0;display:grid;gap:10px}
    .sister__side li{font-family:var(--sans);font-size:.86rem;line-height:1.5;color:var(--fg-2);padding-left:18px;position:relative}
    .sister__side li::before{content:"";position:absolute;left:0;top:.55em;width:6px;height:6px;border-radius:50%;background:var(--accent)}
    .sister__contact{margin-top:26px;padding-top:22px;border-top:1px solid var(--line);display:grid;gap:8px;font-family:var(--sans);font-size:.85rem;color:var(--fg-2)}
    .sister__contact a{color:var(--fg)}
    .sister--hold{text-align:center;padding:clamp(40px,6vw,64px);border:1px dashed var(--line);border-radius:3px}
    .sister--hold h2{margin:0 0 10px}
    .sister--hold p{max-width:50ch;margin:0 auto;color:var(--fg-2)}
    .sister--hold .mark{color:var(--accent);margin-bottom:12px}
    /* Reuses the same two-column split component as recreation-center.html's
       rec-intro (see site-unified.css ~658) — one shared "chapter" pattern,
       not a duplicate. */
    .sister-chapter .rec-intro__copy{gap:0;align-self:stretch}
    .sister-chapter .rec-intro__media{align-self:stretch}
    .sister-chapter .rec-intro__media--logo{align-self:start;min-height:0;height:clamp(280px,32vw,400px);display:flex;align-items:center;justify-content:center;background:#060B14;border:1px solid rgba(232,219,124,.22)}
    .sister-chapter .rec-intro__media--logo img{width:auto;max-width:62%;height:auto;min-height:0;object-fit:contain}
    /* Logos with dark lettering (e.g. Moabé's charcoal wordmark) need a
       light chip instead of the default dark one, or they vanish. */
    .sister-chapter .rec-intro__media--logo-light{background:var(--paper);border-color:var(--line)}
    /* Tall product shots (e.g. Lyte's tube) read better filling the full
       media height like a real photo, not boxed to the small-logo size. */
    .sister-chapter .rec-intro__media--logo-tall{align-self:stretch;height:auto;min-height:610px}
    .sister-chapter .rec-intro__media--logo-tall img{max-width:48%;max-height:88%}
  </style>`,
  body: `
${pageHero(0, {
  title: "Sister Companies",
  sub: "The ventures that share Hill Bottom's name and standards, in real estate and beyond.",
  imgName: "urban-kaza-ext-v2", alt: "Hill Bottom Properties sister companies",
  stations: [],
  heroClass: "sister-hero",
})}

${SISTER_COMPANIES.map((co, i) => {
  const dark = i % 2 ? "ch--abyss" : "ch--paper";
  // Media panel: companies with a logo asset (co.logo) show it on a chip
  // background — dark by default, light when co.logoLight (dark lettering).
  // co.logoTall keeps the chip stretching full height (a tall product shot
  // like Lyte's, not a small mark that looks lost in a tall empty box).
  // Companies with real photography (co.img) show that instead; falls back
  // to the recreation-hub render only if neither is set.
  const media = co.logo
    ? `<figure class="rec-intro__media rec-intro__media--logo${co.logoLight ? " rec-intro__media--logo-light" : ""}${co.logoTall ? " rec-intro__media--logo-tall" : ""} rv"><img src="assets/img/${co.logo}.webp" alt="${esc(co.name)} logo"></figure>`
    : `<figure class="rec-intro__media rv">${img(co.img || "recreation-hub", `${co.name}${co.img ? "" : ", coming soon"}`, { sizes: "(min-width:900px) 52vw, 100vw" })}</figure>`;
  return `
<section class="ch ${dark} pad sister-chapter">
  <div class="wrap rec-intro__layout">
    ${media}
    <div class="rec-intro__copy rv">
      ${co.hold ? `
      <span class="mark mark--accent">Coming Soon</span>
      <h2 class="d2">${esc(co.name)}</h2>
      <p class="body" style="margin-top:14px">${esc(co.about)}</p>
      ` : `
      <p class="mark mark--accent">${esc(co.tagline)}</p>
      <h2 class="d2">${esc(co.name)}</h2>
      <p class="body" style="margin-top:14px">${esc(co.about)}</p>
      ${co.pronunciation ? `
      <div class="sister__pron">
        <b>${esc(co.pronunciation)}</b>
        <ul>${co.definitions.map((d) => `<li>${esc(d)}</li>`).join("")}</ul>
      </div>` : ""}
      ${co.founding ? `<p class="body">${esc(co.founding)}</p>` : ""}
      ${co.mission ? `<p class="body">${esc(co.mission)}</p>` : ""}
      ${co.varieties ? `
      <div class="varieties">
        ${co.varieties.map((v) => `<div class="variety"><b>${esc(v.name)}</b><span>${esc(v.note)}</span></div>`).join("")}
      </div>` : ""}
      ${co.sustainability ? `<p class="body" style="margin-top:1.4em">${esc(co.sustainability)}</p>` : ""}
      ${co.values ? `
      <h4 style="margin-top:28px;font-family:var(--sans);font-size:.68rem;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:var(--accent)">Values</h4>
      <ul style="list-style:none;margin:10px 0 0;padding:0;display:grid;gap:10px">
        ${co.values.map((v) => `<li style="font-family:var(--sans);font-size:.86rem;line-height:1.5;color:var(--fg-2);padding-left:18px;position:relative"><span style="position:absolute;left:0;top:.55em;width:6px;height:6px;border-radius:50%;background:var(--accent)"></span>${esc(v)}</li>`).join("")}
      </ul>` : ""}
      <div class="sister__contact">
        ${co.contact.email ? `<a href="mailto:${esc(co.contact.email)}">${esc(co.contact.email)}</a>` : ""}
        ${co.contact.phone ? `<a href="tel:${esc(co.contact.phone.replace(/\s+/g, ""))}">${esc(co.contact.phone)}</a>` : ""}
        ${co.contact.address ? `<span>${esc(co.contact.address)}</span>` : ""}
      </div>`}
    </div>
  </div>
</section>`;
}).join("")}

${ctaBand(0, {
  title: "Part of the Hill Bottom family.",
  body: "From residences to recreation, built on the same standard of trust.",
  primary: "View Residences", primaryHref: "projects.html",
  secondary: "Contact Us", secondaryHref: "contact.html",
})}
`,
});

/* ===================== PRICE CALCULATOR ===================================
   Urban Kaza only — it's the only project with a published price list
   (client-supplied sheet, see UK_PRICE_LIST in data.mjs). Down-payment is
   selectable 15–100%, rewarded with a discount per DISCOUNT_TIERS (client-
   confirmed, Nov 2026). No installment schedule yet: the client hasn't
   finalized financing terms, so this points to Contact for that rather
   than inventing one. Village/Recreation Center have no price list yet,
   so they're simply not offered here. The reservation-deposit section and
   promo banner are both client-confirmed, real features (not the invented
   placeholder numbers the old unused draft had). */
out["price-calculator.html"] = page({
  current: "",
  path: "price-calculator.html",
  image: "kaza-apt-01-v2",
  title: "Price Calculator | Hill Bottom Properties",
  desc: "Estimate the total price and down-payment for an Urban Kaza residence by unit type and floor.",
  bodyClass: "price-calculator-page",
  head: `<style>
    .calc-promo{max-width:620px;margin:0 auto 20px;padding:14px 20px;border-radius:4px;background:var(--accent);color:#09111F;font-family:var(--sans);font-size:.85rem;font-weight:600;text-align:center}
    .calc-box{max-width:620px;margin:0 auto;padding:clamp(28px,4vw,44px);border:1px solid var(--line);border-radius:4px}
    .calc-box .form__grid{display:grid;grid-template-columns:1fr 1fr;gap:18px}
    .calc-dp{margin-top:18px}
    .calc-dp__row{display:flex;align-items:center;justify-content:space-between;font-family:var(--sans);font-size:.78rem;letter-spacing:.04em;color:var(--fg-2)}
    .calc-dp__row strong{color:var(--fg);font-size:.95rem}
    .calc-result{margin-top:28px;padding-top:24px;border-top:1px solid var(--line);display:none}
    .calc-result.is-on{display:block}
    .calc-result dl{display:grid;grid-template-columns:1fr auto;gap:10px 16px;margin:0}
    .calc-result dt{font-family:var(--sans);font-size:.78rem;letter-spacing:.04em;color:var(--fg-2)}
    .calc-result dd{margin:0;font-family:var(--sans);font-weight:600;font-size:1rem;color:var(--fg);text-align:right}
    .calc-result dd.is-big{font-size:1.3rem;color:var(--accent)}
    .calc-result dd.is-discount{color:#2E8B57}
    .calc-stock{display:inline-block;margin-top:4px;padding:3px 10px;border-radius:999px;background:color-mix(in srgb,var(--accent) 16%,transparent);font-family:var(--sans);font-size:.68rem;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:var(--accent)}
    .calc-note{margin-top:18px;font-family:var(--sans);font-size:.8rem;line-height:1.6;color:var(--fg-2)}
    .calc-deposit{max-width:620px;margin:40px auto 0;padding:clamp(24px,3.5vw,36px);border-radius:4px;background:var(--ink);color:#F6F8FB}
    .calc-deposit h3{margin:0 0 8px;font-family:var(--display);font-weight:300;font-size:1.2rem}
    .calc-deposit p{margin:0 0 20px;font-family:var(--sans);font-size:.85rem;line-height:1.6;color:rgba(246,248,251,.7)}
    .calc-deposit .form__grid{display:grid;grid-template-columns:1fr auto;gap:14px;align-items:end}
    .calc-deposit label{color:rgba(246,248,251,.7)}
    .calc-deposit select{width:100%;background:rgba(246,248,251,.06);color:#F6F8FB;border-color:rgba(246,248,251,.25)}
    .calc-deposit select option{background:var(--ink);color:#F6F8FB}
    @media(max-width:600px){.calc-box .form__grid{grid-template-columns:1fr}.calc-deposit .form__grid{grid-template-columns:1fr}}
  </style>`,
  body: `
${pageHero(0, {
  title: "Price Calculator",
  sub: "Estimate the total price and down-payment for an Urban Kaza residence.",
  imgName: "kaza-apt-01-v2", alt: "Urban Kaza apartment interior",
  stations: [],
})}

<section class="ch ch--paper pad">
  <div class="wrap">
    ${PRICE_CALC_PROMO.active && PRICE_CALC_PROMO.text ? `<div class="calc-promo">${esc(PRICE_CALC_PROMO.text)}</div>` : ""}
    <div class="calc-box">
      <p class="mark mark--accent">Urban Kaza</p>
      <h2 class="d2" style="margin-top:6px">Select a unit and floor.</h2>
      <div class="form__grid" style="margin-top:24px">
        <p class="field"><label for="calc-unit">Unit</label>
          <select id="calc-unit">
            ${UK_PRICE_LIST.map((u, i) => `<option value="${i}">${esc(u.id)}, ${esc(u.type)} (${u.area} m²)</option>`).join("")}
          </select>
        </p>
        <p class="field"><label for="calc-floor">Floor</label>
          <select id="calc-floor"></select>
        </p>
      </div>
      <div class="calc-dp">
        <div class="calc-dp__row"><span>Down-Payment</span><strong id="calc-dp-label">15%</strong></div>
        <input type="range" id="calc-dp-slider" min="15" max="100" step="1" value="15">
        <div class="calc-dp__row"><span>15% (min)</span><span>A bigger down-payment earns a discount</span></div>
      </div>
      <div class="calc-result" id="calc-result">
        <dl>
          <dt>Total Area</dt><dd id="calc-area"></dd>
          <dt>Price per m²</dt><dd id="calc-ppm"></dd>
          <dt>Gross Price</dt><dd id="calc-gross"></dd>
          <dt>Discount</dt><dd id="calc-discount" class="is-discount"></dd>
          <dt>Net Price</dt><dd id="calc-total" class="is-big"></dd>
          <dt>Down-Payment</dt><dd id="calc-down" class="is-big"></dd>
          <dt>Remaining Balance</dt><dd id="calc-remaining"></dd>
        </dl>
        <span class="calc-stock" id="calc-stock" hidden></span>
      </div>
      <p class="calc-note">Prices are in ETB and current as of our latest published price list. An installment plan is available: <a href="contact.html">contact our sales team</a> for current financing terms. Village and Recreation Center pricing isn't published yet.</p>
    </div>

    <div class="calc-deposit">
      <h3>Reserve your unit</h3>
      <p>Hold current prices with a <strong>refundable reservation deposit</strong> at any of our official banking partners. All accounts are under <strong>${esc(RESERVATION_ACCOUNT_NAME)}</strong>.</p>
      <div class="form__grid">
        <p class="field" style="margin:0"><label for="calc-bank">Banking Partner</label>
          <select id="calc-bank">
            ${RESERVATION_BANKS.map((b, i) => `<option value="${i}">${esc(b.bank)}, ${esc(b.account)}</option>`).join("")}
          </select>
        </p>
        <button type="button" class="btn btn--gold" id="calc-copy-bank">Copy Account Number</button>
      </div>
    </div>
  </div>
</section>

${ctaBand(0, {
  title: "Ready to talk numbers?",
  body: "Message our sales team on WhatsApp or book a call to walk through financing and availability for any unit.",
  primary: "Message on WhatsApp", primaryHref: CO.waHref,
  secondary: "Contact Us", secondaryHref: "contact.html",
})}
`,
  scripts: `<script>(function(){
  var DATA = ${jsonScript(UK_PRICE_LIST)};
  var TIERS = ${jsonScript(DISCOUNT_TIERS)};
  var BANKS = ${jsonScript(RESERVATION_BANKS)};
  var unitSel = document.getElementById("calc-unit");
  var floorSel = document.getElementById("calc-floor");
  var dpSlider = document.getElementById("calc-dp-slider");
  var dpLabel = document.getElementById("calc-dp-label");
  var result = document.getElementById("calc-result");
  var stockEl = document.getElementById("calc-stock");
  var fmt = function (n) { return Math.round(n).toLocaleString("en-US") + " ETB"; };
  function discountRateFor(dp) {
    for (var i = 0; i < TIERS.length; i++) if (dp >= TIERS[i].minDp) return TIERS[i].rate;
    return 0;
  }
  function fillFloors() {
    var unit = DATA[unitSel.value];
    floorSel.innerHTML = unit.bands.map(function (b, i) { return "<option value=\\"" + i + "\\">" + b.floors + "</option>"; }).join("");
    render();
  }
  function render() {
    var unit = DATA[unitSel.value];
    var band = unit.bands[floorSel.value];
    if (!band) return;
    var dp = Number(dpSlider.value);
    dpLabel.textContent = dp + "%";
    var discountRate = discountRateFor(dp);
    var discountETB = band.total * (discountRate / 100);
    var netPrice = band.total - discountETB;
    var downETB = netPrice * (dp / 100);
    var remainingETB = netPrice - downETB;

    document.getElementById("calc-area").textContent = unit.area + " m\\u00B2";
    document.getElementById("calc-ppm").textContent = fmt(band.pricePerM2);
    document.getElementById("calc-gross").textContent = fmt(band.total);
    document.getElementById("calc-discount").textContent = discountRate ? ("- " + fmt(discountETB) + " (" + discountRate + "%)") : "None at this down-payment";
    document.getElementById("calc-total").textContent = fmt(netPrice);
    document.getElementById("calc-down").textContent = fmt(downETB);
    document.getElementById("calc-remaining").textContent = dp >= 100 ? "Paid in full" : fmt(remainingETB);
    if (band.unitsLeft != null) {
      stockEl.hidden = false;
      stockEl.textContent = band.unitsLeft + " unit" + (band.unitsLeft === 1 ? "" : "s") + " left";
    } else {
      stockEl.hidden = true;
    }
    result.classList.add("is-on");
  }
  unitSel.addEventListener("change", fillFloors);
  floorSel.addEventListener("change", render);
  dpSlider.addEventListener("input", render);
  fillFloors();

  var copyBtn = document.getElementById("calc-copy-bank");
  var bankSel = document.getElementById("calc-bank");
  if (copyBtn && bankSel) {
    copyBtn.addEventListener("click", function () {
      var acct = BANKS[bankSel.value].account;
      var done = function () {
        copyBtn.dataset.label = copyBtn.dataset.label || copyBtn.textContent;
        copyBtn.textContent = "Copied!";
        setTimeout(function () { copyBtn.textContent = copyBtn.dataset.label; }, 2000);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(acct).then(done).catch(function () {});
      } else {
        var tmp = document.createElement("input");
        tmp.value = acct; document.body.appendChild(tmp); tmp.select();
        try { document.execCommand("copy"); done(); } catch (e) {}
        document.body.removeChild(tmp);
      }
    });
  }
})();</script>`,
});

/* ===================== CAREERS ============================================
   Open roles, admin-managed (see server/src/routes/jobs.ts + the admin
   panel's Careers section). JOBS comes from generated-content.mjs, fetched
   fresh before every publish — empty until an admin posts a role. */
const jobCard = (job) => `
<article class="job-card ch--paper rv">
  <div class="job-card__head">
    <h3>${esc(job.title)}</h3>
    <p class="job-card__meta">${[job.department, job.location, job.employmentType].filter(Boolean).map(esc).join(" · ")}</p>
  </div>
  <div class="job-card__desc">${/^\s*</.test(job.description) ? job.description : `<p>${esc(job.description)}</p>`}</div>
  ${jobApplyForm(job)}
</article>`;

out["careers.html"] = page({
  current: "",
  path: "careers.html",
  image: "hillbottom-interior",
  title: "Careers | Hill Bottom Properties",
  desc: "Open roles at Hill Bottom Properties. Join the team delivering Addis Ababa's next generation of residential and commercial developments.",
  bodyClass: "careers-page",
  head: `<style>
    .job-list{display:grid;gap:22px;margin-top:8px}
    .job-card{padding:clamp(24px,3.2vw,38px);border:1px solid var(--line);border-radius:4px}
    .job-card__head{display:flex;flex-wrap:wrap;align-items:baseline;justify-content:space-between;gap:10px 20px}
    .job-card__head h3{margin:0;font-family:var(--display);font-weight:300;font-size:clamp(1.25rem,2.4vw,1.6rem);color:var(--fg)}
    .job-card__meta{margin:0;font-family:var(--sans);font-size:.72rem;letter-spacing:.08em;text-transform:uppercase;color:var(--fg-2)}
    .job-card__desc{margin:16px 0 22px;font-family:var(--sans);font-size:.95rem;line-height:1.7;color:var(--fg-2);max-width:68ch}
    .job-apply summary{cursor:pointer;list-style:none;display:inline-flex}
    .job-apply summary::-webkit-details-marker{display:none}
    .job-apply[open] summary{display:none}
    .job-apply form{margin-top:24px}
    .careers-empty{margin-top:24px;padding:clamp(40px,6vw,70px);text-align:center;border:1px dashed var(--line);border-radius:3px;color:var(--fg-2)}
  </style>`,
  body: `
${pageHero(0, {
  title: "Careers",
  sub: "Join the team delivering Addis Ababa's next generation of residential and commercial developments.",
  imgName: "hillbottom-interior", alt: "Hill Bottom Properties interior",
  stations: [],
})}

<section class="ch ch--paper pad">
  <div class="wrap">
    <div class="head head--split rv" style="margin-bottom:clamp(28px,3vw,44px)">
      <h2 class="d2">Open Roles</h2>
      <div class="head__side"><p>We're always looking for people who care about building things well. If a role below fits, apply directly, no account needed.</p></div>
    </div>
    ${JOBS.length === 0 ? `
    <div class="careers-empty">
      <p class="mark" style="margin-bottom:10px">No open roles right now</p>
      <p>Check back soon, or message us on WhatsApp if you'd like to introduce yourself for future openings.</p>
    </div>` : `
    <div class="job-list">
      ${JOBS.map(jobCard).join("")}
    </div>`}
  </div>
</section>

${ctaBand(0, {
  title: "Don't see the right role?",
  body: "We're growing fast. Message us on WhatsApp and tell us what you do, and we'll keep you in mind as new roles open.",
  primary: "Message on WhatsApp", primaryHref: CO.waHref,
  secondary: "Contact Us", secondaryHref: "contact.html",
})}
`,
});

export default out;
