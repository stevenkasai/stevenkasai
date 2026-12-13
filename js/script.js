const translations = {
  en: {
    navAbout:"About",navSkills:"Skills",navProjects:"Projects",navContact:"Contact",
    availability:"Learning, building and growing",greeting:"Hello, I'm",role:"Junior Full-Stack Web Developer",
    heroText:"I’m an IT student building practical web solutions and developing my skills in frontend development, backend technologies and databases.",
    viewProjects:"Explore my projects",getInTouch:"Get in touch",location:"Based in Uganda",openCollab:"Open to learning & collaboration",scroll:"Scroll to explore",
    aboutLabel:"01 / ABOUT ME",aboutTitle:"Curious mind. <span>Practical builder.</span>",
    aboutLead:"I’m an IT student and aspiring Full-Stack Web Developer with a growing interest in creating useful, accessible and reliable digital experiences.",
    aboutBody:"My learning journey combines academic foundations with hands-on practice. I enjoy exploring how websites work, how data is organised and how software can solve everyday problems. I’m focused on improving step by step through projects, feedback and consistent learning.",
    factOne:"Learn by building",factTwo:"Improve continuously",factThree:"Solve real problems",
    skillsLabel:"02 / TOOLKIT",skillsTitle:"Technologies I'm <span>working with.</span>",skillsIntro:"My current toolkit reflects the technologies I’m learning and practising. I’m continuously expanding it.",
    webTitle:"Web development",webDesc:"Building the structure, style and interactions of websites.",databaseTitle:"Databases",databaseDesc:"Learning data modelling, SQL and database management.",
    toolsTitle:"Development tools",toolsDesc:"Practising version control and development workflows.",environmentTitle:"Local environments",environmentDesc:"Setting up local environments for web and database projects.",
    projectsLabel:"03 / SELECTED WORK",projectsTitle:"Learning through <span>projects.</span>",projectsIntro:"A growing collection of practical work. Project statuses are shown honestly as work progresses.",
    statusBuilding:"In progress",statusPlanned:"Planned",statusConcept:"Concept",projectOneType:"PERSONAL WEBSITE",projectOneTitle:"Personal Portfolio",projectOneDesc:"A responsive bilingual website to introduce my background, showcase my learning journey and document future projects.",
    projectTwoType:"WEB APPLICATION",projectTwoTitle:"Student Management System",projectTwoDesc:"A learning project to practise student records, CRUD operations and relational database design.",
    projectThreeType:"WEB PLATFORM",projectThreeTitle:"Digital Marketplace",projectThreeDesc:"A concept for a platform where creators can list and sell digital products such as e-books and courses.",viewCode:"View source code",
    contactLabel:"04 / LET'S CONNECT",contactTitle:"Have an idea or want to <span>collaborate?</span>",contactText:"I’m open to connecting with fellow learners, developers and people working on meaningful projects.",githubProfile:"Visit my GitHub profile",
    footerText:"Designed and built as part of my learning journey."
  },
  fr: {
    navAbout:"À propos",navSkills:"Compétences",navProjects:"Projets",navContact:"Contact",
    availability:"Apprendre, construire et progresser",greeting:"Bonjour, je suis",role:"Développeur Web Full-Stack junior",
    heroText:"Je suis étudiant en informatique. Je développe des solutions web pratiques et améliore mes compétences en frontend, backend et bases de données.",
    viewProjects:"Découvrir mes projets",getInTouch:"Me contacter",location:"Basé en Ouganda",openCollab:"Ouvert à l’apprentissage et aux collaborations",scroll:"Défiler pour explorer",
    aboutLabel:"01 / À PROPOS",aboutTitle:"Esprit curieux. <span>Créateur pratique.</span>",
    aboutLead:"Je suis étudiant en informatique et futur développeur Web Full-Stack. Je m’intéresse de plus en plus à la création d’expériences numériques utiles, accessibles et fiables.",
    aboutBody:"Mon parcours associe les bases théoriques acquises en formation à la pratique. J’aime comprendre le fonctionnement des sites web, l’organisation des données et la manière dont les logiciels peuvent résoudre des problèmes quotidiens. Je cherche à progresser étape par étape grâce aux projets, aux retours et à un apprentissage régulier.",
    factOne:"Apprendre en pratiquant",factTwo:"Progresser continuellement",factThree:"Résoudre des problèmes concrets",
    skillsLabel:"02 / COMPÉTENCES",skillsTitle:"Technologies que <span>je pratique.</span>",skillsIntro:"Mon environnement actuel reflète les technologies que j’apprends et que je pratique. Je continue à l’enrichir.",
    webTitle:"Développement web",webDesc:"Créer la structure, le style et les interactions des sites web.",databaseTitle:"Bases de données",databaseDesc:"Apprendre la modélisation des données, SQL et leur gestion.",
    toolsTitle:"Outils de développement",toolsDesc:"Pratiquer le contrôle de version et les méthodes de développement.",environmentTitle:"Environnements locaux",environmentDesc:"Configurer des environnements locaux pour les projets web et les bases de données.",
    projectsLabel:"03 / MES PROJETS",projectsTitle:"Apprendre à travers <span>des projets.</span>",projectsIntro:"Une collection de travaux pratiques qui évoluera au fil de leur réalisation. Leur statut est indiqué de manière transparente.",
    statusBuilding:"En cours",statusPlanned:"Prévu",statusConcept:"Concept",projectOneType:"SITE PERSONNEL",projectOneTitle:"Portfolio personnel",projectOneDesc:"Un site bilingue et responsive pour présenter mon parcours, mes apprentissages et documenter mes futurs projets.",
    projectTwoType:"APPLICATION WEB",projectTwoTitle:"Système de gestion des étudiants",projectTwoDesc:"Un projet d’apprentissage pour pratiquer la gestion des dossiers étudiants, les opérations CRUD et la conception relationnelle.",
    projectThreeType:"PLATEFORME WEB",projectThreeTitle:"Marketplace numérique",projectThreeDesc:"Un concept de plateforme permettant aux créateurs de présenter et de vendre des produits numériques comme des livres électroniques et des cours.",viewCode:"Voir le code source",
    contactLabel:"04 / RESTONS EN CONTACT",contactTitle:"Une idée ou envie de <span>collaborer ?</span>",contactText:"Je suis ouvert aux échanges avec d’autres apprenants, développeurs et personnes qui travaillent sur des projets utiles.",githubProfile:"Visiter mon profil GitHub",
    footerText:"Conçu et développé dans le cadre de mon parcours d’apprentissage."
  }
};

let currentLanguage = "en";
const languageButton = document.getElementById("languageToggle");
const themeButton = document.getElementById("themeToggle");
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

function setLanguage(language) {
  currentLanguage = language;
  document.documentElement.lang = language;
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    if (translations[language][key]) element.innerHTML = translations[language][key];
  });
  languageButton.textContent = language === "en" ? "FR" : "EN";
  languageButton.setAttribute("aria-label", language === "en" ? "Passer en français" : "Switch to English");
}

languageButton.addEventListener("click", () => setLanguage(currentLanguage === "en" ? "fr" : "en"));

function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  localStorage.setItem("portfolio-theme", theme);
  document.getElementById("themeIcon").textContent = theme === "light" ? "☾" : "☼";
  themeButton.setAttribute("aria-label", theme === "light" ? "Switch to dark theme" : "Switch to light theme");
}

themeButton.addEventListener("click", () => {
  const nextTheme = document.documentElement.dataset.theme === "light" ? "dark" : "light";
  setTheme(nextTheme);
});

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

document.getElementById("year").textContent = new Date().getFullYear();
setLanguage("en");
setTheme(document.documentElement.dataset.theme === "light" ? "light" : "dark");
