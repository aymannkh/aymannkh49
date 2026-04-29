const API_BASE_URL = "http://127.0.0.1:8000/api";
const ASSETS = {
  clubHero: "./src/assets/club-hero.svg",
  members: "./src/assets/members-visual.svg",
  ai: "./src/assets/ai-visual.svg",
  subscriptions: "./src/assets/subscriptions-visual.svg",
  payments: "./src/assets/payments-visual.svg",
  classes: "./src/assets/classes-visual.svg",
  coaches: "./src/assets/coaches-visual.svg",
  security: "./src/assets/security-visual.svg",
  fitnessQuote: "./src/assets/fitness-quote.jpg",
  gymDumbbells: "./src/assets/gym-dumbbells.webp",
};

const navItems = [
  { key: "dashboard", label: "Dashboard", short: "DB" },
  { key: "clubs", label: "Clubs", short: "CL" },
  { key: "challenges", label: "Challenges", short: "DG" },
  { key: "members", label: "Membres", short: "MB" },
  { key: "subscriptions", label: "Abonnements", short: "AB" },
  { key: "payments", label: "Paiements", short: "PA" },
  { key: "classes", label: "Cours", short: "CR" },
  { key: "coaches", label: "Coachs", short: "CH" },
  { key: "ai", label: "Module IA", short: "IA" },
  { key: "security", label: "Securite", short: "SC" },
];

const mockUsers = [
  {
    id: "u1",
    name: "Administrateur principal",
    role: "admin",
    roleLabel: "Administrateur",
    username: "ADMIN123",
    password: "00000000",
  },
  {
    id: "u2",
    name: "Coach principal",
    role: "coach",
    roleLabel: "Coach",
    username: "COACH123",
    password: "00000000",
  },
  {
    id: "u3",
    name: "Reception principale",
    role: "reception",
    roleLabel: "Receptionniste",
    username: "RECEPTIONISTE123",
    password: "00000000",
  },
];

const state = {
  currentUser: null,
  apiConnected: false,
  selectedRole: "admin",
  members: [
    { id: "m1", name: "Sara El Idrissi", goal: "Perte de poids", plan: "Premium", attendance: "92%", status: "Actif" },
    { id: "m2", name: "Youssef Amrani", goal: "Prise de masse", plan: "Standard", attendance: "76%", status: "Renouvellement" },
    { id: "m3", name: "Nour Bennis", goal: "Fitness general", plan: "Standard", attendance: "88%", status: "Actif" },
    { id: "m4", name: "Hamza Tazi", goal: "Preparation competition", plan: "Elite", attendance: "95%", status: "Actif" },
  ],
  subscriptions: [
    { id: "s1", title: "Standard", price: 299, perks: "Salle + acces libre", members: 104 },
    { id: "s2", title: "Premium", price: 499, perks: "Salle + cours + suivi coach", members: 86 },
    { id: "s3", title: "Elite", price: 899, perks: "Acces total + nutrition + IA", members: 32 },
  ],
  clubs: [
    { id: "cl1", city: "Ain Sebaa", address: "Boulevard Chefchaouni, Casablanca", hours: "6h - 23h", isOpenAllWeek: true, hasMultiClubAccess: true },
    { id: "cl2", city: "Casablanca Racine", address: "Boulevard d Anfa, Casablanca", hours: "6h - 23h", isOpenAllWeek: true, hasMultiClubAccess: true },
    { id: "cl3", city: "Rabat Arribat Center", address: "Avenue Annakhil, Rabat", hours: "6h - 23h", isOpenAllWeek: true, hasMultiClubAccess: true },
  ],
  challenges: [
    {
      id: "dg1",
      title: "Transformation 30 jours",
      category: "Motivation",
      target: "12 seances sur 30 jours",
      reward: "1 bilan coaching offert",
      participants: 24,
      status: "Actif",
      period: "02 avr - 02 mai",
    },
    {
      id: "dg2",
      title: "Cardio Boost",
      category: "Endurance",
      target: "180 minutes cardio par semaine",
      reward: "Acces invite 1 jour",
      participants: 18,
      status: "Actif",
      period: "05 avr - 26 avr",
    },
    {
      id: "dg3",
      title: "Strength Ladder",
      category: "Performance",
      target: "4 seances force par semaine",
      reward: "Session recovery offerte",
      participants: 11,
      status: "Planifie",
      period: "10 avr - 10 mai",
    },
  ],
  offers: [
    { id: "o1", title: "Classique", priceLabel: "290 DHS / mois", subtitle: "Engagement 12 mois", perks: ["Acces salle", "Acces multiclub", "Water Station en option"], isFeatured: false },
    { id: "o2", title: "Sans engagement", priceLabel: "340 DHS / mois", subtitle: "Flexibilite maximale", perks: ["Sans engagement", "Acces Plus en option", "Usage libre 7j/7"], isFeatured: true },
    { id: "o3", title: "Offre jeune", priceLabel: "250 DHS / mois", subtitle: "Tarif adapte", perks: ["Frais reduits", "Engagement 12 mois", "Acces aux activites"], isFeatured: false },
  ],
  blogPosts: [
    { id: "b1", title: "Ouverture d un nouveau club", excerpt: "Un nouveau chapitre pour la communaute sportive avec un espace moderne et equipe.", ctaLabel: "Lire la suite" },
    { id: "b2", title: "Retour sur un evenement fitness", excerpt: "Revivez une edition speciale avec competitions, defis et animation communautaire.", ctaLabel: "Lire la suite" },
    { id: "b3", title: "Conseils de progression", excerpt: "Programme, recuperation et regularite: comment maintenir sa motivation sur le long terme.", ctaLabel: "Lire la suite" },
  ],
  payments: [
    {
      id: "p1",
      member: "Sara El Idrissi",
      amount: 499,
      method: "Carte bancaire",
      cardBrand: "Visa",
      cardLast4: "4582",
      linkedCard: true,
      status: "Paye",
    },
    {
      id: "p2",
      member: "Youssef Amrani",
      amount: 299,
      method: "Especes",
      cardBrand: "",
      cardLast4: "",
      linkedCard: false,
      status: "En attente",
    },
    {
      id: "p3",
      member: "Nour Bennis",
      amount: 499,
      method: "Virement",
      cardBrand: "",
      cardLast4: "",
      linkedCard: false,
      status: "Paye",
    },
  ],
  classes: [
    { id: "c1", title: "HIIT Morning", coach: "Coach Lina", attendees: 18, capacity: 20, time: "08:00 - 09:00" },
    { id: "c2", title: "Yoga Balance", coach: "Coach Salma", attendees: 12, capacity: 15, time: "10:00 - 11:00" },
    { id: "c3", title: "Cross Training", coach: "Coach Zakaria", attendees: 20, capacity: 20, time: "18:00 - 19:00" },
  ],
  coaches: [
    { id: "co1", name: "Coach Lina", specialty: "Cardio & HIIT", load: "21 seances/semaine" },
    { id: "co2", name: "Coach Salma", specialty: "Yoga & Mobilite", load: "15 seances/semaine" },
    { id: "co3", name: "Coach Zakaria", specialty: "Force & Cross Training", load: "18 seances/semaine" },
  ],
  recommendations: [
    { id: "a1", member: "Sara El Idrissi", recommendation: "3 seances cardio + 2 renfo bas du corps + routine hydratation", confidence: "96%" },
    { id: "a2", member: "Hamza Tazi", recommendation: "Cycle force et power sur 6 semaines avec suivi recuperation", confidence: "91%" },
  ],
  securityLogs: [
    "09:12  Admin connecte depuis dashboard principal",
    "10:04  Receptionniste a valide 4 paiements du jour",
    "11:47  Coach Lina a publie un programme collectif",
  ],
  loginError: "",
};

const app = document.getElementById("app");

window.addEventListener("hashchange", renderApp);
document.addEventListener("submit", handleSubmit);
document.addEventListener("click", handleClick);

bootstrap();

async function bootstrap() {
  const savedUsername = localStorage.getItem("clubflow-username");
  if (savedUsername) {
    state.currentUser = mockUsers.find((user) => user.username === savedUsername) || null;
  }

  await loadFromApi();

  if (!window.location.hash) {
    window.location.hash = state.currentUser ? "#/dashboard" : "#/login";
  }

  renderApp();
}

async function loadFromApi() {
  try {
    const [members, subscriptions, clubs, challenges, offers, blogPosts, payments, classes, coaches, recommendations, securityLogs] = await Promise.all([
      apiGet("/members/"),
      apiGet("/subscriptions/"),
      apiGet("/clubs/"),
      apiGet("/challenges/"),
      apiGet("/offers/"),
      apiGet("/blog-posts/"),
      apiGet("/payments/"),
      apiGet("/classes/"),
      apiGet("/coaches/"),
      apiGet("/recommendations/"),
      apiGet("/security-logs/"),
    ]);

    state.members = members.map((item) => ({
      id: String(item.id),
      name: item.name,
      goal: item.goal,
      plan: item.plan_label || item.plan?.title || "Sans formule",
      attendance: item.attendance,
      status: item.status,
    }));
    state.subscriptions = subscriptions.map((item) => ({
      id: String(item.id),
      title: item.title,
      price: item.price,
      perks: item.perks,
      members: item.members_count,
    }));
    state.clubs = clubs.map((item) => ({
      id: String(item.id),
      city: item.city,
      address: item.address,
      hours: item.hours,
      isOpenAllWeek: item.is_open_all_week,
      hasMultiClubAccess: item.has_multi_club_access,
    }));
    state.challenges = challenges.map((item) => ({
      id: String(item.id),
      title: item.title,
      category: item.category,
      target: item.target,
      reward: item.reward,
      participants: item.participants_count,
      status: item.status,
      period: item.period_label,
    }));
    state.offers = offers.map((item) => ({
      id: String(item.id),
      title: item.title,
      priceLabel: item.price_label,
      subtitle: item.subtitle,
      perks: item.perks_list || [],
      isFeatured: item.is_featured,
    }));
    state.blogPosts = blogPosts.map((item) => ({
      id: String(item.id),
      title: item.title,
      excerpt: item.excerpt,
      ctaLabel: item.cta_label,
    }));
    state.payments = payments.map((item) => ({
      id: String(item.id),
      member: item.member_name || item.member_label,
      amount: item.amount,
      method: item.method || "Carte bancaire",
      cardBrand: item.card_brand || "",
      cardLast4: item.card_last4 || "",
      linkedCard: Boolean(item.linked_card),
      status: item.status,
    }));
    state.classes = classes.map((item) => ({
      id: String(item.id),
      title: item.title,
      coach: item.coach_name || item.coach_label || "Coach non assigne",
      attendees: item.attendees,
      capacity: item.capacity,
      time: item.time,
    }));
    state.coaches = coaches.map((item) => ({
      id: String(item.id),
      name: item.name,
      specialty: item.specialty,
      load: item.weekly_load,
    }));
    state.recommendations = recommendations.map((item) => ({
      id: String(item.id),
      member: item.member_name || item.member_label,
      recommendation: item.recommendation,
      confidence: item.confidence,
    }));
    state.securityLogs = securityLogs.map((item) => {
      const date = new Date(item.created_at);
      const stamp = Number.isNaN(date.getTime())
        ? ""
        : date.toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" });
      return `${stamp}  ${item.message}`.trim();
    });
    state.apiConnected = true;
  } catch {
    state.apiConnected = false;
  }
}

