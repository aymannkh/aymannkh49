import { Link } from "react-router-dom";
import { useEffect, useMemo, useRef, useState } from "react";
import aiVisual from "../assets/ai-visual.svg";
import classesVisual from "../assets/classes-visual.svg";
import gymImage from "../assets/gym-dumbbells.webp";
import membersVisual from "../assets/members-visual.svg";
import paymentsVisual from "../assets/payments-visual.svg";
import securityVisual from "../assets/security-visual.svg";

const navLinks = [
  { id: "projet", label: "Projet" },
  { id: "acteurs", label: "Acteurs" },
  { id: "besoins", label: "Besoins" },
  { id: "ia", label: "IA & Securite" },
  { id: "tech", label: "Architecture" },
  { id: "planning", label: "Planning" },
  { id: "uml", label: "UML" }
];

const objectiveCards = [
  {
    icon: "MB",
    title: "Gestion des membres",
    text: "Creer, consulter et suivre les profils des membres du club avec leurs informations essentielles."
  },
  {
    icon: "PA",
    title: "Abonnements & paiements",
    text: "Automatiser le suivi des formules, statuts de paiement et operations de reception."
  },
  {
    icon: "CR",
    title: "Cours collectifs",
    text: "Organiser les cours, gerer les presences et faciliter l'inscription des membres."
  },
  {
    icon: "IA",
    title: "Recommandation IA",
    text: "Proposer des programmes sportifs selon l'objectif, le niveau et la progression du membre."
  },
  {
    icon: "SC",
    title: "Securite applicative",
    text: "Authentification, roles, permissions, protection contre les attaques web et journalisation."
  },
  {
    icon: "CL",
    title: "Deploiement Cloud",
    text: "Prevoir un hebergement moderne sur Render ou AWS avec une architecture evolutive."
  }
];

const roleCards = [
  {
    symbol: "AD",
    title: "Administrateur",
    backTitle: "Gestion complete",
    text: "Supervise le systeme, les utilisateurs, les roles, les abonnements, les paiements et les statistiques."
  },
  {
    symbol: "CO",
    title: "Coach",
    backTitle: "Programmes & cours",
    text: "Cree les programmes sportifs, suit les cours collectifs et accompagne les membres."
  },
  {
    symbol: "RE",
    title: "Receptionniste",
    backTitle: "Inscriptions & paiements",
    text: "Gere l'accueil, les inscriptions, les abonnements et les paiements des membres."
  },
  {
    symbol: "ME",
    title: "Membre",
    backTitle: "Consultation & inscription",
    text: "Consulte les programmes recommandes et s'inscrit aux cours collectifs disponibles."
  }
];

const functionalNeeds = [
  "Gestion des membres",
  "Gestion des abonnements",
  "Gestion des paiements",
  "Gestion des cours collectifs",
  "Recommandation de programmes via IA"
];

const qualityNeeds = [
  "Performance et rapidite du systeme",
  "Securite des donnees",
  "Interface ergonomique et moderne",
  "Compatibilite avec les navigateurs web",
  "Experience fluide et intuitive"
];

const techCards = [
  {
    badge: "Frontend",
    title: "React.js",
    text: "Interface dynamique, composants reutilisables et experience utilisateur rapide."
  },
  {
    badge: "Backend",
    title: "Python Django",
    text: "Logique metier robuste, gestion des utilisateurs, securite et administration."
  },
  {
    badge: "API",
    title: "REST API",
    text: "Communication claire entre le frontend, le backend et les modules applicatifs."
  },
  {
    badge: "Database",
    title: "MySQL",
    text: "Stockage structure des membres, abonnements, paiements, cours et presences."
  },
  {
    badge: "Cloud",
    title: "Render / AWS",
    text: "Hebergement evolutif pour rendre l'application accessible en ligne."
  },
  {
    badge: "Securite",
    title: "Roles & permissions",
    text: "Controle des acces selon l'acteur: admin, coach, receptionniste ou membre."
  }
];

const planningSteps = [
  {
    title: "Analyse des besoins",
    text: "Identifier les acteurs, les fonctionnalites principales et les contraintes du club sportif."
  },
  {
    title: "Conception UML",
    text: "Formaliser le systeme avec les diagrammes: cas d'utilisation, classes, sequence et architecture."
  },
  {
    title: "Developpement",
    text: "Construire l'application web avec React.js, Django, REST API et MySQL."
  },
  {
    title: "Tests et validation",
    text: "Verifier les fonctionnalites, la securite, la performance et la compatibilite navigateur."
  },
  {
    title: "Preparation de la soutenance",
    text: "Preparer la presentation, les demonstrations, les captures et les explications techniques."
  }
];

