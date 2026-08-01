const HOME = {
  lat: 48.13636,
  lng: 11.51178,
  label: "Unsere Base",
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
    badge: "Sommer-Favorit",
    description: "Mit der S-Bahn raus, am Steg 1 ein SUP schnappen und den anstrengenden Teil des Tages auf Aperol und Snacks beschränken.",
    selection: "SUP, Aperol, Snacks und sehr wenig Anlass, früh wieder heimzufahren.",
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
    badge: "Zwei Varianten",
    description: "Entweder in Herrsching ankommen, am See entlanglaufen und in ungefähr einer Stunde zum Kloster Andechs hochwandern – oder am Westufer einen Badetag machen.",
    selection: "S8, Seepromenade, Klosterwanderung und zur Belohnung etwas Bayerisches.",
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
    badge: "Der 25-km-Tag",
    description: "Mit Boot und Ausrüstung in der S-Bahn nach Süden, dann mit der Strömung ungefähr 25 Kilometer zurück Richtung München. Der Name verpflichtet: Isa auf der Isar.",
    selection: "S-Bahn nach Süden, Boot ins Wasser, ungefähr 25 Kilometer zurück Richtung München.",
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
    badge: "Fast vor der Tür",
    description: "Badesachen einpacken, mit dem Rad an die Isar und auf einer der Kiesinseln so tun, als wären wir sehr weit weg von der Stadt.",
    selection: "Zwanzig Minuten radeln, Füße in die Isar und Feierabendgefühl auf der Kiesinsel.",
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
    youtubeId: "sPkBmLc3eVE",
    image: "https://i.ytimg.com/vi/sPkBmLc3eVE/hqdefault.jpg",
    imageAlt: "Surferinnen und Surfer auf der Eisbachwelle",
    badge: "Zuschauen reicht",
    description: "Zur Eisbachwelle fahren, viel zu lässigen Menschen beim Surfen zuschauen und danach durch den Englischen Garten spazieren.",
    selection: "Großstadtsurfen anschauen, durch den Englischen Garten laufen und sehr münchnerisch sein.",
    points: ["Eisbachwelle", "Englischer Garten", "Spaziergang"],
    note: "Die Welle ist seit Mai 2026 wieder unter Sicherheitsauflagen freigegeben. Für uns ist Zuschauen ausdrücklich der Plan.",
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
    description: "Tisch organisieren, Fahrgeschäfte fahren und später geschlossen behaupten, dass wir ganz vernünftig geblieben sind.",
    selection: "Sieben Minuten U-Bahn, ein Tisch, Fahrgeschäfte und wahrscheinlich keine frühe Heimfahrt.",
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
    badge: "Insane schön",
    description: "Türkisblauer See, dramatische Gipfel und für die volle Version eine Nacht auf der Coburger Hütte direkt über dem Seebensee.",
    selection: "Der türkiseste See, echte Bergkulisse und optional eine Hüttennacht.",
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
    badge: "Scan für Beweismaterial",
    description: "Innsbruck als Wochenend-Base, tagsüber Ski-Gaudi in der Axamer Lizum und abends die Geschichten ein kleines bisschen besser erzählen.",
    selection: "Innsbruck-Wochenende, Axamer Lizum und ein QR-Code voller Ski-Gaudi.",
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
    badge: "Einsteigerfreundlich planbar",
    description: "Durch die 700 Meter lange Klamm, dann je nach Wanderlust weiter Richtung Eckbauer – oder mit der Gondel die Knie schonen.",
    selection: "Tosendes Wasser in der Klamm plus eine flexible Berg-Runde bei Garmisch.",
    points: ["700 m Klamm", "Eckbauer", "Mit Öffis machbar"],
    note: "Die Klamm kann wetterbedingt schließen. Am Ausflugstag unbedingt die aktuelle Öffnung kontrollieren.",
    sourceUrl: "https://www.partnachklamm.de/",
    sourceLabel: "Partnachklamm Garmisch-Partenkirchen",
  },
  {
    id: "zugspitze",
    title: "Zugspitze ohne Gipfelpanik",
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
    description: "Deutschlands höchsten Gipfel anschauen, ohne ihn hochklettern zu müssen: mit Zahnradbahn und Seilbahn nach oben, Panorama einsammeln, wieder runter.",
    selection: "2.962 Meter Aussicht, aber komfortabel mit Bahn und Seilbahn statt heldenhaft zu Fuß.",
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
    badge: "Postkartenmodus",
    description: "Tretboot oder SUP, in absurd schönem Wasser baden und – wenn wir wirklich motiviert sind – noch einen Berg über dem See besteigen.",
    selection: "Türkiswasser, Boot, Schwimmen und ein Berg als optionale Eskalationsstufe.",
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
    badge: "Null Vorbereitung",
    description: "Einfach los: Runde durch den Olympiapark, Sonnenuntergang am Hügel und danach Pizza, Aperol oder ein Wirtshaus mit Alli und Timothy.",
    selection: "Für Tage ohne Masterplan: Olypark, Pizza, Aperol und sehr gute Gesellschaft.",
    points: ["Olympiaberg", "Pizza", "Wirtshaus"],
    note: "Diese Option ist immer offen – auch spontan und ohne Outdoor-Ausrüstung.",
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

let activeFilter = "all";
let selectedId = activities[0].id;
let map;
let routeLine;
let routeTimeMarker;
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
    return `<iframe
      src="https://www.youtube-nocookie.com/embed/${activity.youtubeId}"
      title="Eisbachwelle in München auf YouTube"
      loading="lazy"
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
      allowfullscreen
    ></iframe>`;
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

  if (!map) return;

  markers.forEach((marker, id) => {
    const markerActivity = activities.find((item) => item.id === id);
    marker.setIcon(markerIcon(markerActivity, id === activity.id));
  });

  if (routeLine) routeLine.remove();
  if (routeTimeMarker) routeTimeMarker.remove();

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
  if (!visible.some((activity) => activity.id === selectedId)) {
    updateSelection(visible[0]);
  }
}

function initMap() {
  const mapElement = document.querySelector("#activity-map");
  if (!window.L) {
    mapElement.innerHTML = '<p class="map-fallback">Die Karte konnte gerade nicht geladen werden. Alle Ziele und Routen findest du direkt darunter.</p>';
    return;
  }

  map = L.map(mapElement, {
    scrollWheelZoom: false,
    zoomControl: true,
  }).setView([48.02, 11.33], 8);

  L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
  }).addTo(map);

  L.marker([HOME.lat, HOME.lng], { icon: baseIcon(), zIndexOffset: 1000 })
    .addTo(map)
    .bindTooltip(HOME.label, { direction: "top", offset: [2, -34] });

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

  updateSelection(activities[0]);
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

initMap();
