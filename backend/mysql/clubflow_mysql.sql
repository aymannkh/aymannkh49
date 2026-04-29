CREATE DATABASE IF NOT EXISTS clubflow_sport
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE clubflow_sport;

CREATE TABLE IF NOT EXISTS club_coach (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  specialty VARCHAR(160) NOT NULL,
  weekly_load VARCHAR(80) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS club_subscriptionplan (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(120) NOT NULL,
  price INT UNSIGNED NOT NULL,
  perks TEXT NOT NULL,
  members_count INT UNSIGNED NOT NULL DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS club_clublocation (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  city VARCHAR(120) NOT NULL,
  address VARCHAR(255) NOT NULL,
  hours VARCHAR(80) NOT NULL DEFAULT '6h - 23h',
  is_open_all_week BOOLEAN NOT NULL DEFAULT TRUE,
  has_multi_club_access BOOLEAN NOT NULL DEFAULT TRUE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS club_challenge (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(140) NOT NULL,
  category VARCHAR(80) NOT NULL,
  target VARCHAR(200) NOT NULL,
  reward VARCHAR(200) NOT NULL,
  participants_count INT UNSIGNED NOT NULL DEFAULT 0,
  status VARCHAR(32) NOT NULL DEFAULT 'Planifie',
  period_label VARCHAR(80) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS club_offer (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(120) NOT NULL,
  price_label VARCHAR(80) NOT NULL,
  subtitle VARCHAR(160) NOT NULL,
  perks TEXT NOT NULL,
  is_featured BOOLEAN NOT NULL DEFAULT FALSE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS club_blogpost (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(160) NOT NULL,
  excerpt TEXT NOT NULL,
  cta_label VARCHAR(80) NOT NULL DEFAULT 'Lire la suite',
  published BOOLEAN NOT NULL DEFAULT TRUE,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS club_member (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  goal VARCHAR(160) NOT NULL,
  attendance VARCHAR(20) NOT NULL DEFAULT '0%',
  status VARCHAR(32) NOT NULL DEFAULT 'Actif',
  plan_id BIGINT NULL,
  CONSTRAINT fk_member_plan
    FOREIGN KEY (plan_id) REFERENCES club_subscriptionplan(id)
    ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS club_payment (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  member_id BIGINT NOT NULL,
  amount INT UNSIGNED NOT NULL,
  method VARCHAR(32) NOT NULL,
  card_brand VARCHAR(32) NOT NULL DEFAULT '',
  card_last4 VARCHAR(4) NOT NULL DEFAULT '',
  linked_card BOOLEAN NOT NULL DEFAULT FALSE,
  status VARCHAR(32) NOT NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_payment_member
    FOREIGN KEY (member_id) REFERENCES club_member(id)
    ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS club_trainingclass (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(120) NOT NULL,
  coach_id BIGINT NULL,
  attendees INT UNSIGNED NOT NULL DEFAULT 0,
  capacity INT UNSIGNED NOT NULL DEFAULT 1,
  time VARCHAR(64) NOT NULL,
  CONSTRAINT fk_trainingclass_coach
    FOREIGN KEY (coach_id) REFERENCES club_coach(id)
    ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS club_airecommendation (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  member_id BIGINT NOT NULL,
  recommendation TEXT NOT NULL,
  confidence VARCHAR(20) NOT NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_airecommendation_member
    FOREIGN KEY (member_id) REFERENCES club_member(id)
    ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS club_securitylog (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  message VARCHAR(255) NOT NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO club_coach (id, name, specialty, weekly_load) VALUES
  (1, 'Coach Lina', 'Cardio & HIIT', '21 seances/semaine'),
  (2, 'Coach Salma', 'Yoga & Mobilite', '15 seances/semaine'),
  (3, 'Coach Zakaria', 'Force & Cross Training', '18 seances/semaine')
ON DUPLICATE KEY UPDATE name = VALUES(name), specialty = VALUES(specialty), weekly_load = VALUES(weekly_load);

INSERT INTO club_subscriptionplan (id, title, price, perks, members_count) VALUES
  (1, 'Standard', 299, 'Salle + acces libre', 104),
  (2, 'Premium', 499, 'Salle + cours + suivi coach', 86),
  (3, 'Elite', 899, 'Acces total + nutrition + IA', 32)
ON DUPLICATE KEY UPDATE title = VALUES(title), price = VALUES(price), perks = VALUES(perks), members_count = VALUES(members_count);

INSERT INTO club_clublocation (id, city, address, hours, is_open_all_week, has_multi_club_access) VALUES
  (1, 'Ain Sebaa', 'Boulevard Chefchaouni, Casablanca', '6h - 23h', TRUE, TRUE),
  (2, 'Casablanca Racine', 'Boulevard d Anfa, Casablanca', '6h - 23h', TRUE, TRUE),
  (3, 'Rabat Arribat Center', 'Avenue Annakhil, Rabat', '6h - 23h', TRUE, TRUE)
ON DUPLICATE KEY UPDATE city = VALUES(city), address = VALUES(address), hours = VALUES(hours), is_open_all_week = VALUES(is_open_all_week), has_multi_club_access = VALUES(has_multi_club_access);

INSERT INTO club_challenge (id, title, category, target, reward, participants_count, status, period_label) VALUES
  (1, 'Transformation 30 jours', 'Motivation', '12 seances sur 30 jours', '1 bilan coaching offert', 24, 'Actif', '02 avr - 02 mai'),
  (2, 'Cardio Boost', 'Endurance', '180 minutes cardio par semaine', 'Acces invite 1 jour', 18, 'Actif', '05 avr - 26 avr'),
  (3, 'Strength Ladder', 'Performance', '4 seances force par semaine', 'Session recovery offerte', 11, 'Planifie', '10 avr - 10 mai')
ON DUPLICATE KEY UPDATE title = VALUES(title), category = VALUES(category), target = VALUES(target), reward = VALUES(reward), participants_count = VALUES(participants_count), status = VALUES(status), period_label = VALUES(period_label);

INSERT INTO club_offer (id, title, price_label, subtitle, perks, is_featured) VALUES
  (1, 'Classique', '290 DHS / mois', 'Engagement 12 mois', 'Acces salle\nAcces multiclub\nWater Station en option', FALSE),
  (2, 'Sans engagement', '340 DHS / mois', 'Flexibilite maximale', 'Sans engagement\nAcces Plus en option\nUsage libre 7j/7', TRUE),
  (3, 'Offre jeune', '250 DHS / mois', 'Tarif adapte', 'Frais reduits\nEngagement 12 mois\nAcces aux activites', FALSE)
ON DUPLICATE KEY UPDATE title = VALUES(title), price_label = VALUES(price_label), subtitle = VALUES(subtitle), perks = VALUES(perks), is_featured = VALUES(is_featured);

INSERT INTO club_blogpost (id, title, excerpt, cta_label, published, created_at) VALUES
  (1, 'Ouverture d un nouveau club', 'Un nouveau chapitre pour la communaute sportive avec un espace moderne et equipe.', 'Lire la suite', TRUE, '2026-04-02 08:00:00'),
  (2, 'Retour sur un evenement fitness', 'Revivez une edition speciale avec competitions, defis et animation communautaire.', 'Lire la suite', TRUE, '2026-04-02 09:00:00'),
  (3, 'Conseils de progression', 'Programme, recuperation et regularite: comment maintenir sa motivation sur le long terme.', 'Lire la suite', TRUE, '2026-04-02 10:00:00')
ON DUPLICATE KEY UPDATE title = VALUES(title), excerpt = VALUES(excerpt), cta_label = VALUES(cta_label), published = VALUES(published), created_at = VALUES(created_at);

INSERT INTO club_member (id, name, goal, attendance, status, plan_id) VALUES
  (1, 'Sara El Idrissi', 'Perte de poids', '92%', 'Actif', 2),
  (2, 'Youssef Amrani', 'Prise de masse', '76%', 'Renouvellement', 1),
  (3, 'Nour Bennis', 'Fitness general', '88%', 'Actif', 1),
  (4, 'Hamza Tazi', 'Preparation competition', '95%', 'Actif', 3)
ON DUPLICATE KEY UPDATE name = VALUES(name), goal = VALUES(goal), attendance = VALUES(attendance), status = VALUES(status), plan_id = VALUES(plan_id);

INSERT INTO club_payment (id, member_id, amount, method, card_brand, card_last4, linked_card, status, created_at) VALUES
  (1, 1, 499, 'Carte bancaire', 'Visa', '4582', TRUE, 'Paye', '2026-04-02 09:00:00'),
  (2, 2, 299, 'Especes', '', '', FALSE, 'En attente', '2026-04-02 10:00:00'),
  (3, 3, 499, 'Virement', '', '', FALSE, 'Paye', '2026-04-02 10:30:00')
ON DUPLICATE KEY UPDATE member_id = VALUES(member_id), amount = VALUES(amount), method = VALUES(method), card_brand = VALUES(card_brand), card_last4 = VALUES(card_last4), linked_card = VALUES(linked_card), status = VALUES(status), created_at = VALUES(created_at);

INSERT INTO club_trainingclass (id, title, coach_id, attendees, capacity, time) VALUES
  (1, 'HIIT Morning', 1, 18, 20, '08:00 - 09:00'),
  (2, 'Yoga Balance', 2, 12, 15, '10:00 - 11:00'),
  (3, 'Cross Training', 3, 20, 20, '18:00 - 19:00')
ON DUPLICATE KEY UPDATE title = VALUES(title), coach_id = VALUES(coach_id), attendees = VALUES(attendees), capacity = VALUES(capacity), time = VALUES(time);

INSERT INTO club_airecommendation (id, member_id, recommendation, confidence, created_at) VALUES
  (1, 1, '3 seances cardio + 2 renfo bas du corps + routine hydratation', '96%', '2026-04-02 11:00:00'),
  (2, 4, 'Cycle force et power sur 6 semaines avec suivi recuperation', '91%', '2026-04-02 12:00:00')
ON DUPLICATE KEY UPDATE member_id = VALUES(member_id), recommendation = VALUES(recommendation), confidence = VALUES(confidence), created_at = VALUES(created_at);

INSERT INTO club_securitylog (id, message, created_at) VALUES
  (1, 'Admin connecte depuis dashboard principal', '2026-04-02 09:12:00'),
  (2, 'Receptionniste a valide 4 paiements du jour', '2026-04-02 10:04:00'),
  (3, 'Coach Lina a publie un programme collectif', '2026-04-02 11:47:00')
ON DUPLICATE KEY UPDATE message = VALUES(message), created_at = VALUES(created_at);