const umlCards = [
  {
    image: membersVisual,
    title: "Diagramme de cas d'utilisation",
    text: "Presente les interactions entre les acteurs et les fonctionnalites du systeme."
  },
  {
    image: classesVisual,
    title: "Diagramme de classes",
    text: "Structure les entites principales: membre, abonnement, paiement, cours et programme."
  },
  {
    image: paymentsVisual,
    title: "Diagramme de sequence",
    text: "Decrit le deroulement d'un scenario comme l'inscription a un cours ou le paiement."
  },
  {
    image: securityVisual,
    title: "Architecture du systeme",
    text: "Montre la relation entre frontend, backend, API, base de donnees et cloud."
  }
];

function LandingPage() {
  const progressRef = useRef(null);
  const glowRef = useRef(null);
  const [activeSection, setActiveSection] = useState("projet");
  const particles = useMemo(
    () =>
      Array.from({ length: 58 }, (_, index) => ({
        id: index,
        left: `${Math.random() * 100}%`,
        size: `${2 + Math.random() * 5}px`,
        duration: `${8 + Math.random() * 13}s`,
        delay: `${-Math.random() * 16}s`,
        opacity: 0.22 + Math.random() * 0.55
      })),
    []
  );

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const revealItems = document.querySelectorAll("[data-reveal]");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
          }
        });
      },
      { threshold: 0.16 }
    );

    revealItems.forEach((item) => observer.observe(item));

    function updateScrollState() {
      const scrollMax = document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollMax > 0 ? (window.scrollY / scrollMax) * 100 : 0;
      if (progressRef.current) {
        progressRef.current.style.width = `${progress}%`;
      }

      const current = navLinks.findLast(({ id }) => {
        const section = document.getElementById(id);
        return section ? section.getBoundingClientRect().top <= window.innerHeight * 0.34 : false;
      });

      if (current) {
        setActiveSection(current.id);
      }

      if (!prefersReducedMotion) {
        document.querySelectorAll("[data-parallax]").forEach((element) => {
          const speed = Number(element.dataset.parallax);
          const rect = element.getBoundingClientRect();
          const offset = (rect.top - window.innerHeight / 2) * speed;
          element.style.transform = `translateY(${-offset * 0.15}px)`;
        });
      }
    }

    function updateGlow(event) {
      if (!glowRef.current || prefersReducedMotion) {
        return;
      }
      glowRef.current.style.left = `${event.clientX}px`;
      glowRef.current.style.top = `${event.clientY}px`;
    }

    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    window.addEventListener("pointermove", updateGlow, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("pointermove", updateGlow);
    };
  }, []);

  return (
    <div className="pfa-site">
      <div className="pfa-progress" ref={progressRef} />
      <div className="pfa-mouse-glow" ref={glowRef} />
      <div className="pfa-particles" aria-hidden="true">
        {particles.map((particle) => (
          <span
            className="pfa-particle"
            key={particle.id}
            style={{
              left: particle.left,
              width: particle.size,
              height: particle.size,
              animationDuration: particle.duration,
              animationDelay: particle.delay,
              opacity: particle.opacity
            }}
          />
        ))}
      </div>

      <header className="pfa-navbar">
        <button className="pfa-logo" type="button" onClick={() => scrollToSection("top")}>
          <span className="pfa-logo-mark">IA</span>
          <span>PFA Sport IA</span>
        </button>

        <nav className="pfa-nav-links" aria-label="Sections du site">
          {navLinks.map((link) => (
            <button
              className={`pfa-nav-link ${activeSection === link.id ? "is-active" : ""}`}
              key={link.id}
              type="button"
              onClick={() => scrollToSection(link.id)}
            >
              {link.label}
            </button>
          ))}
        </nav>
      </header>

      <main>
        <section className="pfa-section pfa-hero" id="top">
          <div className="pfa-container pfa-hero-grid">
            <div className="pfa-hero-copy" data-reveal>
              <div className="pfa-eyebrow">
                <span className="pfa-pulse" />
                Cahier des charges interactif - PFA 3IIR
              </div>
              <h1>
                Application intelligente de{" "}
                <span className="pfa-gradient-text">gestion de club sportif</span>
              </h1>
              <p>
                Une experience web moderne pour presenter le projet: gestion des membres,
                abonnements, paiements, cours collectifs, recommandations IA et securite
                applicative.
              </p>
              <div className="pfa-hero-actions">
                <button className="pfa-btn pfa-btn-primary" type="button" onClick={() => scrollToSection("projet")}>
                  Explorer le projet
                </button>
                <Link className="pfa-btn pfa-btn-ghost" to="/dashboard">
                  Ouvrir le dashboard
                </Link>
              </div>
            </div>

            <div className="pfa-hero-visual" data-parallax="0.18" data-reveal>
              <div className="pfa-hero-media">
                <img src={gymImage} alt="Salle de sport moderne" />
                <div className="pfa-hero-shade" />
              </div>
              <div className="pfa-floating-panel pfa-panel-a">
                <strong>IA</strong>
                <span>Programmes personnalises</span>
              </div>
              <div className="pfa-floating-panel pfa-panel-b">
                <strong>REST</strong>
                <span>Django + API structuree</span>
              </div>
              <div className="pfa-floating-panel pfa-panel-c">
                <strong>Cloud</strong>
                <span>Render / AWS</span>
              </div>
            </div>
          </div>
        </section>

        <section className="pfa-section" id="projet">
          <div className="pfa-container">
            <SectionHead
              kicker="01 - Presentation"
              title="Un club sportif, mais avec une gestion intelligente."
              text="Le projet repond aux difficultes de gestion manuelle: erreurs, perte de temps, suivi incomplet des membres et manque d'outils adaptes aux clubs sportifs."
            />
            <div className="pfa-project-panel" data-reveal>
              <div className="pfa-project-image">
                <img src={gymImage} alt="Materiel de musculation" />
              </div>
              <div className="pfa-project-content">
                <div className="pfa-chips">
                  <span>Filiere 3IIR</span>
                  <span>Option IA & Securite</span>
                  <span>React.js + Django</span>
                </div>
                <h3>Contexte & problematique</h3>
                <p>
                  Les clubs sportifs doivent gerer les inscriptions, les abonnements, les
                  paiements, les cours collectifs et le suivi des membres. L'application
                  proposee automatise ces processus afin d'ameliorer l'organisation, la
                  rapidite et l'experience utilisateur.
                </p>
                <div className="pfa-chips">
                  <span>Ayman Nakhili</span>
                  <span>Souhail Kinana</span>
                  <span>Encadrante: Pr. Eddaif Meriem El Batoul</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="pfa-section" id="objectifs">
          <div className="pfa-container">
            <SectionHead
              kicker="02 - Objectifs"
              title="Des objectifs clairs, orientes efficacite."
              text="L'application vise a centraliser les operations principales du club et a integrer l'intelligence artificielle pour aider les membres a progresser."
            />
            <div className="pfa-card-grid pfa-card-grid-3">
              {objectiveCards.map((card) => (
                <TiltCard key={card.title} {...card} />
              ))}
            </div>
          </div>
        </section>

        <section className="pfa-section" id="acteurs">
          <div className="pfa-container">
            <SectionHead
              kicker="03 - Acteurs"
              title="Chaque utilisateur a son espace et ses responsabilites."
              text="Les roles structurent les droits d'acces et les ecrans principaux de la plateforme."
            />
            <div className="pfa-card-grid pfa-card-grid-4">
              {roleCards.map((role) => (
                <article className="pfa-flip-card" key={role.title} data-reveal>
                  <div className="pfa-flip-card-inner">
                    <div className="pfa-flip-face">
                      <span>{role.symbol}</span>
                      <h3>{role.title}</h3>
                      <p>Survolez pour voir le role.</p>
                    </div>
                    <div className="pfa-flip-face pfa-flip-back">
                      <h3>{role.backTitle}</h3>
                      <p>{role.text}</p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="pfa-section" id="besoins">
          <div className="pfa-container">
            <SectionHead
              kicker="04 - Expression des besoins"
              title="Fonctionnel + non fonctionnel = solution complete."
              text="La solution couvre les fonctionnalites metier du club et les criteres de qualite necessaires pour une application fiable."
            />
            <div className="pfa-needs-layout">
              <NeedList title="Besoins fonctionnels" items={functionalNeeds} />
              <NeedList title="Besoins non fonctionnels" items={qualityNeeds} />
            </div>
          </div>
        </section>

        <section className="pfa-section" id="ia">
          <div className="pfa-container">
            <SectionHead
              kicker="05 - IA & Securite"
              title="Deux axes forts: personnalisation et confiance."
              text="L'intelligence artificielle ameliore l'accompagnement sportif, tandis que la securite protege les donnees et les acces."
            />
            <div className="pfa-feature-grid">
              <FeatureCard
                image={aiVisual}
                title="Module IA"
                text="Recommander des programmes selon l'objectif sportif, le niveau, la frequence d'entrainement et l'historique d'activite."
                parallax="0.12"
              />
              <FeatureCard
                image={securityVisual}
                title="Module Securite"
                text="Authentification, roles et permissions, protection contre les attaques web et journalisation des acces."
                parallax="0.16"
              />
            </div>
          </div>
        </section>

        <section className="pfa-section" id="tech">
          <div className="pfa-container">
            <SectionHead
              kicker="06 - Architecture technique"
              title="Une base technique moderne et professionnelle."
              text="L'architecture envisagee separe clairement l'interface, le backend, l'API, la base de donnees et le deploiement."
            />
            <div className="pfa-card-grid pfa-card-grid-3">
              {techCards.map((card) => (
                <article className="pfa-tech-card" key={card.title} data-reveal>
                  <span>{card.badge}</span>
                  <h3>{card.title}</h3>
                  <p>{card.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="pfa-section" id="planning">
          <div className="pfa-container">
            <SectionHead
              kicker="07 - Deroulement"
              title="Un planning progressif jusqu'a la soutenance."
              text="Le projet avance par phases: comprehension du besoin, conception, developpement, validation et preparation finale."
            />
            <div className="pfa-timeline" data-reveal>
              {planningSteps.map((step, index) => (
                <article className="pfa-timeline-item" data-step={index + 1} key={step.title}>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="pfa-section" id="uml">
          <div className="pfa-container">
            <SectionHead
              kicker="08 - Diagrammes UML"
              title="Une conception visuelle avant le developpement."
              text="Les diagrammes UML clarifient les fonctionnalites, les classes, les scenarios et l'architecture globale du systeme."
            />
            <div className="pfa-uml-grid">
              {umlCards.map((card) => (
                <article className="pfa-uml-card" key={card.title} data-reveal>
                  <img src={card.image} alt="" />
                  <div>
                    <h3>{card.title}</h3>
                    <p>{card.text}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="pfa-footer">
        <strong>Cahier des Charges - Projet de Fin d'Annee</strong>
        <span>Application intelligente de gestion de club sportif - Ayman Nakhili & Souhail Kinana - 3IIR</span>
      </footer>
    </div>
  );
}

function SectionHead({ kicker, title, text }) {
  return (
    <div className="pfa-section-head" data-reveal>
      <span>{kicker}</span>
      <h2>{title}</h2>
      <p>{text}</p>
    </div>
  );
}

function TiltCard({ icon, title, text }) {
  return (
    <article
      className="pfa-tilt-card"
      data-reveal
      onPointerMove={handleTiltMove}
      onPointerLeave={handleTiltLeave}
    >
      <div>
        <span className="pfa-card-icon">{icon}</span>
        <h3>{title}</h3>
        <p>{text}</p>
      </div>
    </article>
  );
}

function NeedList({ title, items }) {
  return (
    <article className="pfa-list-card" data-reveal>
      <h3>{title}</h3>
      <ul>
        {items.map((item) => (
          <li key={item}>
            <span>OK</span>
            {item}
          </li>
        ))}
      </ul>
    </article>
  );
}

function FeatureCard({ image, title, text, parallax }) {
  return (
    <article className="pfa-feature-card" data-parallax={parallax} data-reveal>
      <img src={image} alt="" />
      <div>
        <h3>{title}</h3>
        <p>{text}</p>
      </div>
    </article>
  );
}

function scrollToSection(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function handleTiltMove(event) {
  const card = event.currentTarget;
  const rect = card.getBoundingClientRect();
  const x = event.clientX - rect.left;
  const y = event.clientY - rect.top;
  const rotateY = (x / rect.width - 0.5) * 14;
  const rotateX = (y / rect.height - 0.5) * -14;

  card.style.setProperty("--mx", `${x}px`);
  card.style.setProperty("--my", `${y}px`);
  card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
}

function handleTiltLeave(event) {
  event.currentTarget.style.transform = "rotateX(0deg) rotateY(0deg) translateY(0)";
}

export default LandingPage;
