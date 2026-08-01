const HOME = {
  lat: 48.13636,
  lng: 11.51178,
  label: "Schrobenhausener Straße 32, München-Laim",
};

const activities = [
  {
    id: "starnberger-see",
    title: "Starnberger See & Steg 1",
    categoryLabel: "Wasser",
    categories: ["water"],
    emoji: "🏄",
    travel: "S-Bahn · ca. 35 Min.",
    mapTime: "ca. 35 Min.",
    coords: [47.9632, 11.3087],
    mode: "transit",
    image: "assets/media/starnberger-sup.jpg",
    imageAlt: "Stand-up-Paddling mit Kaltgetränk auf dem Starnberger See",
    badge: "SUP + Aperol",
    description: "Mit der S-Bahn nach Possenhofen, beim Steg 1 ein SUP holen, Aperol und Snacks dazu. Dann baden und schauen, wie lange wir bleiben.",
    selection: "S-Bahn raus, SUP holen, Aperol trinken, baden. Sehr guter Tag.",
    points: ["SUP ausleihen", "Baden", "Aperol & Snacks"],
    note: "Steg 1 öffnet bei gutem Wetter. Vorher kurz Wetter und Öffnung checken.",
    sourceUrl: "https://steg1possenhofen.de/",
    sourceLabel: "Steg 1 Possenhofen",
  },
  {
    id: "ammersee",
    title: "Ammersee & Klosterwanderung",
    categoryLabel: "Wasser + Wandern",
    categories: ["water", "mountain"],
    emoji: "⛵",
    travel: "S8 · ca. 55 Min.",
    mapTime: "ca. 55 Min.",
    coords: [47.9983, 11.1762],
    mode: "transit",
    image: "assets/media/ammersee.jpg",
    imageAlt: "Blick über den Ammersee in Richtung Kloster Andechs",
    badge: "See oder Kloster",
    description: "Mit der S8 nach Herrsching. Entweder direkt am See bleiben oder ungefähr eine Stunde hoch zum Kloster Andechs wandern. Der Sprungturm in Utting wäre die andere Variante.",
    selection: "Mit der S8 an den See. Dort bleiben oder hoch zum Kloster Andechs laufen.",
    points: ["Kloster Andechs", "Seepromenade", "Baden"],
    note: "Der Sprungturm im Strandbad Utting liegt am anderen Ufer und ist nur bei anwesender Badeaufsicht geöffnet.",
    sourceUrl: "https://www.ammersee-region.de/herrsching",
    sourceLabel: "Tourismusverband StarnbergAmmersee",
  },
  {
    id: "isar-boot",
    title: "Isa auf der Isar",
    categoryLabel: "Wasser",
    categories: ["water"],
    emoji: "🛶",
    travel: "S7 · ca. 50 Min.",
    mapTime: "ca. 50 Min.",
    coords: [47.9128, 11.4217],
    mode: "transit",
    video: "assets/media/isar-boot.mp4",
    poster: "assets/media/isar-boot-poster.jpg",
    image: "assets/media/isar-boot-poster.jpg",
    imageAlt: "Bootstour auf der Isar",
    badge: "25 km im Boot",
    description: "Boot in die S-Bahn, nach Süden fahren und dann ungefähr 25 Kilometer auf der Isar zurück Richtung München. Isa auf der Isar halt.",
    selection: "Mit der S-Bahn nach Süden und ungefähr 25 Kilometer im Boot zurück.",
    points: ["Bootstag", "Picknickstopps", "25 km Strömung"],
    note: "Nur bei sicherem Pegel und Wetter: Schwimmwesten, kein Glas, wenig Alkohol und die erlaubten Ein- und Ausstiegsstellen am selben Tag im Isarportal prüfen. Die Floßgasse ist aktuell gesperrt.",
    sourceUrl: "https://www.lra-toelz.de/de/buergerservice/themen-a-z/isar-wichtige-informationen/",
    sourceLabel: "Landkreis Bad Tölz-Wolfratshausen",
  },
  {
    id: "flaucher",
    title: "Flaucher & Badeinsel",
    categoryLabel: "München + Wasser",
    categories: ["water", "city"],
    emoji: "🏝️",
    travel: "Fahrrad · ca. 20 Min.",
    mapTime: "ca. 20 Min.",
    coords: [48.1085, 11.5543],
    mode: "bicycling",
    image: "assets/media/flaucher.jpg",
    imageAlt: "Isar und Kiesbänke am Flaucher in München",
    badge: "20 Min. mit dem Rad",
    description: "Badesachen einpacken, mit dem Rad an die Isar und auf eine der Kiesinseln. Picknick mitnehmen, ins Wasser gehen, fertig.",
    selection: "Zwanzig Minuten radeln, auf die Kiesinsel und ab ins Wasser.",
    points: ["Badeinsel", "Radltour", "Picknick"],
    note: "Die Isar ist ein Wildfluss: Strömung und Wasserstand ernst nehmen und nur an sicheren Stellen ins Wasser.",
    sourceUrl: "https://stadt.muenchen.de/infos/isar.html",
    sourceLabel: "Stadt München: Isar",
  },
  {
    id: "eisbach",
    title: "Eisbachwelle live",
    categoryLabel: "München",
    categories: ["city", "water"],
    emoji: "🏄‍♀️",
    travel: "U-Bahn · ca. 20 Min.",
    mapTime: "ca. 20 Min.",
    coords: [48.1527, 11.5925],
    mode: "transit",
    youtubeId: "oqq090yK4qI",
    youtubeTitle: "POV: im Eisbach schwimmen",
    image: "https://i.ytimg.com/vi/oqq090yK4qI/hqdefault.jpg",
    imageAlt: "Vorschau eines POV-Schwimmvideos aus dem Eisbach",
    badge: "POV-Schwimmvideo",
    description: "Im Eisbach treiben lassen und danach durch den Englischen Garten laufen. Im Video sieht man ungefähr, wie die Schwimmrunde aussieht.",
    selection: "Im Eisbach treiben lassen und danach eine Runde durch den Englischen Garten.",
    points: ["Eisbach schwimmen", "Englischer Garten", "POV-Video"],
    note: "Nur bei gutem Wasserstand und wenn die Schwimmstrecke freigegeben ist. Ein- und Ausstieg vorher anschauen und nie alleine ins Wasser.",
    sourceUrl: "https://stadt.muenchen.de/news/eisbachwelle-wieder-zum-surfen-frei.html",
    sourceLabel: "Stadt München",
  },
  {
    id: "oktoberfest",
    title: "Oktoberfest – natürlich im September",
    categoryLabel: "München",
    categories: ["city"],
    emoji: "🎡",
    travel: "U-Bahn · ca. 7 Min.",
    mapTime: "ca. 7 Min.",
    coords: [48.1316, 11.5498],
    mode: "transit",
    image: "assets/media/oktoberfest-friends.jpg",
    imageAlt: "Freundinnen und Freunde lachen auf dem Oktoberfest",
    badge: "19.09.–04.10.2026",
    description: "Tisch organisieren, Fahrgeschäfte fahren, Bier trinken. Und ja: Das Oktoberfest ist größtenteils im September.",
    selection: "Sieben Minuten U-Bahn. Tisch, Fahrgeschäfte, Bier. Easy.",
    points: ["Bierzelt", "Fahrgeschäfte", "September"],
    note: "Die Wiesn 2026 läuft vom 19. September bis 4. Oktober. Für einen Tisch sollten wir früh planen.",
    sourceUrl: "https://www.oktoberfest.de/informationen/termine",
    sourceLabel: "Offizielle Oktoberfest-Seite",
  },
  {
    id: "seebensee",
    title: "Seebensee & Coburger Hütte",
    categoryLabel: "Berge",
    categories: ["mountain"],
    emoji: "🥾",
    travel: "Auto · ca. 2 Std.",
    mapTime: "ca. 2 Std.",
    coords: [47.3641, 10.9337],
    mode: "driving",
    image: "assets/media/seebensee.jpg",
    imageAlt: "Türkisfarbener Seebensee vor den Bergen",
    badge: "Optional mit Hütte",
    description: "Zum Seebensee wandern, weil der wirklich komplett absurd aussieht. Wenn wir Bock haben, schlafen wir eine Nacht auf der Coburger Hütte.",
    selection: "Wandern zum Seebensee und vielleicht auf der Coburger Hütte pennen.",
    points: ["Seebensee", "Coburger Hütte", "Übernachtung möglich"],
    note: "Hüttenplätze früh reservieren und Öffnungszeiten prüfen. Für 2026 ist die Sommersaison bis Anfang Oktober angekündigt.",
    sourceUrl: "https://www.coburgerhuette.at/",
    sourceLabel: "Coburger Hütte",
  },
  {
    id: "ski-gaudi",
    title: "Ski-Gaudi in der Axamer Lizum",
    categoryLabel: "Winter",
    categories: ["winter", "mountain"],
    emoji: "⛷️",
    travel: "Auto · ca. 2¼ Std.",
    mapTime: "ca. 2¼ Std.",
    coords: [47.1962, 11.3029],
    mode: "driving",
    image: "assets/media/ski-trip-instagram.png",
    imageAlt: "Instagram-QR-Code zum gemeinsamen Ski-Trip",
    badge: "Instagram-QR",
    description: "Wochenende in Innsbruck, tagsüber Ski-Gaudi in der Axamer Lizum. Der QR-Code zeigt ungefähr, wie das dann aussieht.",
    selection: "Innsbruck-Wochenende und Ski fahren in der Axamer Lizum.",
    points: ["Innsbruck", "40 km Pisten", "Gratis Skibus vor Ort"],
    note: "Der QR-Code führt zum Instagram-Post vom Trip. Saison und Schneelage prüfen wir, sobald der Termin steht.",
    sourceUrl: "https://www.axamer-lizum.at/en/",
    sourceLabel: "Axamer Lizum",
  },
  {
    id: "partnachklamm",
    title: "Partnachklamm & Eckbauer",
    categoryLabel: "Berge",
    categories: ["mountain"],
    emoji: "🏔️",
    travel: "Zug/Auto · ca. 1½ Std.",
    mapTime: "ca. 1½ Std.",
    coords: [47.4653, 11.1212],
    mode: "transit",
    image: "assets/media/partnachklamm.jpg",
    imageAlt: "Tosendes Wasser in der Partnachklamm bei Garmisch-Partenkirchen",
    badge: "Garmisch",
    description: "Durch die 700 Meter lange Partnachklamm und danach Richtung Eckbauer. Wenn es reicht, nehmen wir einfach die Gondel.",
    selection: "Partnachklamm und danach so viel Berg, wie wir an dem Tag wollen.",
    points: ["700 m Klamm", "Eckbauer", "Mit Öffis machbar"],
    note: "Die Klamm kann wetterbedingt schließen. Am Ausflugstag unbedingt die aktuelle Öffnung kontrollieren.",
    sourceUrl: "https://www.partnachklamm.de/",
    sourceLabel: "Partnachklamm Garmisch-Partenkirchen",
  },
  {
    id: "zugspitze",
    title: "Zugspitze",
    categoryLabel: "Berge",
    categories: ["mountain"],
    emoji: "🚠",
    travel: "Zug · ca. 2¼ Std.",
    mapTime: "ca. 2¼ Std.",
    coords: [47.4211, 10.9847],
    mode: "transit",
    image: "assets/media/isa-zugspitze.jpg",
    imageAlt: "Isa schaut beim Gedanken an die Zugspitze leicht skeptisch",
    badge: "Isa bei 2.962 m",
    description: "Mit Zahnradbahn und Seilbahn auf Deutschlands höchsten Berg. Isa guckt auf dem Bild schon ungefähr so, wie man bei 2.962 Metern gucken darf.",
    selection: "Mit Bahn und Seilbahn auf 2.962 Meter. Wir laufen da nicht hoch.",
    points: ["Zahnradbahn", "Seilbahn", "Panorama"],
    note: "Oben ist es auch im Sommer deutlich kälter. Wetter, Fahrplan und letzte Talfahrt vorher prüfen.",
    sourceUrl: "https://zugspitze.de/en/Service-information/Opening-hours-timetables",
    sourceLabel: "Bayerische Zugspitzbahn",
  },
  {
    id: "walchensee",
    title: "Walchensee in Türkis",
    categoryLabel: "Wasser + Berge",
    categories: ["water", "mountain"],
    emoji: "🩵",
    travel: "Auto · ca. 1¼ Std.",
    mapTime: "ca. 1¼ Std.",
    coords: [47.5904, 11.3470],
    mode: "driving",
    image: "assets/media/walchensee.jpg",
    imageAlt: "Türkisfarbener Walchensee zwischen bewaldeten Bergen",
    badge: "Baden + Berg",
    description: "Tretboot oder SUP fahren, im komplett türkisen Wasser baden und vielleicht noch auf den Herzogstand hoch.",
    selection: "Türkises Wasser, Boot, Schwimmen und optional noch ein Berg.",
    points: ["Tretboot/SUP", "Schwimmen", "Herzogstand"],
    note: "Der See ist kühl und das Wetter in den Bergen wechselt schnell. Badesachen und warme Schicht einpacken.",
    sourceUrl: "https://www.muenchen.de/freizeit/seen/walchensee",
    sourceLabel: "München.de: Walchensee",
  },
  {
    id: "olypark",
    title: "Olypark, Pizza & Wirtshaus",
    categoryLabel: "München",
    categories: ["city"],
    emoji: "🍕",
    travel: "U-Bahn · ca. 25 Min.",
    mapTime: "ca. 25 Min.",
    coords: [48.1747, 11.5517],
    mode: "transit",
    image: "assets/media/oktoberfest-friends.jpg",
    imageAlt: "Freunde verbringen gemeinsam einen entspannten Tag in München",
    badge: "Ohne großen Plan",
    description: "Einfach in den Olympiapark, auf den Hügel und danach Pizza, Aperol oder Wirtshaus mit Alli und Timothy.",
    selection: "Olypark, Pizza, Aperol. Reicht komplett.",
    points: ["Olympiaberg", "Pizza", "Wirtshaus"],
    note: "Geht immer spontan und dafür braucht niemand Wanderschuhe.",
    sourceUrl: "https://www.olympiapark.de/",
    sourceLabel: "Olympiapark München",
  },
];