function renderApp() {
  const route = getAllowedRoute(getRoute());
  if (!state.currentUser && route !== "login") {
    window.location.hash = "#/login";
    return;
  }

  if (state.currentUser && route === "login") {
    window.location.hash = "#/dashboard";
    return;
  }

  app.innerHTML = state.currentUser ? renderShell(route) : renderLogin();
}

function renderLogin() {
  return `
    <div class="login-shell">
      <div class="login-layout">
        <section class="login-showcase">
          <div class="login-showcase-copy">
            <p class="eyebrow">Club sportif management</p>
            <h1>Plateforme de gestion d un club sportif</h1>
            <p class="hero-copy">
              Un espace centralise pour piloter les membres, les abonnements, les paiements,
              les cours collectifs et les acces selon le role.
            </p>
            <div class="login-chip-row">
              <span class="login-chip">Acces securise</span>
              <span class="login-chip">Gestion centralisee</span>
              <span class="login-chip">Club premium</span>
            </div>
            <div class="login-cta-row">
              <a class="ghost-btn" href="#/login">Acces securise</a>
              <a class="ghost-btn" href="./site-qr.html">QR du site</a>
            </div>
          </div>

          <div class="login-highlights">
            <article class="showcase-card">
              <span class="showcase-number">248</span>
              <p>Membres suivis dans le club</p>
            </article>
            <article class="showcase-card">
              <span class="showcase-number">14</span>
              <p>Cours collectifs planifies aujourd hui</p>
            </article>
            <article class="showcase-card">
              <span class="showcase-number">3</span>
              <p>Profils metier avec acces distincts</p>
            </article>
          </div>

          <div class="showcase-architecture">
            <article class="architecture-card">
              <span class="architecture-label">Modules</span>
              <strong>Membres, paiements, cours, coachs, IA, securite</strong>
            </article>
            <article class="architecture-card">
              <span class="architecture-label">Objectif</span>
              <strong>Digitaliser la gestion quotidienne et ameliorer le suivi des adherents</strong>
            </article>
          </div>

          <div class="showcase-media" aria-hidden="true">
            <img src="${ASSETS.gymDumbbells}" alt="" class="showcase-image showcase-photo" />
          </div>
        </section>

        <section class="login-card">
          <p class="eyebrow">Acces securise</p>
          <h2 class="login-title">Connexion a ClubFlow Sport</h2>
          <p class="hero-copy">
            Selectionne d abord un role, puis saisis les identifiants correspondants.
          </p>
          <div class="cards-grid login-role-grid">
            ${mockUsers
              .map(
                (user) => `
                  <button
                    type="button"
                    class="role-select ${state.selectedRole === user.role ? "selected" : ""}"
                    data-action="select-role"
                    data-role="${user.role}"
                  >
                    <div class="role-select-top">
                      <span class="icon-chip">${icon(getRoleIcon(user.role))}</span>
                      <p class="eyebrow">${user.roleLabel}</p>
                    </div>
                    <strong>${user.roleLabel}</strong>
                    <span class="card-text">${getRoleDescription(user.role)}</span>
                  </button>
                `
              )
              .join("")}
          </div>
          <form class="form-grid login-form" data-form="login">
            ${field("Login", `<input name="username" autocomplete="username" required />`, true)}
            ${field("Mot de passe", `<input name="password" type="password" autocomplete="current-password" required />`, true)}
            <div class="login-form-footer">
              <button class="primary-btn login-submit" type="submit">Se connecter</button>
              <p class="form-hint">Le contenu visible apres connexion change selon le role choisi.</p>
            </div>
          </form>
          <p class="login-error ${state.loginError ? "" : "hidden"}">${state.loginError || ""}</p>
        </section>
      </div>
    </div>
  `;
}

function renderShell(route) {
  const currentView = navItems.find((item) => item.key === route) || navItems[0];
  const allowedNavItems = getAllowedNavItems();
  const paidPayments = state.payments.filter((item) => item.status === "Paye").length;
  const pendingPayments = state.payments.filter((item) => item.status !== "Paye").length;

  return `
    <div class="shell app-frame">
      <aside class="sidebar">
        <div class="brand">
          <div class="brand-mark">CF</div>
          <div>
            <p class="eyebrow">Plateforme club</p>
            <h1>ClubFlow Sport</h1>
          </div>
        </div>

        <nav class="nav">
          ${allowedNavItems
            .map(
              (item) => `
                <a href="#/${item.key}" class="nav-link ${item.key === route ? "active" : ""}">
                  <span class="nav-badge">${icon(getNavIcon(item.key))}</span>
                  ${item.label}
                </a>
              `
            )
            .join("")}
        </nav>

        <div class="sidebar-card">
          <p class="eyebrow">Session</p>
          <h3>${state.currentUser.roleLabel}</h3>
          <p>${state.currentUser.name}</p>
          <p class="api-status ${state.apiConnected ? "online" : "offline"}">
            ${state.apiConnected ? "Systeme synchronise" : "Mode local"}
          </p>
          <p class="card-text">
            Espace de gestion pour le suivi du club et de ses operations quotidiennes.
          </p>
          <button class="ghost-btn wide-btn" data-action="logout">Se deconnecter</button>
        </div>

        <div class="sidebar-pfa-card">
          <span class="eyebrow">Organisation</span>
          <strong>Plateforme club sportif</strong>
          <p class="card-text">
            Solution de gestion pour administration, coaching et reception.
          </p>
          <div class="sidebar-pfa-list">
            <span>${icon("users")}Suivi des adherents</span>
            <span>${icon("wallet")}Gestion financiere</span>
            <span>${icon("shield")}Securite par role</span>
          </div>
        </div>

        <div class="sidebar-footer">
          <span class="sidebar-dot"></span>
          Plateforme club sportif
        </div>
      </aside>

      <main class="content">
        <section class="command-bar">
          <div class="command-meta">
            <span class="command-pill">ClubFlow Sport</span>
            <span class="command-slash">/</span>
            <span class="command-current">${currentView.label}</span>
          </div>
          <div class="command-actions">
            <button class="ghost-btn command-btn">Exporter</button>
            <button class="primary-btn command-btn">Nouvelle action</button>
          </div>
        </section>

        <section class="hero hero-panel">
          <div class="hero-layout">
            <div class="hero-main">
              <p class="eyebrow">Current route</p>
              <h2>${currentView.label}</h2>
              <p class="hero-copy">
                Pilotage du club sportif avec membres, paiements, cours, IA et securite.
              </p>
              <div class="hero-pills">
                <span class="hero-pill">${icon("user")}Role: ${state.currentUser.roleLabel}</span>
                <span class="hero-pill ${state.apiConnected ? "success" : "warning"}">
                  ${icon(state.apiConnected ? "link" : "alert")}
                  ${state.apiConnected ? "Systeme synchronise" : "Mode autonome"}
                </span>
                <span class="hero-pill">${icon("spark")}Club premium</span>
                <span class="hero-pill">${icon("calendar")}6h - 23h</span>
                <span class="hero-pill">${icon("check")}7j/7</span>
                <span class="hero-pill">${icon("layers")}Acces multiclub</span>
              </div>
            </div>
            <div class="hero-board">
              <article class="hero-board-card accent">
                <span>${icon("pulse")}Operations</span>
                <strong>${state.members.length} adherents actifs dans le systeme</strong>
              </article>
              <article class="hero-board-card">
                <span>${icon("wallet")}Finance</span>
                <strong>${paidPayments} paiements payes, ${pendingPayments} a relancer</strong>
              </article>
              <article class="hero-board-card soft">
                <span>${icon("calendar")}Planning</span>
                <strong>${state.classes.length} cours et ${state.coaches.length} coachs suivis</strong>
              </article>
            </div>
          </div>
          <div class="hero-side">
            <div class="hero-metric">
              <strong>${state.members.length}</strong>
              <span>${icon("users")}Membres</span>
            </div>
            <div class="hero-metric">
              <strong>${state.classes.length}</strong>
              <span>${icon("calendar")}Cours</span>
            </div>
            <div class="hero-metric">
              <strong>${state.payments.filter((item) => item.status === "Paye").length}</strong>
              <span>${icon("wallet")}Paiements payes</span>
            </div>
          </div>
        </section>

        ${renderStats()}
        ${renderPage(route)}
      </main>
    </div>
  `;
}

