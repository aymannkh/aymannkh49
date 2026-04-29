export const navItems = [
  { path: "/dashboard", label: "Dashboard", short: "DB" },
  { path: "/members", label: "Membres", short: "MB" },
  { path: "/subscriptions", label: "Abonnements", short: "AB" },
  { path: "/payments", label: "Paiements", short: "PA" },
  { path: "/classes", label: "Cours", short: "CR" },
  { path: "/coaches", label: "Coachs", short: "CH" },
  { path: "/ai", label: "Module IA", short: "IA" },
  { path: "/security", label: "Securite", short: "SC" }
];

export const mockUsers = [
  { id: "u1", name: "Ayman Admin", role: "admin", roleLabel: "Administrateur" },
  { id: "u2", name: "Lina Coach", role: "coach", roleLabel: "Coach" },
  { id: "u3", name: "Rania Desk", role: "reception", roleLabel: "Receptionniste" }
];

export const initialStats = [
  { label: "Membres actifs", value: "0", delta: "+12%", detail: "Suivi inscriptions" },
  { label: "Valeur abonnements", value: "0 MAD", delta: "Mensuel", detail: "Projection revenus" },
  { label: "Paiements confirmes", value: "0/0", delta: "Recouvrement", detail: "Suivi finance" },
  { label: "Programmes IA", value: "0", delta: "Smart", detail: "Suggestions generees" }
];

export const initialMembers = [
  { id: "m1", name: "Sara El Idrissi", goal: "Perte de poids", plan: "Premium", attendance: "92%", status: "Actif" },
  { id: "m2", name: "Youssef Amrani", goal: "Prise de masse", plan: "Musculation+", attendance: "76%", status: "Renouvellement" },
  { id: "m3", name: "Nour Bennis", goal: "Fitness general", plan: "Standard", attendance: "88%", status: "Actif" },
  { id: "m4", name: "Hamza Tazi", goal: "Preparation competition", plan: "Elite", attendance: "95%", status: "Actif" }
];

export const initialSubscriptions = [
  { id: "s1", title: "Standard", price: 299, perks: "Salle + acces libre", members: 104 },
  { id: "s2", title: "Premium", price: 499, perks: "Salle + cours + suivi coach", members: 86 },
  { id: "s3", title: "Elite", price: 899, perks: "Acces total + nutrition + IA", members: 32 }
];

export const initialPayments = [
  { id: "p1", member: "Sara El Idrissi", amount: 499, method: "Carte", status: "Paye" },
  { id: "p2", member: "Youssef Amrani", amount: 299, method: "Especes", status: "En attente" },
  { id: "p3", member: "Nour Bennis", amount: 499, method: "Virement", status: "Paye" },
  { id: "p4", member: "Hamza Tazi", amount: 899, method: "Carte", status: "Paye" }
];

export const initialClasses = [
  { id: "c1", title: "HIIT Morning", coach: "Coach Lina", attendees: 18, capacity: 20, time: "08:00 - 09:00" },
  { id: "c2", title: "Yoga Balance", coach: "Coach Salma", attendees: 12, capacity: 15, time: "10:00 - 11:00" },
  { id: "c3", title: "Cross Training", coach: "Coach Zakaria", attendees: 20, capacity: 20, time: "18:00 - 19:00" },
  { id: "c4", title: "Boxe Fit", coach: "Coach Mehdi", attendees: 14, capacity: 18, time: "19:30 - 20:30" }
];

export const initialCoaches = [
  { id: "co1", name: "Lina Chafik", specialty: "Cardio & HIIT", load: "21 seances/semaine" },
  { id: "co2", name: "Zakaria Mernissi", specialty: "Force & Cross Training", load: "18 seances/semaine" },
  { id: "co3", name: "Salma Othmani", specialty: "Yoga & Mobilite", load: "15 seances/semaine" }
];

export const initialAiSuggestions = [
  { id: "a1", member: "Sara El Idrissi", recommendation: "3 seances cardio + 2 renfo bas du corps + routine hydratation", confidence: "96%" },
  { id: "a2", member: "Hamza Tazi", recommendation: "Cycle force et power sur 6 semaines avec suivi recuperation", confidence: "91%" },
  { id: "a3", member: "Nour Bennis", recommendation: "Routine hybride fitness + mobilite pour stabiliser la regularite", confidence: "89%" }
];

export const initialSecurityLogs = [
  "09:12  Admin connecte depuis dashboard principal",
  "10:04  Receptionniste a valide 4 paiements du jour",
  "11:47  Coach Lina a publie un programme collectif",
  "12:05  Alerte mineure: 2 tentatives refusees",
  "14:18  Sauvegarde automatique executee"
];