const grid = document.querySelector("#activity-grid");
const filterButtons = [...document.querySelectorAll("[data-filter]")];
const selectionImage = document.querySelector("#selection-image");
const selectionCategory = document.querySelector("#selection-category");
const selectionTravel = document.querySelector("#selection-travel");
const selectionTitle = document.querySelector("#selection-title");
const selectionDescription = document.querySelector("#selection-description");
const selectionLink = document.querySelector("#selection-link");
const surpriseButton = document.querySelector("#surprise-button");
const baseButton = document.querySelector("#base-button");

let activeFilter = "all";
let selectedId = null;
let map;
let routeLine;
let routeTimeMarker;
let baseMarker;
const markers = new Map();

function directionsUrl(activity) {
  const [lat, lng] = activity.coords;
  return `https://www.google.com/maps/dir/?api=1&origin=${HOME.lat},${HOME.lng}&destination=${lat},${lng}&travelmode=${activity.mode}`;
}

function mediaMarkup(activity) {
  if (activity.video) {
    return `<video controls playsinline preload="metadata" poster="${activity.poster}" aria-label="${activity.imageAlt}">
      <source src="${activity.video}" type="video/mp4">
      Dein Browser kann dieses Video nicht abspielen.
    </video>`;
  }

  if (activity.youtubeId) {
    return `<a class="youtube-preview" href="https://www.youtube.com/watch?v=${activity.youtubeId}" target="_blank" rel="noreferrer" aria-label="${activity.youtubeTitle} auf YouTube öffnen">
      <img src="${activity.image}" alt="${activity.imageAlt}" loading="lazy">
      <span class="youtube-play" aria-hidden="true">▶</span>
      <span class="youtube-label">${activity.youtubeTitle}<small>Auf YouTube öffnen ↗</small></span>
    </a>`;
  }

  return `<img src="${activity.image}" alt="${activity.imageAlt}" loading="lazy">`;
}