function renderStats() {
  const activeMembers = state.members.filter((item) => item.status === "Actif").length;
  const totalRevenue = state.subscriptions.reduce((sum, item) => sum + Number(item.price || 0), 0);
  const paidPayments = state.payments.filter((item) => item.status === "Paye").length;
  const fullClasses = state.classes.filter((item) => Number(item.attendees) >= Number(item.capacity)).length;
  const activeChallenges = state.challenges.filter((item) => item.status === "Actif").length;

  const stats = [
    { label: "Membres actifs", value: activeMembers, delta: "+12%", detail: "Suivi inscriptions" },
    { label: "Valeur abonnements", value: `${totalRevenue} MAD`, delta: "Mensuel", detail: "Projection revenus" },
    { label: "Paiements confirmes", value: `${paidPayments}/${state.payments.length}`, delta: "Recouvrement", detail: "Suivi finance" },
    { label: "Challenges actifs", value: activeChallenges, delta: "Engagement", detail: "Defis en cours" },
    { label: "Programmes IA", value: state.recommendations.length, delta: "Smart", detail: "Suggestions generees" },
    { label: "Cours complets", value: fullClasses, delta: "Live", detail: "Sessions a surveiller" },
  ];

  return `
    <section class="stats-grid">
      ${stats
        .map(
          (item) => `
            <article class="stat-card">
              <div class="stat-top">
                <p>${icon(getStatIcon(item.label))}${item.label}</p>
                <span>${item.delta}</span>
              </div>
              <h3>${item.value}</h3>
              <small>${item.detail}</small>
            </article>
          `
        )
        .join("")}
    </section>
  `;
}

function renderPage(route) {
  switch (route) {
    case "clubs":
      return renderClubsPage();
    case "challenges":
      return renderChallengesPage();
    case "members":
      return renderMembersPage();
    case "subscriptions":
      return renderSubscriptionsPage();
    case "payments":
      return renderPaymentsPage();
    case "classes":
      return renderClassesPage();
    case "coaches":
      return renderCoachesPage();
    case "ai":
      return renderAiPage();
    case "security":
      return renderSecurityPage();
    default:
      return renderDashboardPage();
  }
}

function renderDashboardPage() {
  const capacityRate = getCapacityRate();
  const planMix = getPlanMix();
  const activeChallenges = state.challenges.filter((item) => item.status === "Actif");

  return `
    <section class="panel-grid">
      <article class="panel feature-panel">
        ${sectionHeader("Pilotage", "Vue globale du club", "Resume operationnel de l activite quotidienne.", "Dashboard")}
        <div class="feature-panel-layout">
          <div class="feature-summary">
            <div class="milestones feature-milestones">
              <article class="milestone-card">
                <strong>${state.members.length}</strong>
                <span class="muted">Membres suivis</span>
              </article>
              <article class="milestone-card">
                <strong>${state.classes.length}</strong>
                <span class="muted">Cours planifies</span>
              </article>
              <article class="milestone-card">
                <strong>${state.payments.length}</strong>
                <span class="muted">Transactions</span>
              </article>
            </div>
            <div class="feature-strip feature-chips-grid">
              <div class="feature-chip">
                <span class="feature-label">${icon("pulse")}Occupation moyenne</span>
                <strong>${capacityRate}%</strong>
              </div>
              <div class="feature-chip">
                <span class="feature-label">${icon("link")}Mode de travail</span>
                <strong>${state.apiConnected ? "Systeme synchronise" : "Autonome local"}</strong>
              </div>
              <div class="feature-chip">
                <span class="feature-label">${icon("shield")}Role courant</span>
                <strong>${state.currentUser.roleLabel}</strong>
              </div>
            </div>
            <div class="feature-note">
              <span class="eyebrow">Lecture rapide</span>
              <p class="section-text">
                Ce panneau donne une synthese immediate de l activite du club, utile pour la prise de decision quotidienne.
              </p>
            </div>
          </div>
          <div class="dashboard-visual">
            <div class="dashboard-visual-card dashboard-media-card">
              <img src="${ASSETS.gymDumbbells}" alt="" class="dashboard-image dashboard-photo" />
            </div>
            <div class="dashboard-visual-list">
              <span>${icon("users")}Suivi des membres en temps reel</span>
              <span>${icon("wallet")}Controle des paiements</span>
              <span>${icon("calendar")}Optimisation des cours</span>
            </div>
            <a class="ghost-btn wide-btn" href="#/clubs">Trouver un club</a>
          </div>
        </div>
      </article>

      <article class="panel">
        ${sectionHeader("Activite du jour", "Flux operationnel", "Actions prioritaires du dashboard.")}
        <ul class="timeline">
          <li>Ouverture automatique du club et synchronisation des acces</li>
          <li>Suivi des renouvellements expirant sous 3 jours</li>
          <li>Verification des encaissements en attente</li>
          <li>Controle d occupation des cours collectifs</li>
        </ul>
      </article>

      <article class="panel">
        ${sectionHeader("Analyse", "Repartition des abonnements", "Lecture rapide du portefeuille membres par formule.")}
        <div class="mix-list">
          ${planMix
            .map(
              (item) => `
                <div class="mix-row">
                  <div class="mix-meta">
                    <strong>${item.label}</strong>
                    <span>${item.count} membres</span>
                  </div>
                  <div class="mix-bar">
                    <span style="width:${item.percentage}%"></span>
                  </div>
                  <em>${item.percentage}%</em>
                </div>
              `
            )
            .join("")}
        </div>
      </article>

      <article class="panel">
        ${sectionHeader("Planning live", "Capacite des cours", "Visualisation des sessions les plus chargees.")}
        <div class="capacity-stack">
          ${state.classes
            .slice(0, 4)
            .map(
              (item) => `
                <div class="capacity-card">
                  <div class="capacity-top">
                    <strong>${item.title}</strong>
                    <span>${item.attendees}/${item.capacity}</span>
                  </div>
                  <div class="capacity-bar">
                    <span style="width:${Math.min(100, Math.round((item.attendees / item.capacity) * 100))}%"></span>
                  </div>
                  <small>${item.coach} · ${item.time}</small>
                </div>
              `
            )
            .join("")}
        </div>
      </article>

      ${tableCard(
        "Monitoring",
        "Membres a suivre",
        "Suivi des objectifs, plans et regularite.",
        ["Nom", "Objectif", "Formule", "Presence", "Statut"],
        state.members,
        (row) => `
          <span>${row.name}</span>
          <span>${row.goal}</span>
          <span>${row.plan}</span>
          <span>${row.attendance}</span>
          <span class="status-pill ${row.status === "Actif" ? "ok" : "warn"}">${row.status}</span>
        `
      )}

      <article class="panel">
        ${sectionHeader("Audit", "Journal recent", "Dernieres actions tracees dans le systeme.")}
        <ul class="timeline">
          ${state.securityLogs.slice(0, 5).map((item) => `<li>${item}</li>`).join("")}
        </ul>
      </article>

      <article class="panel wide">
        ${sectionHeader("Actions rapides", "Centre de pilotage", "Blocs prioritaires pour l administration quotidienne.")}
        <div class="action-grid">
          ${quickActionCard("Renouvellements", "Verifier les membres qui approchent de l expiration.", "12 dossiers a verifier")}
          ${quickActionCard("Encaissements", "Suivre les paiements en attente et les retards.", `${state.payments.filter((item) => item.status !== "Paye").length} paiements en attente`)}
          ${quickActionCard("Cours pleins", "Identifier les sessions a forte demande.", `${state.classes.filter((item) => item.attendees >= item.capacity).length} cours complets`)}
          ${quickActionCard("Recommandations IA", "Generer des programmes personnalises par objectif.", `${state.recommendations.length} suggestions actives`)}
        </div>
      </article>

      <article class="panel wide">
        ${sectionHeader("Engagement", "Challenges sportifs", "Defis collectifs pour stimuler la regularite, la motivation et la fidelisation des membres.")}
        <div class="challenge-grid">
          ${state.challenges
            .slice(0, 3)
            .map((challenge) =>
              challengeCard(
                challenge.title,
                challenge.category,
                challenge.target,
                challenge.reward,
                challenge.participants,
                challenge.status,
                challenge.period
              )
            )
            .join("")}
        </div>
        <div class="clubs-actions">
          <a class="primary-btn" href="#/challenges">Voir tous les challenges</a>
          <span class="inline-note">${activeChallenges.length} challenges actifs en cours</span>
        </div>
      </article>

      <article class="panel wide">
        ${sectionHeader("Offres", "Abonnements a mettre en avant", "Presentation commerciale inspiree des clubs premium avec differents niveaux d engagement.")}
        <div class="offers-grid">
          ${state.offers.map((offer) => offerCard(offer.title, offer.priceLabel, offer.subtitle, offer.perks)).join("")}
        </div>
      </article>

      <article class="panel wide">
        ${sectionHeader("Concepts", "Espaces et services inspires des clubs premium", "Presentation de zones et services qui enrichissent l experience membre.")}
        <div class="concept-grid">
          ${conceptCard("Burning Park", "Zone cardio intense orientee depense calorique et endurance.", "pulse")}
          ${conceptCard("Fight Park", "Espace inspiration sports de combat et conditioning.", "shield")}
          ${conceptCard("Cycle Park", "Zone bike et seances rythmees a forte energie.", "calendar")}
          ${conceptCard("Water Station", "Hydratation et confort pour le parcours entrainement.", "wallet")}
          ${conceptCard("Boditrax", "Suivi des mesures et lecture de la composition corporelle.", "users")}
          ${conceptCard("Hydromassage", "Recuperation et detente apres les seances.", "spark")}
        </div>
      </article>

      <article class="panel wide">
        ${sectionHeader("Activites", "Offre sportive mise en avant", "Axes principaux a communiquer dans un club moderne inspire des grandes enseignes.")}
        <div class="activity-grid">
          ${activityCard("Musculation", "Machines, charges libres et progression force.", "users")}
          ${activityCard("Cardio Training", "Tapis, velos, rameurs et endurance.", "pulse")}
          ${activityCard("Cross Training", "Seances fonctionnelles et intensives.", "shield")}
          ${activityCard("Cours collectifs", "Experience de groupe encadree par coach.", "calendar")}
        </div>
      </article>

      <article class="panel wide">
        ${sectionHeader("Reseau", "Exemple de clubs a mettre en avant", "Presentation d un reseau multi-sites pour renforcer l image de marque du projet.")}
        <div class="clubs-grid">
          ${state.clubs.map((club) => clubCityCard(club.city, club.address, club.hours)).join("")}
        </div>
        <div class="clubs-actions">
          <a class="primary-btn" href="#/clubs">Trouver un club</a>
        </div>
      </article>

      <article class="panel wide">
        ${sectionHeader("Actualites", "Blog et contenu communautaire", "Exemples d articles et d actualites a afficher pour dynamiser la marque du club.")}
        <div class="blog-grid">
          ${state.blogPosts.map((post) => blogCard(post.title, post.excerpt, post.ctaLabel)).join("")}
        </div>
      </article>

      <article class="panel wide qr-panel">
        ${sectionHeader("Acces mobile", "Partager le site par QR code", "Permettre une ouverture rapide du site sur telephone apres un scan.")}
        <div class="qr-dashboard-layout">
          <div class="qr-dashboard-copy">
            <p class="section-text">
              Utilise la page QR pour generer automatiquement un code, le telecharger et l ouvrir
              rapidement sur un appareil mobile.
            </p>
            <div class="intro-banner-pills">
              <span class="hero-pill">${icon("spark")}Scan rapide</span>
              <span class="hero-pill">${icon("check")}Ouverture directe</span>
            </div>
            <div class="clubs-actions">
              <a class="primary-btn" href="./site-qr.html">Ouvrir le QR du site</a>
            </div>
          </div>
          <div class="qr-dashboard-card">
            <img
              src="https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=http%3A%2F%2F20.31.0.56%3A5500%2Findex.html"
              alt="QR code du site"
              class="qr-dashboard-image"
            />
          </div>
        </div>
      </article>
    </section>
  `;
}

