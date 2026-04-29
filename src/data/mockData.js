export const navItems = [
  { id: "dashboard", label: "Dashboard", short: "DB" },
  { id: "members", label: "Membres", short: "MB" },
  { id: "subscriptions", label: "Abonnements", short: "AB" },
  { id: "payments", label: "Paiements", short: "PA" },
  { id: "classes", label: "Cours collectifs", short: "CR" },
  { id: "coaches", label: "Coachs", short: "CH" },
  { id: "ai", label: "Recommandations IA", short: "IA" },
  { id: "security", label: "Sécurité", short: "SC" }
];

export const stats = [
  {
    label: "Membres actifs",
    value: "248",
    delta: "+12%",
    detail: "32 nouvelles inscriptions ce mois"
  },
  {
    label: "Revenus mensuels",
    value: "84 500 MAD",
    delta: "+8.4%",
    detail: "Objectif atteint à 91%"
  },
  {
    label: "Taux de présence",
    value: "87%",
    delta: "+5 pts",
    detail: "Pic sur cardio et cross training"
  },
  {
    label: "Programmes IA générés",
    value: "56",
    delta: "+21%",
    detail: "Basés sur objectifs et historique"
  }
];

export const members = [
  {
    name: "Sara El Idrissi",
    goal: "Perte de poids",
    plan: "Premium",
    attendance: "92%",
    status: "Actif"
  },
  {
    name: "Youssef Amrani",
    goal: "Prise de masse",
    plan: "Musculation+",
    attendance: "76%",
    status: "Renouvellement"
  },
  {
    name: "Nour Bennis",
    goal: "Fitness général",
    plan: "Standard",
    attendance: "88%",
    status: "Actif"
  },
  {
    name: "Hamza Tazi",
    goal: "Préparation compétition",
    plan: "Elite",
    attendance: "95%",
    status: "VIP"
  }
];

export const subscriptions = [
  { title: "Standard", price: "299 MAD", perks: "Salle + accès libre", members: 104 },
  { title: "Premium", price: "499 MAD", perks: "Salle + cours + suivi coach", members: 86 },
  { title: "Elite", price: "899 MAD", perks: "Accès total + nutrition + IA", members: 32 }
];

export const payments = [
  { member: "Sara El Idrissi", amount: "499 MAD", method: "Carte", status: "Payé" },
  { member: "Youssef Amrani", amount: "299 MAD", method: "Espèces", status: "En attente" },
  { member: "Nour Bennis", amount: "499 MAD", method: "Virement", status: "Payé" },
  { member: "Hamza Tazi", amount: "899 MAD", method: "Carte", status: "Payé" }
];

export const classes = [
  { title: "HIIT Morning", coach: "Coach Lina", seats: "18/20", time: "08:00 - 09:00" },
  { title: "Yoga Balance", coach: "Coach Salma", seats: "12/15", time: "10:00 - 11:00" },
  { title: "Cross Training", coach: "Coach Zakaria", seats: "20/20", time: "18:00 - 19:00" },
  { title: "Boxe Fit", coach: "Coach Mehdi", seats: "14/18", time: "19:30 - 20:30" }
];

export const coaches = [
  { name: "Lina Chafik", specialty: "Cardio & HIIT", load: "21 séances/semaine" },
  { name: "Zakaria Mernissi", specialty: "Force & Cross Training", load: "18 séances/semaine" },
  { name: "Salma Othmani", specialty: "Yoga & Mobilité", load: "15 séances/semaine" }
];

export const aiSuggestions = [
  {
    member: "Sara El Idrissi",
    recommendation: "3 séances cardio + 2 renfo bas du corps + plan nutrition hydratation",
    confidence: "96%"
  },
  {
    member: "Hamza Tazi",
    recommendation: "Cycle force/power sur 6 semaines avec suivi récupération",
    confidence: "91%"
  },
  {
    member: "Nour Bennis",
    recommendation: "Routine hybride fitness + mobilité pour améliorer la régularité",
    confidence: "89%"
  }
];

export const securityLogs = [
  "09:12  Admin connecté depuis tableau de bord principal",
  "10:04  Réceptionniste a validé 4 paiements du jour",
  "11:47  Coach Lina a publié un nouveau programme collectif",
  "12:05  Alerte mineure: 2 tentatives de connexion refusées",
  "14:18  Sauvegarde automatique exécutée avec succès"
];