function activityMarkup(activity) {
  const points = activity.points.map((point) => `<li>${point}</li>`).join("");
  return `<article class="activity-card" id="activity-${activity.id}" data-id="${activity.id}" data-categories="${activity.categories.join(" ")}">
    <div class="activity-media">
      ${mediaMarkup(activity)}
      <span class="media-badge">${activity.badge}</span>
    </div>
    <div class="activity-content">
      <div class="activity-topline">
        <span class="activity-kicker">${activity.categoryLabel}</span>
        <span class="travel-pill">${activity.travel}</span>
      </div>
      <h3>${activity.title}</h3>
      <p>${activity.description}</p>
      <ul class="activity-points" aria-label="Highlights">${points}</ul>
      <p class="activity-note"><strong>Gut zu wissen:</strong> ${activity.note}</p>
      <div class="activity-actions">
        <button class="card-link map-jump" type="button" data-map-jump="${activity.id}">Auf der Karte</button>
        <a class="card-link primary" href="${directionsUrl(activity)}" target="_blank" rel="noreferrer">Route öffnen ↗</a>
      </div>
      <p class="source-line">Info: <a href="${activity.sourceUrl}" target="_blank" rel="noreferrer">${activity.sourceLabel} ↗</a></p>
    </div>
  </article>`;
}