function renderClubsPage() {
  return `
    <section class="panel-grid">
      <article class="panel wide intro-banner clubs-banner">
        <div>
          <p class="eyebrow">Module clubs</p>
          <h3>Trouver un club et valoriser le reseau</h3>
          <p class="section-text">
            Cette page permet de presenter les implantations du reseau, les horaires et les avantages d un acces multi-clubs.
          </p>
        </div>
        <div class="intro-banner-pills">
          <span class="hero-pill">${icon("calendar")}6h - 23h</span>
          <span class="hero-pill">${icon("check")}7j/7</span>
          <span class="hero-pill">${icon("layers")}Acces national</span>
        </div>
      </article>

      <article class="panel wide media-strip clubs-media-strip">
        <div class="media-copy">
          <p class="eyebrow">Experience multi-sites</p>
          <h3>Des clubs accessibles et homogenes</h3>
          <p class="section-text">
            Chaque implantation peut proposer les memes standards de qualite, d equipement et de services pour renforcer la coherence de la marque.
          </p>
        </div>
        <div class="media-art" aria-hidden="true">
          <img src="${ASSETS.gymDumbbells}" alt="" class="section-image dashboard-photo" />
        </div>
      </article>

      <article class="panel wide">
        ${sectionHeader("Reseau national", "Clubs disponibles", "Exemple de presentation d un reseau de clubs consultable depuis la plateforme.")}
        <div class="clubs-grid">
          ${state.clubs.map((club) => clubCityCard(club.city, club.address, club.hours)).join("")}
        </div>
      </article>

      <article class="panel">
        ${sectionHeader("Avantages", "Pourquoi mettre en avant les clubs", "Une page clubs renforce la projection commerciale et l experience membre.")}
        <div class="cards-grid compact-grid">
          ${metricInfoCard("Acces multiclub", "Oui", "Mobilite entre plusieurs implantations")}
          ${metricInfoCard("Amplitude horaire", "6h - 23h", "Usage etendu pour tous les profils")}
          ${metricInfoCard("Ouverture", "7j/7", "Disponibilite continue")}
        </div>
      </article>

      <article class="panel">
        ${sectionHeader("Action", "Trouver un club proche", "Exemple de parcours simple pour guider un futur adherent vers le club adapte.")}
        <div class="club-search-card">
          <input type="text" placeholder="Exemple: Rabat, Casablanca, Sale..." />
          <button class="primary-btn" type="button">Rechercher</button>
        </div>
      </article>
    </section>
  `;
}

function renderChallengesPage() {
  const activeCount = state.challenges.filter((item) => item.status === "Actif").length;
  const totalParticipants = state.challenges.reduce((sum, item) => sum + Number(item.participants || 0), 0);
  return `
    <section class="panel-grid">
      <article class="panel wide intro-banner challenges-banner">
        <div>
          <p class="eyebrow">Module challenges</p>
          <h3>Defis sportifs pour activer la motivation des membres</h3>
          <p class="section-text">
            Ce module permet de lancer des campagnes d engagement autour d objectifs clairs, de recompenses
            et d un suivi collectif visible par l equipe du club.
          </p>
        </div>
        <div class="intro-banner-pills">
          <span class="hero-pill">${icon("trophy")}Defis</span>
          <span class="hero-pill">${icon("users")}Participation</span>
          <span class="hero-pill success">${icon("check")}${activeCount} actifs</span>
        </div>
      </article>

      <article class="panel wide">
        ${sectionHeader("Engagement", "Pourquoi integrer les challenges", "Les defis renforcent la regularite, l animation communautaire et la retention.")}
        <div class="cards-grid compact-grid">
          ${metricInfoCard("Challenges actifs", activeCount, "Campagnes actuellement ouvertes")}
          ${metricInfoCard("Participants", totalParticipants, "Volume cumule de participation")}
          ${metricInfoCard("Recompenses", state.challenges.length, "Experiences et bonus associes")}
        </div>
      </article>

      ${formCard(
        "Lancer un challenge",
        "Creation rapide d un nouveau defi sportif a suivre depuis le club.",
        `
          <form class="form-grid" data-form="challenge">
            ${field("Titre", `<input name="title" placeholder="Spring Shape Challenge" required />`)}
            ${field("Categorie", `<input name="category" placeholder="Motivation" required />`)}
            ${field("Objectif", `<input name="target" placeholder="10 seances en 21 jours" required />`, true)}
            ${field("Recompense", `<input name="reward" placeholder="Coaching offert" required />`)}
            ${field("Participants", `<input name="participants" type="number" min="0" placeholder="20" required />`)}
            ${field(
              "Statut",
              `
                <select name="status">
                  <option>Actif</option>
                  <option>Planifie</option>
                  <option>Termine</option>
                </select>
              `
            )}
            ${field("Periode", `<input name="period" placeholder="10 avr - 01 mai" required />`, true)}
            <p class="form-helper full">
              Idee utile: lier ce module a des recompenses, des badges ou des relances automatiques.
            </p>
            <button class="primary-btn" type="submit">Creer le challenge</button>
          </form>
        `
      )}

      <article class="panel wide">
        ${sectionHeader("Defis en cours", "Challenges du club", "Vue de synthese pour l administration, les coachs et l animation commerciale.")}
        <div class="challenge-grid">
          ${state.challenges
            .map((challenge) =>
              challengeCard(
                challenge.title,
                challenge.category,
                challenge.target,
                challenge.reward,
                challenge.participants,
                challenge.status,
                challenge.period
              )
            )
            .join("")}
        </div>
      </article>

      ${tableCard(
        "Suivi",
        "Vue detaillee des challenges",
        "Lecture tabulaire des objectifs, recompenses et niveau de participation.",
        ["Challenge", "Categorie", "Objectif", "Participants", "Statut"],
        state.challenges,
        (row) => `
          <span>${row.title}</span>
          <span>${row.category}</span>
          <span>${row.target}</span>
          <span>${row.participants}</span>
          <span class="status-pill ${getChallengeStatusClass(row.status)}">${row.status}</span>
        `
      )}

      <article class="panel wide">
        ${sectionHeader("Idees utiles", "Extensions possibles du module", "Pistes simples a presenter comme valeur ajoutee de la plateforme.")}
        <div class="ideas-grid">
          ${ideaCard("Badges de progression", "Attribuer automatiquement des badges aux membres qui franchissent certains seuils d assiduite.")}
          ${ideaCard("Classement hebdomadaire", "Afficher les clubs, coachs ou membres les plus actifs sur une periode donnee.")}
          ${ideaCard("Relances automatiques", "Envoyer une relance quand un participant n a pas avance sur son objectif de challenge.")}
        </div>
      </article>
    </section>
  `;
}

function renderMembersPage() {
  const activeMembers = state.members.filter((item) => item.status === "Actif").length;
  return `
    <section class="panel-grid">
      <article class="panel wide intro-banner">
        <div>
          <p class="eyebrow">Module membres</p>
          <h3>Centralisation du parcours adherent</h3>
          <p class="section-text">
            Cette interface simplifie l inscription, le suivi des objectifs et la relance des renouvellements.
          </p>
        </div>
        <div class="intro-banner-pills">
          <span class="hero-pill">Accueil</span>
          <span class="hero-pill">${icon("users")}Suivi</span>
          <span class="hero-pill">${icon("spark")}Fidelisation</span>
        </div>
      </article>

      <article class="panel wide media-strip">
        <div class="media-copy">
          <p class="eyebrow">Illustration module membres</p>
          <h3>Une vue claire du parcours adherent</h3>
          <p class="section-text">
            L objectif est de visualiser facilement l inscription, les objectifs et la regularite de chaque membre.
          </p>
        </div>
        <div class="media-art" aria-hidden="true">
          <img src="${ASSETS.members}" alt="" class="section-image members-image" />
        </div>
      </article>

      ${formCard(
        "Ajouter un membre",
        "Formulaire de creation d un nouveau membre.",
        `
          <form class="form-grid" data-form="member">
            ${field("Nom complet", `<input name="name" placeholder="Imane Alaoui" required />`)}
            ${field("Objectif", `<input name="goal" placeholder="Perte de poids" required />`)}
            ${field(
              "Formule",
              `
                <select name="plan">
                  <option>Standard</option>
                  <option selected>Premium</option>
                  <option>Elite</option>
                </select>
              `,
              true
            )}
            <button class="primary-btn" type="submit">Creer le membre</button>
          </form>
        `
      )}

      <article class="panel">
        ${sectionHeader("Synthese", "Vue adherents", "Lecture rapide des membres et de leur regularite.")}
        <div class="cards-grid compact-grid">
          ${metricInfoCard("Total adherents", state.members.length, "Base globale")}
          ${metricInfoCard("Actifs", activeMembers, "Membres engages")}
          ${metricInfoCard("Renouvellements", state.members.filter((item) => item.status === "Renouvellement").length, "A relancer")}
        </div>
      </article>

      ${tableCard(
        "Gestion",
        "Base membres",
        "Liste des adherents avec statut et attendance.",
        ["Nom", "Objectif", "Formule", "Presence", "Statut"],
        state.members,
        (row) => `
          <span>${row.name}</span>
          <span>${row.goal}</span>
          <span>${row.plan}</span>
          <span>${row.attendance}</span>
          <span class="status-pill ${row.status === "Actif" ? "ok" : "warn"}">${row.status}</span>
        `
      )}
    </section>
  `;
}

