document.addEventListener("DOMContentLoaded", () => {
    const root = document.documentElement;
    const toggleBtn = document.getElementById("theme-toggle");

    // Thème sombre par défaut avec mémorisation
    let savedTheme = "dark";
    try {
        savedTheme = localStorage.getItem("portfolio-theme") || "dark";
    } catch (error) {
        // Stockage bloqué par le navigateur : on garde le thème sombre.
    }
    applyTheme(savedTheme);

    toggleBtn.addEventListener("click", () => {
        const nextTheme = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
        applyTheme(nextTheme);
        try {
            localStorage.setItem("portfolio-theme", nextTheme);
        } catch (error) {
            // Le choix ne sera simplement pas mémorisé.
        }
    });

    function applyTheme(theme) {
        const normalizedTheme = theme === "light" ? "light" : "dark";
        root.setAttribute("data-theme", normalizedTheme);
        toggleBtn.setAttribute(
            "aria-label",
            normalizedTheme === "dark" ? "Passer au thème clair" : "Passer au thème sombre"
        );
    }

    // Agrandissement d'un projet dans une modale <dialog>
    const projectDetails = {
        "umbra-games": {
            title: "Umbra Games",
            status: "Mission 1 jouable",
            summary: "Escape game web interactif articulé autour d'énigmes informatiques, avec chronomètre et classement.",
            context: "Un escape game dans le navigateur, construit autour d'énigmes informatiques. La mission 1 est terminée, les missions 2 et 3 restent à développer.",
            goal: "Objectif : faire résoudre des énigmes contre la montre et comparer les scores grâce à un classement.",
            critique: [
                "J'aurais dû tenir un journal IA : noter mes demandes, les réponses retenues et ce que j'ai vérifié ou réécrit.",
                "Trois missions prévues d'entrée, c'était ambitieux : mieux vaut finaliser et faire tester chacune avant la suivante.",
                "La sécurité du classement (requêtes SQL, scores envoyés par le navigateur) mérite une vérification dédiée.",
            ],
            tags: ["HTML/CSS", "JavaScript", "PHP", "SQL"],
            links: [
                { label: "Code", href: "https://github.com/DAHORD-08/umbra-games/" },
                { label: "Démo", href: "https://umbra-games.x10.mx/" }
            ]
        },
        "aida": {
            title: "AI Daily Assist (AIDA)",
            status: "v3.1",
            summary: "Outil CLI multifonction regroupant veille, recherches, utilitaires et suivi quotidien.",
            context: "Un outil en ligne de commande qui réunit veille d'actualités, Wikipédia, définitions, générateurs, minuteur et liste de tâches.",
            goal: "Objectif : regrouper les petits services du quotidien au même endroit.",
            critique: [
                "J'aurais dû tenir un journal IA pour distinguer clairement ma part de travail de l'aide reçue.",
                "Le projet accumule beaucoup de fonctions : j'aurais pu en choisir moins et les approfondir.",
                "Des tests automatisés et une gestion soignée des pannes réseau le rendraient plus fiable.",
            ],
            tags: ["Python", "HTML/CSS"],
            links: [
                { label: "Code", href: "https://github.com/DAHORD-08/AI-Daily-Assist/" },
                { label: "Démo", href: "https://dahord-08.github.io/AI-Daily-Assist/" }
            ]
        },
        "chess-royale": {
            title: "Chess Royale",
            status: "Bêta 1.0",
            summary: "Jeu d'échecs local combinant règles classiques et mécanique de cartes.",
            context: "Un jeu d'échecs à jouer sur le même appareil, inspiré d'un concept de Lux (YouTube).",
            goal: "Objectif : ajouter aux règles classiques une mécanique de cartes à la Clash Royale.",
            critique: [
                "Les interactions entre cartes et règles classiques demandent des tests systématiques.",
                "L'équilibrage des cartes devrait s'appuyer sur des parties jouées par d'autres personnes.",
            ],
            tags: ["HTML/CSS", "JavaScript"],
            links: [
                { label: "Code", href: "https://github.com/DAHORD-08/Chess-Royale/" },
                { label: "Démo", href: "https://dahord-08.github.io/Chess-Royale/" }
            ]
        },
        "pixel-peril": {
            title: "Pixel Péril",
            status: "Terminé",
            summary: "Jeu 2D sur Android axé sur l'esquive d'ennemis et la prise en main rapide.",
            context: "Un jeu 2D pour Android réalisé avec Godot, à partir d'un tutoriel de Tuto Unity FR que j'ai adapté.",
            goal: "Objectif : proposer un jeu d'esquive que l'on prend en main immédiatement.",
            critique: [
                "En partant d'un tutoriel, j'aurais dû noter précisément ce que j'ai repris et ce que j'ai changé.",
                "La difficulté et la progression gagneraient à être réglées après des essais par d'autres joueurs.",
            ],
            tags: ["Godot Engine", "GDScript"],
            links: [
                { label: "Code", href: "https://github.com/DAHORD-08/Pixel-Peril/" },
                { label: "Démo", href: "https://dahord-08.github.io/Pixel-Peril/" }
            ]
        },
        "nsi-sim": {
            title: "NSI Simulation — Évolution",
            status: "Terminé",
            summary: "Proof of Concept de simulation 2D en équipe de 5 personnes en NSI.",
            context: "Un projet de spécialité NSI mené à cinq : planification, logique back-end et interface.",
            goal: "Objectif : démontrer la faisabilité d'un jeu de simulation d'évolution en 2D (proof of concept).",
            critique: [
                "La répartition des rôles et les décisions d'équipe auraient dû être mieux documentées.",
                "Des tests de la logique de simulation auraient facilité l'assemblage du travail de chacun.",
            ],
            tags: ["Python", "Git"],
            links: [
                { label: "Code", href: "https://github.com/DAHORD-08/nsi-simulation-evolution" }
            ]
        },
        "warriors": {
            title: "Warriors",
            status: "En développement",
            summary: "Jeu de combats de boss dans une arène, réalisé entre amis avec Unity.",
            context: "Le joueur enchaîne des combats de plus en plus durs et retourne dans sa cellule entre deux affrontements, où l'histoire se dévoile peu à peu.",
            goal: "Objectif : lier la progression des combats à un récit, avec un mode Hardcore à 1 PV pour rejouer les boss vaincus.",
            critique: [
                "L'histoire et le nombre de phases sont ambitieux : il faut d'abord finir un combat complet et le faire tester.",
                "La répartition des tâches dans l'équipe mérite d'être notée dès le départ."
            ],
            tags: ["Unity", "C#"],
            links: [
                { label: "Code", href: "https://github.com/DAHORD-08/warriors" }
            ]
        }
    };

    const modal = document.getElementById("project-modal");
    const closeBtn = document.getElementById("modal-close");
    const modalTitle = document.getElementById("modal-title");
    const modalStatus = document.getElementById("modal-status");
    const modalSummary = document.getElementById("modal-summary");
    const modalContext = document.getElementById("modal-context");
    const modalCritique = document.getElementById("modal-critique");
    const modalGoal = document.getElementById("modal-goal");
    const modalTags = document.getElementById("modal-tags");
    const modalLinks = document.getElementById("modal-links");

    let lastTrigger = null;

    document.querySelectorAll("[data-open-project]").forEach((btn) => {
        btn.addEventListener("click", () => {
            const key = btn.getAttribute("data-open-project");
            const data = projectDetails[key];
            if (!data || typeof modal.showModal !== "function") return;

            lastTrigger = btn;
            modalTitle.textContent = data.title;
            modalStatus.textContent = data.status;
            modalSummary.textContent = data.summary;
            modalContext.textContent = data.context;
            modalGoal.textContent = data.goal;

            modalCritique.innerHTML = "";
            data.critique.forEach((item) => {
                const li = document.createElement("li");
                li.textContent = item;
                modalCritique.appendChild(li);
            });

            modalTags.innerHTML = "";
            data.tags.forEach((tag) => {
                const li = document.createElement("li");
                li.textContent = tag;
                modalTags.appendChild(li);
            });

            modalLinks.innerHTML = "";
            data.links.forEach((link) => {
                const a = document.createElement("a");
                a.href = link.href;
                a.target = "_blank";
                a.rel = "noopener noreferrer";
                a.textContent = link.label;
                modalLinks.appendChild(a);
            });

            modal.showModal();
        });
    });

    closeBtn.addEventListener("click", () => modal.close());

    // Fermer seulement si le clic est en dehors de la fiche
    modal.addEventListener("click", (event) => {
        if (event.target !== modal) return;

        const box = modal.getBoundingClientRect();
        const isOutside =
            event.clientX < box.left || event.clientX > box.right ||
            event.clientY < box.top || event.clientY > box.bottom;

        if (isOutside) modal.close();
    });

    modal.addEventListener("close", () => {
        if (lastTrigger) {
            lastTrigger.focus();
            lastTrigger = null;
        }
    });
});