grid.innerHTML = activities.map(activityMarkup).join("");

function visibleActivities() {
  if (activeFilter === "all") return activities;
  return activities.filter((activity) => activity.categories.includes(activeFilter));
}

function markerIcon(activity, isSelected = false) {
  return L.divIcon({
    className: `activity-marker${isSelected ? " is-selected" : ""}`,
    html: `<div class="marker-bubble"><span>${activity.emoji}</span></div>`,
    iconSize: [44, 44],
    iconAnchor: [19, 39],
  });
}

function baseIcon() {
  return L.divIcon({
    className: "base-marker",
    html: '<div class="marker-bubble"><span>⌂</span></div>',
    iconSize: [44, 44],
    iconAnchor: [19, 39],
  });
}

function updateSelection(activity, fitMap = true) {
  selectedId = activity.id;
  selectionImage.src = activity.image;
  selectionImage.alt = activity.imageAlt;
  selectionCategory.textContent = activity.categoryLabel;
  selectionTravel.textContent = activity.travel;
  selectionTitle.textContent = activity.title;
  selectionDescription.textContent = activity.selection;
  selectionLink.href = `#activity-${activity.id}`;
  selectionLink.innerHTML = 'Mehr ansehen <span aria-hidden="true">↓</span>';

  if (!map) return;

  markers.forEach((marker, id) => {
    const markerActivity = activities.find((item) => item.id === id);
    marker.setIcon(markerIcon(markerActivity, id === activity.id));
  });

  clearRoute();

  const destination = L.latLng(activity.coords[0], activity.coords[1]);
  const home = L.latLng(HOME.lat, HOME.lng);
  routeLine = L.polyline([home, destination], {
    color: "#287457",
    weight: 3,
    opacity: 0.72,
    dashArray: "7 8",
  }).addTo(map);

  const midpoint = L.latLng(
    (HOME.lat + activity.coords[0]) / 2,
    (HOME.lng + activity.coords[1]) / 2,
  );
  routeTimeMarker = L.marker(midpoint, {
    interactive: false,
    icon: L.divIcon({
      className: "time-marker",
      html: `<span class="route-time">${activity.mapTime}</span>`,
    }),
  }).addTo(map);

  if (fitMap) {
    map.fitBounds(L.latLngBounds([home, destination]), {
      padding: [52, 52],
      maxZoom: 11,
      animate: true,
    });
  }
}