function renderSubscriptionsPage() {
  const averagePrice = Math.round(
    state.subscriptions.reduce((sum, item) => sum + Number(item.price), 0) / state.subscriptions.length
  );
  return `
    <section class="panel-grid">
      <article class="panel wide intro-banner subscriptions-banner">
        <div>
          <p class="eyebrow">Module abonnements</p>
          <h3>Gestion des offres et des formules du club</h3>
          <p class="section-text">
            Ce module permet de structurer l offre commerciale et de suivre la repartition des membres par formule.
          </p>
        </div>
        <div class="intro-banner-pills">
          <span class="hero-pill">${icon("layers")}Catalogue</span>
          <span class="hero-pill">${icon("wallet")}Tarification</span>
          <span class="hero-pill">${icon("users")}Adherents</span>
        </div>
      </article>

      <article class="panel wide media-strip">
        <div class="media-copy">
          <p class="eyebrow">Illustration abonnements</p>
          <h3>Une lecture commerciale plus claire</h3>
          <p class="section-text">
            L interface aide a comparer les offres et a mieux positionner les abonnements selon le public cible.
          </p>
        </div>
        <div class="media-art" aria-hidden="true">
          <img src="${ASSETS.subscriptions}" alt="" class="section-image subscriptions-image" />
        </div>
      </article>

      ${formCard(
        "Creer une formule",
        "Mock CRUD des abonnements commercialises.",
        `
          <form class="form-grid" data-form="subscription">
            ${field("Titre", `<input name="title" placeholder="Premium Plus" required />`)}
            ${field("Prix MAD", `<input name="price" type="number" min="0" placeholder="599" required />`)}
            ${field("Nombre adherents", `<input name="members" type="number" min="0" placeholder="40" required />`)}
            ${field("Avantages", `<textarea name="perks" rows="3" placeholder="Salle + cours + IA" required></textarea>`, true)}
            <button class="primary-btn" type="submit">Ajouter la formule</button>
          </form>
        `
      )}

      <article class="panel">
        ${sectionHeader("Positionnement", "Lecture commerciale", "Aide visuelle pour analyser les formules du club.")}
        <div class="cards-grid compact-grid">
          ${metricInfoCard("Nombre de formules", state.subscriptions.length, "Catalogue actif")}
          ${metricInfoCard("Prix moyen", `${averagePrice} MAD`, "Repere commercial")}
          ${metricInfoCard(
            "Base membres",
            state.subscriptions.reduce((sum, item) => sum + Number(item.members), 0),
            "Volume cumule"
          )}
        </div>
      </article>

      ${tableCard(
        "Commercial",
        "Catalogue abonnements",
        "Catalogue des offres disponibles pour les adherents.",
        ["Formule", "Prix", "Avantages", "Adherents"],
        state.subscriptions,
        (row) => `
          <span>${row.title}</span>
          <span>${row.price} MAD</span>
          <span>${row.perks}</span>
          <span>${row.members}</span>
        `
      )}
    </section>
  `;
}

function renderPaymentsPage() {
  const pending = state.payments.filter((item) => item.status !== "Paye").length;
  const linkedCards = state.payments.filter((item) => item.linkedCard).length;
  return `
    <section class="panel-grid">
      <article class="panel wide intro-banner finance-banner">
        <div>
          <p class="eyebrow">Module finance</p>
          <h3>Suivi des encaissements et des paiements</h3>
          <p class="section-text">
            Le module financier aide la reception et l administration a visualiser les transactions et les retards.
          </p>
        </div>
        <div class="intro-banner-pills">
          <span class="hero-pill">Caisse</span>
          <span class="hero-pill warning">${icon("alert")}${pending} en attente</span>
          <span class="hero-pill success">${icon("check")}${state.payments.length - pending} confirmes</span>
        </div>
      </article>

      <article class="panel wide media-strip finance-media-strip">
        <div class="media-copy">
          <p class="eyebrow">Illustration paiements</p>
          <h3>Suivi visuel des encaissements</h3>
          <p class="section-text">
            Le tableau financier met en avant les flux de paiement, les retards et la situation globale de caisse.
          </p>
        </div>
        <div class="media-art" aria-hidden="true">
          <img src="${ASSETS.payments}" alt="" class="section-image payments-image" />
        </div>
      </article>

      ${formCard(
        "Enregistrer un paiement",
        "Mock CRUD pour reception et administration.",
        `
          <form class="form-grid" data-form="payment">
            ${field("Membre", `<input name="member" placeholder="Sara El Idrissi" required />`)}
            ${field("Montant", `<input name="amount" type="number" min="0" placeholder="499" required />`)}
            ${field(
              "Methode",
              `
                <select name="method">
                  <option>Carte bancaire</option>
                  <option>Especes</option>
                  <option>Virement</option>
                </select>
              `
            )}
            ${field(
              "Type de carte",
              `
                <select name="cardBrand">
                  <option value="">Aucune</option>
                  <option>Visa</option>
                  <option>Mastercard</option>
                  <option>CMI</option>
                  <option>American Express</option>
                </select>
              `
            )}
            ${field("4 derniers chiffres", `<input name="cardLast4" inputmode="numeric" maxlength="4" placeholder="4582" />`)}
            ${field(
              "Carte liee",
              `
                <select name="linkedCard">
                  <option value="true">Oui, lier la carte</option>
                  <option value="false">Non, ne pas lier</option>
                </select>
              `
            )}
            ${field(
              "Statut",
              `
                <select name="status">
                  <option>Paye</option>
                  <option>En attente</option>
                </select>
              `,
              true
            )}
            <p class="form-helper full">
              Tu peux associer le paiement a une carte bancaire precise, par exemple Visa ou Mastercard.
            </p>
            <button class="primary-btn" type="submit">Ajouter le paiement</button>
          </form>
        `
      )}

      <article class="panel">
        ${sectionHeader("Finance", "Vue encaissements", "Resume immediat de la situation de caisse.")}
        <div class="cards-grid compact-grid">
          ${metricInfoCard("Transactions", state.payments.length, "Volume total")}
          ${metricInfoCard("En attente", pending, "A regulariser")}
          ${metricInfoCard("Cartes liees", linkedCards, "Paiements rattaches a une carte")}
          ${metricInfoCard(
            "Encaissement",
            `${state.payments.reduce((sum, item) => sum + Number(item.amount), 0)} MAD`,
            "Montant brut"
          )}
        </div>
      </article>

      ${tableCard(
        "Finance",
        "Historique paiements",
        "Suivi de la caisse, des paiements et des relances.",
        ["Membre", "Montant", "Methode", "Carte liee", "Statut"],
        state.payments,
        (row) => `
          <span>${row.member}</span>
          <span>${row.amount} MAD</span>
          <span>${renderPaymentMethod(row)}</span>
          <span>${renderLinkedCard(row)}</span>
          <span class="status-pill ${row.status === "Paye" ? "ok" : "warn"}">${row.status}</span>
        `
      )}
    </section>
  `;
}

function renderClassesPage() {
  return `
    <section class="panel-grid">
      <article class="panel wide intro-banner classes-banner">
        <div>
          <p class="eyebrow">Module cours</p>
          <h3>Organisation et occupation des seances</h3>
          <p class="section-text">
            Le planning des cours permet de suivre la capacite, les horaires et la charge des sessions collectives.
          </p>
        </div>
        <div class="intro-banner-pills">
          <span class="hero-pill">${icon("calendar")}Planning</span>
          <span class="hero-pill">${icon("pulse")}Occupation</span>
          <span class="hero-pill">${icon("users")}Participants</span>
        </div>
      </article>

      <article class="panel wide media-strip">
        <div class="media-copy">
          <p class="eyebrow">Illustration cours</p>
          <h3>Visualiser rapidement les seances</h3>
          <p class="section-text">
            Cette representation facilite l identification des cours complets et l optimisation de la programmation.
          </p>
        </div>
        <div class="media-art" aria-hidden="true">
          <img src="${ASSETS.classes}" alt="" class="section-image classes-image" />
        </div>
      </article>

      ${formCard(
        "Planifier un cours",
        "Creation d une seance avec capacite et horaire.",
        `
          <form class="form-grid" data-form="class">
            ${field("Intitule", `<input name="title" placeholder="Cross Force" required />`)}
            ${field("Coach", `<input name="coach" placeholder="Coach Lina" required />`)}
            ${field("Inscrits", `<input name="attendees" type="number" min="0" placeholder="10" required />`)}
            ${field("Capacite", `<input name="capacity" type="number" min="1" placeholder="20" required />`)}
            ${field("Horaire", `<input name="time" placeholder="17:00 - 18:00" required />`, true)}
            <button class="primary-btn" type="submit">Ajouter le cours</button>
          </form>
        `
      )}

      <article class="panel">
        ${sectionHeader("Sessions", "Occupation des cours", "Etat actuel des places reservees.")}
        <div class="capacity-stack">
          ${state.classes
            .map(
              (item) => `
                <div class="capacity-card">
                  <div class="capacity-top">
                    <strong>${item.title}</strong>
                    <span>${item.attendees}/${item.capacity}</span>
                  </div>
                  <div class="capacity-bar">
                    <span style="width:${Math.min(100, Math.round((item.attendees / item.capacity) * 100))}%"></span>
                  </div>
                  <small>${item.coach} · ${item.time}</small>
                </div>
              `
            )
            .join("")}
        </div>
      </article>

      ${tableCard(
        "Planning",
        "Cours collectifs",
        "Vue rapide pour l administration et les coachs.",
        ["Cours", "Coach", "Participants", "Horaire"],
        state.classes,
        (row) => `
          <span>${row.title}</span>
          <span>${row.coach}</span>
          <span>${row.attendees}/${row.capacity}</span>
          <span>${row.time}</span>
        `
      )}
    </section>
  `;
}

