const footballLeagues = [
  { id: "superlig", name: "Süper Lig", code: "SL" },
  { id: "1lig", name: "TFF 1. Lig", code: "1L" },
  { id: "2lig", name: "TFF 2. Lig", code: "2L" },
  { id: "3lig", name: "TFF 3. Lig", code: "3L" },
  { id: "bal", name: "Bölgesel Amatör Lig", code: "BAL" },
];

const basketballLeagues = [
  { id: "bsl", name: "Türkiye Sigorta Basketbol Süper Ligi", code: "BSL" },
  { id: "tbl", name: "Türkiye Basketbol Ligi", code: "TBL" },
];

const teams = {
  GS: ["Fernando Muslera", "Mauro Icardi", "Barış Alper Yılmaz"],
  FB: ["Dominik Livaković", "Edin Dzeko", "Sebastian Szymanski"],
  BJK: ["Mert Günok", "Ciro Immobile", "Gedson Fernandes"],
  TS: ["Ugurcan Çakır", "Visca", "Simon Banza"],
  ANK: ["Bahadır Güngördü", "Nihad Mujakić", "Eren Karataş"],
  BOL: ["Gökhan Akkan", "Fernando Andrade", "Burak Kapacak"],
  EFES: ["Elijah Bryant", "Shane Larkin", "Rodrigue Beaubois"],
  FBK: ["Nigel Hayes-Davis", "Nick Calathes", "Errick McCollum"],
  GSKB: ["E.J. Liddell", "Elijah Stewart", "Bugrahan Tuncer"],
};

const footballMatches = [
  { league: "superlig", minute: "72'", home: "Galatasaray", away: "Fenerbahçe", homeScore: 2, awayScore: 1, homeCode: "GS", awayCode: "FB" },
  { league: "superlig", minute: "59'", home: "Beşiktaş", away: "Trabzonspor", homeScore: 1, awayScore: 1, homeCode: "BJK", awayCode: "TS" },
  { league: "1lig", minute: "64'", home: "MKE Ankaragücü", away: "Boluspor", homeScore: 2, awayScore: 0, homeCode: "ANK", awayCode: "BOL" },
  { league: "1lig", minute: "MS", home: "Bandırmaspor", away: "Manisa FK", homeScore: 1, awayScore: 2, homeCode: "BAN", awayCode: "MAN" },
  { league: "2lig", minute: "81'", home: "Ankara Demirspor", away: "İnegölspor", homeScore: 3, awayScore: 2, homeCode: "AND", awayCode: "INE" },
  { league: "3lig", minute: "46'", home: "Ergene Velimeşe", away: "Artvin Hopaspor", homeScore: 1, awayScore: 0, homeCode: "EVS", awayCode: "ART" },
  { league: "bal", minute: "38'", home: "1926 Bulancakspor", away: "Zonguldak Kömürspor", homeScore: 1, awayScore: 1, homeCode: "192", awayCode: "ZON" },
];

const basketballMatches = [
  { league: "bsl", minute: "3. Periyot", home: "Anadolu Efes", away: "Fenerbahçe Beko", homeScore: 71, awayScore: 68, homeCode: "EFES", awayCode: "FBK" },
  { league: "bsl", minute: "MS", home: "Galatasaray", away: "Beşiktaş", homeScore: 82, awayScore: 79, homeCode: "GSKB", awayCode: "BJK" },
  { league: "tbl", minute: "Devre", home: "Merkezefendi", away: "Yalovaspor", homeScore: 39, awayScore: 42, homeCode: "MER", awayCode: "YAL" },
];

let activeSport = "football";
let activeLeague = "all";
let activeView = "live";
const favorites = new Set(JSON.parse(localStorage.getItem("skorhub-favorites") || "[]"));

function currentConfig() {
  return activeSport === "football"
    ? { leagues: footballLeagues, matches: footballMatches }
    : { leagues: basketballLeagues, matches: basketballMatches };
}

function renderFilters() {
  const { leagues } = currentConfig();
  const container = document.getElementById("leagueFilters");
  container.innerHTML = [
    `<button class="filter ${activeLeague === "all" ? "active" : ""}" data-league="all">Tümü</button>`,
    ...leagues.map((league) =>
      `<button class="filter ${activeLeague === league.id ? "active" : ""}" data-league="${league.id}">${league.name}</button>`
    ),
  ].join("");

  container.querySelectorAll(".filter").forEach((button) => {
    button.addEventListener("click", () => {
      activeLeague = button.dataset.league;
      render();
    });
  });
}