function clearRoute() {
  if (routeLine) {
    routeLine.remove();
    routeLine = null;
  }
  if (routeTimeMarker) {
    routeTimeMarker.remove();
    routeTimeMarker = null;
  }
}

function showBase(fitMap = true) {
  selectedId = null;
  selectionImage.src = "assets/media/munich-invitation-hero.jpg";
  selectionImage.alt = "Illustrierte Route zu unserer Wohnung in München-Laim";
  selectionCategory.textContent = "Startpunkt";
  selectionTravel.textContent = "München-Laim";
  selectionTitle.textContent = "Unsere Base";
  selectionDescription.textContent = "Schrobenhausener Straße 32. Von hier aus starten alle Zeiten und Routen auf der Karte.";
  selectionLink.href = "#geschenk";
  selectionLink.innerHTML = 'Zur Einladung <span aria-hidden="true">↑</span>';

  if (!map) return;

  markers.forEach((marker, id) => {
    const activity = activities.find((item) => item.id === id);
    marker.setIcon(markerIcon(activity, false));
  });
  clearRoute();
  if (fitMap) map.setView([HOME.lat, HOME.lng], 17, { animate: true });
}

function applyFilter(filter) {
  activeFilter = filter;
  filterButtons.forEach((button) => {
    const isActive = button.dataset.filter === filter;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });

  document.querySelectorAll(".activity-card").forEach((card) => {
    const categories = card.dataset.categories.split(" ");
    card.hidden = filter !== "all" && !categories.includes(filter);
  });

  if (map) {
    const visibleIds = new Set(visibleActivities().map((activity) => activity.id));
    markers.forEach((marker, id) => {
      if (visibleIds.has(id) && !map.hasLayer(marker)) marker.addTo(map);
      if (!visibleIds.has(id) && map.hasLayer(marker)) marker.remove();
    });
  }

  const visible = visibleActivities();
  if (filter === "all") showBase();
  else updateSelection(visible[0]);
}