function renderCoachesPage() {
  return `
    <section class="panel-grid">
      <article class="panel wide intro-banner coaches-banner">
        <div>
          <p class="eyebrow">Module coachs</p>
          <h3>Presentation de l equipe sportive</h3>
          <p class="section-text">
            Le club peut mettre en avant les specialites, la charge de travail et les profils de ses coachs.
          </p>
        </div>
        <div class="intro-banner-pills">
          <span class="hero-pill">${icon("pulse")}Encadrement</span>
          <span class="hero-pill">${icon("users")}Equipe</span>
          <span class="hero-pill">${icon("calendar")}Planning</span>
        </div>
      </article>

      <article class="panel wide media-strip">
        <div class="media-copy">
          <p class="eyebrow">Illustration coachs</p>
          <h3>Une vision claire des ressources humaines</h3>
          <p class="section-text">
            Cette section peut evoluer vers la gestion RH, la disponibilite et l affectation des coachs aux cours.
          </p>
        </div>
        <div class="media-art" aria-hidden="true">
          <img src="${ASSETS.fitnessQuote}" alt="" class="section-image coaches-photo" />
        </div>
      </article>

      <article class="panel wide">
        ${sectionHeader("Equipe sportive", "Coachs et specialites", "Base visuelle pour une future gestion RH ou planning.")}
        <div class="cards-grid coach-grid">
          ${state.coaches
            .map(
              (coach) => `
                <article class="info-card coach-card">
                  <div class="coach-avatar">${coach.name.split(" ").slice(-1)[0].slice(0, 2).toUpperCase()}</div>
                  <h3>${coach.name}</h3>
                  <p class="card-text">${coach.specialty}</p>
                  <strong>${coach.load}</strong>
                </article>
              `
            )
            .join("")}
        </div>
      </article>
    </section>
  `;
}

function renderAiPage() {
  const topConfidence = state.recommendations[0]?.confidence || "96%";
  return `
    <section class="panel-grid">
      <article class="panel wide intro-banner ai-banner">
        <div>
          <p class="eyebrow">Module intelligence artificielle</p>
          <h3>Assistant intelligent pour recommandations sportives</h3>
          <p class="section-text">
            Ce module transforme les donnees membres en propositions d entrainement, de recuperation
            et de suivi personnalise pour ameliorer l accompagnement au sein du club.
          </p>
        </div>
        <div class="intro-banner-pills">
          <span class="hero-pill">${icon("spark")}Recommandation</span>
          <span class="hero-pill">${icon("users")}Personnalisation</span>
          <span class="hero-pill success">${icon("check")}Confiance ${topConfidence}</span>
        </div>
      </article>

      <article class="panel">
        ${sectionHeader("Intelligence artificielle", "Moteur de recommandation", "Module intelligent pour l aide a la decision et la personnalisation.", "AI Engine")}
        <div class="ai-overview">
          <div class="info-card">
            <strong>${icon("users")}Input</strong>
            <p class="card-text">Objectif sportif, niveau, historique et frequence d entrainement.</p>
          </div>
          <div class="info-card">
            <strong>${icon("spark")}Output</strong>
            <p class="card-text">Programme personnalise, recuperation, regularite et nutrition.</p>
          </div>
          <div class="info-card ai-highlight">
            <strong>${icon("pulse")}Signal</strong>
            <p class="card-text">Lecture prioritaire des habitudes et de la progression des membres.</p>
          </div>
        </div>

        <div class="ai-pipeline">
          <article class="pipeline-step">
            <span class="pipeline-index">01</span>
            <strong>Collecte</strong>
            <p class="card-text">Recuperation des donnees membres, objectifs et regularite.</p>
          </article>
          <article class="pipeline-step">
            <span class="pipeline-index">02</span>
            <strong>Analyse</strong>
            <p class="card-text">Evaluation du profil pour detecter les besoins prioritaires.</p>
          </article>
          <article class="pipeline-step">
            <span class="pipeline-index">03</span>
            <strong>Suggestion</strong>
            <p class="card-text">Generation d un plan adapte avec un niveau de confiance.</p>
          </article>
          <article class="pipeline-step">
            <span class="pipeline-index">04</span>
            <strong>Suivi</strong>
            <p class="card-text">Mesure de l adherence et ajustement progressif du programme.</p>
          </article>
        </div>
      </article>

      <article class="panel wide media-strip ai-media-strip">
        <div class="media-copy">
          <p class="eyebrow">Illustration IA</p>
          <h3>Assistant intelligent pour recommandations sportives</h3>
          <p class="section-text">
            La couche IA peut etre presentee comme un moteur d aide a la decision pour coachs et administration.
          </p>
        </div>
        <div class="media-art" aria-hidden="true">
          <img src="${ASSETS.ai}" alt="" class="section-image ai-image" />
        </div>
      </article>

      ${formCard(
        "Generer une suggestion",
        "Creation d une nouvelle suggestion intelligente pour un membre.",
        `
          <form class="form-grid" data-form="ai">
            ${field("Membre", `<input name="member" placeholder="Nom du membre" required />`)}
            ${field("Confiance", `<input name="confidence" placeholder="92%" required />`)}
            ${field("Recommendation", `<textarea name="recommendation" rows="4" placeholder="Programme propose" required></textarea>`, true)}
            <button class="primary-btn" type="submit">Ajouter la suggestion</button>
          </form>
        `
      )}

      <article class="panel">
        ${sectionHeader("Valeur metier", "Cas d usage intelligents", "Exemples d exploitation du module IA dans un club sportif.")}
        <div class="cards-grid compact-grid">
          ${metricInfoCard("Programme adapte", "Selon l objectif", "Perte de poids, masse, remise en forme")}
          ${metricInfoCard("Alertes motivation", "Faible regularite", "Detection des membres a relancer")}
          ${metricInfoCard("Charge coach", "Repartition smart", "Aide a mieux distribuer les suivis")}
        </div>
      </article>

      ${tableCard(
        "Sortie IA",
        "Suggestions actuelles",
        "Liste des suggestions generees pour accompagner les adherents.",
        ["Membre", "Recommendation", "Confiance"],
        state.recommendations,
        (row) => `
          <span>${row.member}</span>
          <span>${row.recommendation}</span>
          <span class="status-pill ok">${row.confidence}</span>
        `
      )}

      <article class="panel wide">
        ${sectionHeader("Idees d evolution", "Pistes d amelioration futures", "Fonctionnalites intelligentes que tu peux proposer comme evolutions du module.")}
        <div class="ideas-grid">
          ${ideaCard(
            "Prediction de desabonnement",
            "Identifier les membres a risque a partir des absences, paiements en retard et baisse de motivation."
          )}
          ${ideaCard(
            "Plan nutrition intelligent",
            "Suggester des habitudes alimentaires ou hydratation selon l objectif sportif et la charge d entrainement."
          )}
          ${ideaCard(
            "Assistant coach",
            "Aider le coach a preparer des seances types selon le niveau moyen des participants inscrits."
          )}
          ${ideaCard(
            "Recommandation de cours",
            "Proposer automatiquement les cours collectifs les plus adaptes au profil et aux disponibilites du membre."
          )}
          ${ideaCard(
            "Scoring de progression",
            "Afficher un score global combine entre assiduite, performance et respect du programme."
          )}
          ${ideaCard(
            "Chatbot club sportif",
            "Permettre au membre de poser des questions sur son programme, ses cours ou ses objectifs."
          )}
        </div>
      </article>
    </section>
  `;
}

function renderSecurityPage() {
  return `
    <section class="panel-grid">
      <article class="panel wide intro-banner security-banner">
        <div>
          <p class="eyebrow">Module securite</p>
          <h3>Controle des acces selon le profil utilisateur</h3>
          <p class="section-text">
            Chaque role accede uniquement aux fonctionnalites utiles a sa mission dans le club.
          </p>
        </div>
        <div class="intro-banner-pills">
          <span class="hero-pill">Administrateur</span>
          <span class="hero-pill">${icon("pulse")}Coach</span>
          <span class="hero-pill">${icon("wallet")}Receptionniste</span>
        </div>
      </article>

      <article class="panel wide media-strip security-media-strip">
        <div class="media-copy">
          <p class="eyebrow">Illustration securite</p>
          <h3>Protection des acces et controle par role</h3>
          <p class="section-text">
            La securite structure les permissions du systeme et garantit une consultation adaptee a chaque profil.
          </p>
        </div>
        <div class="media-art" aria-hidden="true">
          <img src="${ASSETS.security}" alt="" class="section-image security-image" />
        </div>
      </article>

      <article class="panel">
        ${sectionHeader("Access control", "Roles et permissions", "Structure pour la couche securite et journalisation.")}
        <div class="roles-grid">
          ${renderRoleCard("Administrateur", "Gestion complete du systeme", state.currentUser.role === "admin")}
          ${renderRoleCard("Coach", "Programmes et cours collectifs", state.currentUser.role === "coach")}
          ${renderRoleCard("Receptionniste", "Inscriptions, abonnements et paiements", state.currentUser.role === "reception")}
          ${renderRoleCard("Membre", "Consultation et inscription aux cours", false)}
        </div>
      </article>

      <article class="panel">
        ${sectionHeader("Confiance", "Etat de la plateforme", "Points de controle utiles au quotidien.")}
        <div class="cards-grid compact-grid">
          ${metricInfoCard("Profils actifs", 3, "Niveaux d acces")}
          ${metricInfoCard("Mode de session", state.currentUser.roleLabel, "Profil connecte")}
          ${metricInfoCard("Source donnees", state.apiConnected ? "Synchronisee" : "Locale", "Etat de synchronisation")}
        </div>
      </article>

      <article class="panel">
        ${sectionHeader("Tracing", "Logs recents", "Simulation de journalisation securisee.")}
        <ul class="timeline">
          ${state.securityLogs.map((item) => `<li>${item}</li>`).join("")}
        </ul>
      </article>
    </section>
  `;
}

