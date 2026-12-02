const eventGrid = document.getElementById("eventGrid");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const dateFilter = document.getElementById("dateFilter");
const resultsCount = document.getElementById("resultsCount");
const emptyState = document.getElementById("emptyState");
const searchForm = document.getElementById("searchForm");
const quickTags = document.getElementById("quickTags");
const dialog = document.getElementById("eventDialog");
const dialogContent = document.getElementById("dialogContent");

let events = [];
let quickFilter = "all";

const formatDate = (dateString) => {
  const date = new Date(`${dateString}T12:00:00-03:00`);
  return new Intl.DateTimeFormat("pt-BR", {
    weekday: "short", day: "2-digit", month: "long", timeZone: "America/Fortaleza"
  }).format(date);
};

function renderEvents() {
  const term = searchInput.value.trim().toLocaleLowerCase("pt-BR");
  const category = categoryFilter.value;
  const selectedDate = dateFilter.value;
  const now = new Date();

  const filtered = events.filter((event) => {
    const searchable = `${event.title} ${event.venue} ${event.neighborhood} ${event.categoryLabel}`.toLocaleLowerCase("pt-BR");
    const matchesTerm = !term || searchable.includes(term);
    const matchesCategory = category === "all" || event.category === category;
    const matchesDate = !selectedDate || event.date >= selectedDate;
    let matchesQuick = true;

    if (quickFilter === "free") matchesQuick = event.free;
    if (quickFilter === "shows") matchesQuick = event.category === "shows";
    if (quickFilter === "weekend") {
      const eventDate = new Date(`${event.date}T12:00:00-03:00`);
      const day = eventDate.getDay();
      const diff = (day === 0 ? -6 : 1) - day;
      const monday = new Date(eventDate);
      monday.setDate(eventDate.getDate() + diff);
      const sunday = new Date(monday);
      sunday.setDate(monday.getDate() + 6);
      const start = new Date(now); start.setHours(0,0,0,0);
      const end = new Date(sunday); end.setHours(23,59,59,999);
      matchesQuick = eventDate >= start && eventDate <= end;
    }
    return matchesTerm && matchesCategory && matchesDate && matchesQuick;
  }).sort((a,b) => a.date.localeCompare(b.date) || a.time.localeCompare(b.time));

  eventGrid.innerHTML = filtered.map((event) => `
    <article class="event-card">
      <div class="event-poster ${event.poster}">
        <span class="poster-label">${event.posterLabel}</span>
        <span class="poster-title">${event.posterTitle}</span>
        <span class="poster-date">${formatDate(event.date)} • ${event.time}</span>
      </div>
      <div class="event-card-body">
        <div class="event-meta">
          <span class="event-pill">${event.categoryLabel}</span>
          ${event.free ? '<span class="event-pill free">Gratuito</span>' : ""}
        </div>
        <h3>${event.title}</h3>
        <div class="event-info">
          <span>▦ <b>${formatDate(event.date)}</b> às ${event.time}</span>
          <span>⌖ ${event.venue} • ${event.neighborhood}</span>
          <span>R$ <b>${event.price}</b></span>
        </div>
        <div class="event-actions">
          <button class="details-button" data-details="${event.id}">Ver detalhes ↗</button>
          <a class="source-link" href="${event.sourceUrl}" target="_blank" rel="noopener noreferrer">Fonte oficial ↗</a>
        </div>
      </div>
    </article>`).join("");

  resultsCount.textContent = `${filtered.length} ${filtered.length === 1 ? "evento encontrado" : "eventos encontrados"}`;
  emptyState.hidden = filtered.length !== 0;
  eventGrid.hidden = filtered.length === 0;
}

function openDetails(id) {
  const event = events.find((item) => item.id === Number(id));
  if (!event) return;
  dialogContent.innerHTML = `
    <div class="dialog-poster ${event.poster}">
      <span class="poster-label">${event.posterLabel}</span>
      <span class="poster-title">${event.posterTitle}</span>
    </div>
    <span class="section-kicker">${event.categoryLabel.toUpperCase()}</span>
    <h2 id="dialogTitle">${event.title}</h2>
    <p class="dialog-details">${event.description}</p>
    <p class="dialog-details"><strong>Data:</strong> ${formatDate(event.date)}<br>
    <strong>Horário:</strong> ${event.time}<br>
    <strong>Local:</strong> ${event.venue} — ${event.neighborhood}<br>
    <strong>Entrada:</strong> ${event.price}<br>
    <strong>Informação:</strong> ${event.status}</p>
    <a class="dialog-source" href="${event.sourceUrl}" target="_blank" rel="noopener noreferrer">Consultar publicação de origem ↗</a>`;
  dialog.showModal();
}

searchForm.addEventListener("submit", (event) => {
  event.preventDefault();
  quickFilter = "all";
  document.querySelectorAll(".tag").forEach(tag => tag.classList.toggle("active", tag.dataset.quick === "all"));
  renderEvents();
});
[searchInput, categoryFilter, dateFilter].forEach(control => control.addEventListener("input", renderEvents));

quickTags.addEventListener("click", (event) => {
  const button = event.target.closest("[data-quick]");
  if (!button) return;
  quickFilter = button.dataset.quick;
  document.querySelectorAll(".tag").forEach(tag => tag.classList.toggle("active", tag === button));
  renderEvents();
});

document.getElementById("clearFilters").addEventListener("click", () => {
  searchInput.value = "";
  categoryFilter.value = "all";
  dateFilter.value = "";
  quickFilter = "all";
  document.querySelectorAll(".tag").forEach(tag => tag.classList.toggle("active", tag.dataset.quick === "all"));
  renderEvents();
});

eventGrid.addEventListener("click", (event) => {
  const button = event.target.closest("[data-details]");
  if (button) openDetails(button.dataset.details);
});
document.querySelectorAll("[data-category]").forEach(button => {
  button.addEventListener("click", () => {
    categoryFilter.value = button.dataset.category;
    quickFilter = "all";
    document.querySelectorAll(".tag").forEach(tag => tag.classList.toggle("active", tag.dataset.quick === "all"));
    renderEvents();
    document.getElementById("agenda").scrollIntoView({ behavior: "smooth" });
  });
});
document.getElementById("dialogClose").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
menuToggle.addEventListener("click", () => {
  const expanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!expanded));
  mainNav.classList.toggle("open", !expanded);
});
mainNav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  mainNav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));

fetch("data/events.json")
  .then(response => {
    if (!response.ok) throw new Error("Não foi possível carregar a agenda.");
    return response.json();
  })
  .then(data => { events = data; renderEvents(); })
  .catch(() => {
    eventGrid.innerHTML = '<p class="loading-state">Não foi possível carregar os eventos. Abra o projeto com a extensão Live Server no VS Code.</p>';
  });