function initMap() {
  const mapElement = document.querySelector("#activity-map");
  if (!window.L) {
    mapElement.innerHTML = '<p class="map-fallback">Die Karte konnte gerade nicht geladen werden. Alle Ziele und Routen findest du direkt darunter.</p>';
    return;
  }

  map = L.map(mapElement, {
    scrollWheelZoom: true,
    zoomControl: true,
  }).setView([HOME.lat, HOME.lng], 17);
  map.attributionControl.setPosition("topright");

  L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
  }).addTo(map);

  baseMarker = L.marker([HOME.lat, HOME.lng], { icon: baseIcon(), zIndexOffset: 1000 })
    .addTo(map)
    .bindTooltip(HOME.label, { direction: "top", offset: [2, -34] });
  baseMarker.on("click", () => showBase());

  activities.forEach((activity) => {
    const marker = L.marker(activity.coords, {
      icon: markerIcon(activity, activity.id === selectedId),
      title: activity.title,
    })
      .addTo(map)
      .bindTooltip(activity.title, { direction: "top", offset: [2, -34] });
    marker.on("click", () => updateSelection(activity));
    markers.set(activity.id, marker);
  });

  showBase(false);
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => applyFilter(button.dataset.filter));
});

document.addEventListener("click", (event) => {
  const button = event.target.closest("[data-map-jump]");
  if (!button) return;
  const activity = activities.find((item) => item.id === button.dataset.mapJump);
  if (!activity) return;
  if (activeFilter !== "all" && !activity.categories.includes(activeFilter)) applyFilter("all");
  updateSelection(activity);
  document.querySelector(".map-wrap").scrollIntoView({ behavior: "smooth", block: "center" });
});

surpriseButton.addEventListener("click", () => {
  const choices = visibleActivities().filter((activity) => activity.id !== selectedId);
  const pool = choices.length ? choices : visibleActivities();
  const activity = pool[Math.floor(Math.random() * pool.length)];
  updateSelection(activity);
  document.querySelector(".map-wrap").scrollIntoView({ behavior: "smooth", block: "center" });
});

baseButton.addEventListener("click", () => {
  if (activeFilter !== "all") applyFilter("all");
  else showBase();
});

initMap();