function renderRoleCard(title, text, selected) {
  return `
    <div class="role-card ${selected ? "selected" : ""}">
      <span class="role-card-icon">${icon(getRoleIcon(getRoleKeyFromLabel(title)))}</span>
      <strong>${title}</strong>
      <span class="muted">${text}</span>
    </div>
  `;
}

function sectionHeader(eyebrow, title, text, badge = "") {
  return `
    <div class="panel-header">
      <div>
        <p class="eyebrow">${eyebrow}</p>
        <div class="panel-title-row">
          <h3>${title}</h3>
          ${badge ? `<span class="header-badge">${badge}</span>` : ""}
        </div>
      </div>
      <p class="section-text">${text}</p>
    </div>
  `;
}

function formCard(title, subtitle, content) {
  return `
    <article class="panel">
      ${sectionHeader("Action", title, subtitle)}
      ${content}
    </article>
  `;
}

function metricInfoCard(label, value, note) {
  return `
    <article class="info-card metric-card">
      <span class="metric-label">${icon(getMetricIcon(label))}${label}</span>
      <strong class="metric-value">${value}</strong>
      <small class="card-text">${note}</small>
    </article>
  `;
}

function quickActionCard(title, text, meta) {
  return `
    <article class="info-card action-card">
      <span class="eyebrow">Action rapide</span>
      <span class="action-card-icon">${icon(getQuickActionIcon(title))}</span>
      <h3>${title}</h3>
      <p class="card-text">${text}</p>
      <strong>${meta}</strong>
    </article>
  `;
}

function ideaCard(title, text) {
  return `
    <article class="info-card idea-card">
      <span class="idea-icon">${icon("spark")}</span>
      <h3>${title}</h3>
      <p class="card-text">${text}</p>
    </article>
  `;
}

function challengeCard(title, category, target, reward, participants, status, period) {
  return `
    <article class="info-card challenge-card">
      <div class="challenge-card-top">
        <span class="eyebrow">${category}</span>
        <span class="status-pill ${getChallengeStatusClass(status)}">${status}</span>
      </div>
      <h3>${title}</h3>
      <p class="card-text">${target}</p>
      <div class="challenge-meta-list">
        <span>${icon("gift")}Recompense: ${reward}</span>
        <span>${icon("users")}Participants: ${participants}</span>
        <span>${icon("calendar")}Periode: ${period}</span>
      </div>
    </article>
  `;
}

function conceptCard(title, text, iconName) {
  return `
    <article class="info-card concept-card">
      <span class="concept-icon">${icon(iconName)}</span>
      <h3>${title}</h3>
      <p class="card-text">${text}</p>
    </article>
  `;
}

function activityCard(title, text, iconName) {
  return `
    <article class="info-card activity-card">
      <span class="activity-icon">${icon(iconName)}</span>
      <h3>${title}</h3>
      <p class="card-text">${text}</p>
    </article>
  `;
}

function clubCityCard(city, address = "Acces simplifie", hours = "6h - 23h") {
  return `
    <article class="info-card club-city-card">
      <span class="eyebrow">Club</span>
      <h3>${city}</h3>
      <p class="card-text">${address}</p>
      <small class="card-text">${hours}</small>
    </article>
  `;
}

function offerCard(title, price, subtitle, perks) {
  return `
    <article class="info-card offer-card">
      <span class="eyebrow">Offre</span>
      <h3>${title}</h3>
      <strong class="offer-price">${price}</strong>
      <p class="card-text">${subtitle}</p>
      <ul class="offer-list">
        ${perks.map((perk) => `<li>${perk}</li>`).join("")}
      </ul>
      <a class="ghost-btn wide-btn" href="#/subscriptions">Voir plus</a>
    </article>
  `;
}

function blogCard(title, text, cta) {
  return `
    <article class="info-card blog-card">
      <span class="eyebrow">Actualite</span>
      <h3>${title}</h3>
      <p class="card-text">${text}</p>
      <a class="ghost-btn" href="#/dashboard">${cta}</a>
    </article>
  `;
}

function renderPaymentMethod(row) {
  if (row.method !== "Carte bancaire") {
    return row.method;
  }

  return `
    <span class="payment-method">
      <span class="card-brand-badge">${row.cardBrand || "Carte"}</span>
      <span class="card-method-text">${row.method}</span>
    </span>
  `;
}

function renderLinkedCard(row) {
  if (!row.linkedCard || row.method !== "Carte bancaire") {
    return '<span class="linked-card muted">Non liee</span>';
  }

  return `
    <span class="linked-card linked">
      ${row.cardBrand || "Carte"} ${row.cardLast4 ? `.... ${row.cardLast4}` : ""}
    </span>
  `;
}

function tableCard(eyebrow, title, text, columns, rows, rowTemplate) {
  return `
    <article class="panel wide">
      ${sectionHeader(eyebrow, title, text)}
      <div class="table">
        <div class="table-row table-head dynamic-table">
          ${columns.map((column) => `<span>${column}</span>`).join("")}
        </div>
        ${rows
          .map(
            (row) => `
              <div class="table-row dynamic-table">
                ${rowTemplate(row)}
              </div>
            `
          )
          .join("")}
      </div>
    </article>
  `;
}

function field(label, input, full = false) {
  return `<label class="field ${full ? "full" : ""}"><span>${label}</span>${input}</label>`;
}

function getNavIcon(key) {
  const icons = {
    dashboard: "dashboard",
    clubs: "layers",
    challenges: "trophy",
    members: "users",
    subscriptions: "layers",
    payments: "wallet",
    classes: "calendar",
    coaches: "pulse",
    ai: "spark",
    security: "shield",
  };
  return icons[key] || "dot";
}

function getRoleIcon(role) {
  const icons = {
    admin: "shield",
    coach: "pulse",
    reception: "wallet",
  };
  return icons[role] || "user";
}

function getRoleKeyFromLabel(label) {
  const normalized = String(label).toLowerCase();
  if (normalized.includes("admin")) return "admin";
  if (normalized.includes("coach")) return "coach";
  if (normalized.includes("reception")) return "reception";
  return "admin";
}

function getStatIcon(label) {
  if (label.includes("Membres")) return "users";
  if (label.includes("abonnements")) return "layers";
  if (label.includes("Paiements")) return "wallet";
  if (label.includes("Challenges")) return "trophy";
  if (label.includes("IA")) return "spark";
  if (label.includes("Cours")) return "calendar";
  return "dot";
}

function getMetricIcon(label) {
  if (label.includes("adherents") || label.includes("Actifs") || label.includes("Profils")) return "users";
  if (label.includes("Challenge") || label.includes("Recompenses")) return "trophy";
  if (label.includes("Prix") || label.includes("Encaissement") || label.includes("Transactions")) return "wallet";
  if (label.includes("Source")) return "link";
  if (label.includes("Mode")) return "shield";
  return "dot";
}

function getQuickActionIcon(title) {
  if (title.includes("Renouvel")) return "users";
  if (title.includes("Encaisse")) return "wallet";
  if (title.includes("Cours")) return "calendar";
  if (title.includes("IA")) return "spark";
  if (title.includes("Challenge")) return "trophy";
  return "dot";
}

function getChallengeStatusClass(status) {
  if (status === "Actif") return "ok";
  if (status === "Planifie") return "info";
  return "warn";
}