function render() {
  renderFilters();
  const { leagues, matches } = currentConfig();
  let filtered = matches.filter((match) => activeLeague === "all" || match.league === activeLeague);

  if (activeView === "favorites") {
    filtered = filtered.filter((match) => favorites.has(`${match.home}-${match.away}`));
  }

  const grouped = filtered.reduce((groups, match) => {
    (groups[match.league] ||= []).push(match);
    return groups;
  }, {});

  const container = document.getElementById("matches");
  container.innerHTML = Object.entries(grouped).map(([leagueId, leagueMatches]) => {
    const league = leagues.find((item) => item.id === leagueId);
    return `
      <article class="league">
        <div class="league-header"><span class="league-logo">${league.code}</span><span>${league.name}</span></div>
        ${leagueMatches.map((match) => {
          const key = `${match.home}-${match.away}`;
          const finished = match.minute === "MS";
          return `
            <div class="match">
              <div class="minute ${finished ? "finished" : ""}">${match.minute}</div>
              <div class="team"><span class="team-badge">${match.homeCode}</span><button class="team-button" data-team="${match.homeCode}" data-name="${match.home}">${match.home}</button></div>
              <div class="score"><b>${match.homeScore}</b><span>-</span><b>${match.awayScore}</b></div>
              <div class="team away"><button class="team-button" data-team="${match.awayCode}" data-name="${match.away}">${match.away}</button><span class="team-badge">${match.awayCode}</span></div>
              <button class="favorite ${favorites.has(key) ? "selected" : ""}" data-match="${key}" aria-label="Favorilere ekle">★</button>
            </div>`;
        }).join("")}
      </article>`;
  }).join("") || `<article class="league"><div class="league-header">Sonuç bulunamadı</div></article>`;

  container.querySelectorAll(".favorite").forEach((button) => {
    button.addEventListener("click", () => {
      const key = button.dataset.match;
      favorites.has(key) ? favorites.delete(key) : favorites.add(key);
      localStorage.setItem("skorhub-favorites", JSON.stringify([...favorites]));
      render();
    });
  });

  container.querySelectorAll(".team-button").forEach((button) => {
    button.addEventListener("click", () => openTeam(button.dataset.team, button.dataset.name));
  });

  const now = new Date();
  document.getElementById("lastUpdate").textContent =
    `Son güncelleme: ${now.toLocaleTimeString("tr-TR", { hour: "2-digit", minute: "2-digit" })}`;
}

function openTeam(code, name) {
  const names = teams[code] || ["Oyuncu profili hazır değil"];
  document.getElementById("playerContent").innerHTML = `
    <div class="player-team"><h2 id="playerTitle">${name}</h2><p>${activeSport === "football" ? "Takım kadrosu" : "Takım kadrosu"}</p></div>
    ${names.map((player, index) => `
      <div class="player-row">
        <div class="player-avatar">${player.split(" ").map((word) => word[0]).join("").slice(0, 2)}</div>
        <div><div class="player-name">${player}</div><div class="player-meta">${index === 0 ? "Kadro oyuncusu" : "Takım oyuncusu"}</div></div>
        <div class="player-number">${index + 1}</div>
      </div>`).join("")}`;
  document.getElementById("playerModal").hidden = false;
}

document.querySelectorAll(".sport-tab").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelector(".sport-tab.active")?.classList.remove("active");
    button.classList.add("active");
    activeSport = button.dataset.sport;
    activeLeague = "all";
    render();
  });
});

document.querySelectorAll(".nav-link").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelector(".nav-link.active")?.classList.remove("active");
    button.classList.add("active");
    activeView = button.dataset.view;
    render();
  });
});

document.getElementById("closeModal").addEventListener("click", () => {
  document.getElementById("playerModal").hidden = true;
});
document.getElementById("playerModal").addEventListener("click", (event) => {
  if (event.target.id === "playerModal") event.currentTarget.hidden = true;
});
document.getElementById("themeButton").addEventListener("click", () => {
  document.body.classList.toggle("light");
});

render();