function icon(name) {
  const icons = {
    dashboard:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4h7v7H4zM13 4h7v4h-7zM13 10h7v10h-7zM4 13h7v7H4z"/></svg>',
    users:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16 11a4 4 0 1 0-3.999-4A4 4 0 0 0 16 11zm-8 1a4 4 0 1 0-4-4 4 4 0 0 0 4 4zm0 2c-3.314 0-6 1.567-6 3.5V20h12v-2.5C14 15.567 11.314 14 8 14zm8-1c-1.363 0-2.63.266-3.704.72C13.92 14.63 15 15.93 15 17.5V20h7v-1.5c0-1.933-2.686-3.5-6-3.5z"/></svg>',
    wallet:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 7.5A2.5 2.5 0 0 1 5.5 5H19a2 2 0 0 1 2 2v1h-2V7H5.5a.5.5 0 0 0 0 1H21v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zm14 5.5a1.5 1.5 0 1 0 1.5-1.5A1.5 1.5 0 0 0 17 13z"/></svg>',
    calendar:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 2h2v3H7zm8 0h2v3h-2zM4 5h16a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2zm0 6v9h16v-9z"/></svg>',
    pulse:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 13h4l2-4 4 8 2-4h6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    spark:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 2 1.9 5.1L19 9l-5.1 1.9L12 16l-1.9-5.1L5 9l5.1-1.9zM19 15l.95 2.05L22 18l-2.05.95L19 21l-.95-2.05L16 18l2.05-.95zM5 15l.95 2.05L8 18l-2.05.95L5 21l-.95-2.05L2 18l2.05-.95z"/></svg>',
    shield:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2 4 5v6c0 5.25 3.4 10.15 8 11 4.6-.85 8-5.75 8-11V5z"/></svg>',
    link:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10.6 13.4a1 1 0 0 0 1.4 1.4l4-4a3 3 0 1 0-4.2-4.2l-1.2 1.2a1 1 0 1 0 1.4 1.4l1.2-1.2a1 1 0 1 1 1.4 1.4zm2.8-2.8a1 1 0 0 0-1.4-1.4l-4 4a3 3 0 0 0 4.2 4.2l1.2-1.2a1 1 0 1 0-1.4-1.4l-1.2 1.2a1 1 0 1 1-1.4-1.4z"/></svg>',
    user:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 12a5 5 0 1 0-5-5 5 5 0 0 0 5 5zm0 2c-4.418 0-8 2.015-8 4.5V21h16v-2.5C20 16.015 16.418 14 12 14z"/></svg>',
    alert:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 2 21h20L12 3zm1 14h-2v-2h2zm0-4h-2v-4h2z"/></svg>',
    check:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 16.2-3.5-3.5L4 14.2l5 5 11-11-1.5-1.4z"/></svg>',
    layers:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 3 9 5-9 5-9-5zm-9 9 9 5 9-5v4l-9 5-9-5zm0 6 9 5 9-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>',
    trophy:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4V2h10v2h3v3a5 5 0 0 1-5 5h-.1A5.98 5.98 0 0 1 13 14.9V18h3v2H8v-2h3v-3.1A5.98 5.98 0 0 1 9.1 12H9A5 5 0 0 1 4 7V4zm0 2H6v1a3 3 0 0 0 3 3h.3A6.03 6.03 0 0 1 7 6zm10 0a6.03 6.03 0 0 1-2.3 4H15a3 3 0 0 0 3-3V6z"/></svg>',
    gift:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 7h-2.2A3 3 0 0 0 12 5a3 3 0 0 0-5.8 2H4a1 1 0 0 0-1 1v3h8V8h2v3h8V8a1 1 0 0 0-1-1zM5 13h6v8H6a1 1 0 0 1-1-1zm8 0h6v7a1 1 0 0 1-1 1h-5zm-1-6a1 1 0 1 1 1-1 1 1 0 0 1-1 1zm-4 0a1 1 0 1 1 1-1 1 1 0 0 1-1 1z"/></svg>',
    dot:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/></svg>',
  };
  return `<span class="live-icon" aria-hidden="true">${icons[name] || icons.dot}</span>`;
}

function getRoute() {
  const hash = window.location.hash.replace(/^#\/?/, "");
  return hash || "dashboard";
}

function handleClick(event) {
  const trigger = event.target.closest("[data-action]");
  const action = trigger?.dataset.action;
  if (!action) {
    return;
  }

  if (action === "logout") {
    state.currentUser = null;
    state.loginError = "";
    localStorage.removeItem("clubflow-username");
    window.location.hash = "#/login";
    renderApp();
    return;
  }

  if (action === "select-role") {
    state.selectedRole = trigger.dataset.role || "admin";
    renderApp();
  }
}

async function handleSubmit(event) {
  const formName = event.target.dataset.form;
  if (!formName) {
    return;
  }

  event.preventDefault();
  const formData = new FormData(event.target);
  const entry = Object.fromEntries(formData.entries());

  if (formName === "login") {
    const username = String(entry.username || "").trim().toUpperCase();
    const password = String(entry.password || "").trim();
    const matchedUser = mockUsers.find(
      (user) => user.username.toUpperCase() === username && user.password === password
    );

    if (!matchedUser) {
      state.loginError = "Login ou mot de passe incorrect.";
      renderApp();
      return;
    }

    state.currentUser = matchedUser;
    state.loginError = "";
    localStorage.setItem("clubflow-username", matchedUser.username);
    window.location.hash = `#/${getDefaultRouteForRole(matchedUser.role)}`;
    renderApp();
    return;
  }

  if (formName === "member") {
    const item = {
      id: createId(),
      name: entry.name,
      goal: entry.goal,
      plan: entry.plan,
      attendance: "0%",
      status: "Actif",
    };
    state.members.unshift(item);
    pushLog(`Nouveau membre cree: ${item.name}`);
    renderApp();
    event.target.reset();
    await apiPost("/members/", {
      name: item.name,
      goal: item.goal,
      attendance: item.attendance,
      status: item.status,
      plan_name: item.plan,
    });
    return;
  }

  if (formName === "subscription") {
    const item = {
      id: createId(),
      title: entry.title,
      price: Number(entry.price),
      perks: entry.perks,
      members: Number(entry.members),
    };
    state.subscriptions.unshift(item);
    pushLog(`Nouvelle formule creee: ${item.title}`);
    renderApp();
    event.target.reset();
    await apiPost("/subscriptions/", {
      title: item.title,
      price: item.price,
      perks: item.perks,
      members_count: item.members,
    });
    return;
  }

  if (formName === "challenge") {
    const item = {
      id: createId(),
      title: entry.title,
      category: entry.category,
      target: entry.target,
      reward: entry.reward,
      participants: Number(entry.participants),
      status: entry.status,
      period: entry.period,
    };
    state.challenges.unshift(item);
    pushLog(`Challenge cree: ${item.title}`);
    renderApp();
    event.target.reset();
    await apiPost("/challenges/", {
      title: item.title,
      category: item.category,
      target: item.target,
      reward: item.reward,
      participants_count: item.participants,
      status: item.status,
      period_label: item.period,
    });
    return;
  }

  if (formName === "payment") {
    const normalizedMethod = entry.method || "Carte bancaire";
    const item = {
      id: createId(),
      member: entry.member,
      amount: Number(entry.amount),
      method: normalizedMethod,
      cardBrand: normalizedMethod === "Carte bancaire" ? entry.cardBrand : "",
      cardLast4: normalizedMethod === "Carte bancaire" ? String(entry.cardLast4 || "").slice(-4) : "",
      linkedCard: normalizedMethod === "Carte bancaire" ? entry.linkedCard === "true" : false,
      status: entry.status,
    };
    state.payments.unshift(item);
    pushLog(`Paiement enregistre: ${item.member}`);
    renderApp();
    event.target.reset();
    await apiPost("/payments/", {
      member_name: item.member,
      amount: item.amount,
      method: item.method,
      status: item.status,
    });
    return;
  }

  if (formName === "class") {
    const item = {
      id: createId(),
      title: entry.title,
      coach: entry.coach,
      attendees: Number(entry.attendees),
      capacity: Number(entry.capacity),
      time: entry.time,
    };
    state.classes.unshift(item);
    pushLog(`Cours ajoute: ${item.title}`);
    renderApp();
    event.target.reset();
    await apiPost("/classes/", {
      title: item.title,
      coach_name: item.coach,
      attendees: item.attendees,
      capacity: item.capacity,
      time: item.time,
    });
    return;
  }

  if (formName === "ai") {
    const item = {
      id: createId(),
      member: entry.member,
      recommendation: entry.recommendation,
      confidence: entry.confidence,
    };
    state.recommendations.unshift(item);
    pushLog(`Suggestion IA creee pour ${item.member}`);
    renderApp();
    event.target.reset();
    await apiPost("/recommendations/", {
      member_name: item.member,
      recommendation: item.recommendation,
      confidence: item.confidence,
    });
  }
}

function pushLog(message) {
  const stamp = new Date().toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" });
  state.securityLogs.unshift(`${stamp}  ${message}`);
  state.securityLogs = state.securityLogs.slice(0, 8);
}

async function apiGet(resource) {
  const response = await fetch(`${API_BASE_URL}${resource}`);
  if (!response.ok) {
    throw new Error(`GET failed for ${resource}`);
  }
  return response.json();
}

async function apiPost(resource, payload) {
  try {
    const response = await fetch(`${API_BASE_URL}${resource}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (!response.ok) {
      throw new Error(`POST failed for ${resource}`);
    }
    state.apiConnected = true;
  } catch {
    state.apiConnected = false;
  } finally {
    renderApp();
  }
}

function createId() {
  if (window.crypto && typeof window.crypto.randomUUID === "function") {
    return window.crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random()}`;
}

function getAllowedNavItems() {
  if (!state.currentUser) {
    return [];
  }

  const permissions = {
    admin: ["dashboard", "clubs", "challenges", "members", "subscriptions", "payments", "classes", "coaches", "ai", "security"],
    coach: ["dashboard", "clubs", "challenges", "classes", "coaches", "ai"],
    reception: ["dashboard", "clubs", "challenges", "members", "subscriptions", "payments", "classes"],
  };

  const allowedKeys = permissions[state.currentUser.role] || ["dashboard"];
  return navItems.filter((item) => allowedKeys.includes(item.key));
}

function getAllowedRoute(route) {
  if (!state.currentUser) {
    return "login";
  }

  const allowed = getAllowedNavItems().map((item) => item.key);
  if (!allowed.includes(route)) {
    return getDefaultRouteForRole(state.currentUser.role);
  }
  return route;
}

function getDefaultRouteForRole(role) {
  if (role === "coach") {
    return "classes";
  }
  if (role === "reception") {
    return "members";
  }
  return "dashboard";
}

function getRoleDescription(role) {
  if (role === "admin") {
    return "Acces complet au dashboard, membres, paiements, challenges, cours, IA et securite.";
  }
  if (role === "coach") {
    return "Acces aux cours, coachs, challenges, dashboard et recommandations IA.";
  }
  return "Acces aux membres, abonnements, paiements, challenges et organisation des cours.";
}

function getCapacityRate() {
  if (!state.classes.length) {
    return 0;
  }
  const totalAttendees = state.classes.reduce((sum, item) => sum + Number(item.attendees), 0);
  const totalCapacity = state.classes.reduce((sum, item) => sum + Number(item.capacity), 0);
  return Math.round((totalAttendees / totalCapacity) * 100);
}

function getPlanMix() {
  const counts = state.members.reduce((acc, member) => {
    acc[member.plan] = (acc[member.plan] || 0) + 1;
    return acc;
  }, {});
  const total = state.members.length || 1;
  return Object.entries(counts).map(([label, count]) => ({
    label,
    count,
    percentage: Math.round((count / total) * 100),
  }));
}
