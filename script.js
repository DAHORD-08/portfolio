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
            period: "Juillet 2025 – Octobre 2025 (l'essentiel), puis évolutions ponctuelles",
            summary: "Une trilogie d'escape games imaginée autour de l'informatique, dont la première mission est jouable.",
            context: "J'ai voulu créer des énigmes autour de l'informatique, en les intégrant dans un univers narratif.",
            goal: "Objectif : faire résoudre des énigmes contre la montre et comparer les scores grâce à un classement.",
            critique: [
                "Prévoir trois missions d'emblée était ambitieux.",
                "Le classement et la connexion dépendaient de PHP et d'une base de données, ce qui a compliqué les intéractions.",
                "Un journal IA m'aurait permis de distinguer ce que j'ai écrit, vérifié ou repris."
            ],
            tags: ["JavaScript", "PHP", "HTML/CSS", "SQL"],
            links: [
                { label: "Code", href: "https://github.com/DAHORD-08/umbra-games/" },
                { label: "Démo", href: "https://umbra-games.x10.mx/" }
            ]
        },
        "aida": {
            title: "AI Daily Assist (AIDA)",
            status: "v3.1",
            period: "Octobre 2025 - Avril 2026",
            summary: "Une boîte à outils du quotidien, utilisable depuis le terminal.",
            context: "Ce projet Python rassemble plusieurs petits services que l'on va souvent chercher sur des sites différents.",
            goal: "Objectif : accéder à ces outils depuis un seul programme.",
            critique: [
                "J'ai ajouté beaucoup de fonctions, au risque de ne pas toutes les approfondir.",
                "Des tests et une meilleure gestion des pannes réseau le rendraient plus fiable.",
                "Je n'ai pas gardé de journal IA, ce qui rend ma part de travail plus difficile à retracer."
            ],
            tags: ["Python"],
            links: [
                { label: "Code", href: "https://github.com/DAHORD-08/AI-Daily-Assist/" },
                { label: "Démo", href: "https://dahord-08.github.io/AI-Daily-Assist/" }
            ]
        },
        "chess-royale": {
            title: "Chess Royale",
            status: "Bêta 1.0",
            period: "Novembre 2025",
            summary: "Les échecs classiques, bousculés par des cartes inspirées de Clash Royale.",
            context: "Une vidéo de Lux m'a donné le point de départ, que j'ai développé en jeu web.",
            goal: "Objectif : renouveler la stratégie des échecs sans en perdre les règles de base.",
            critique: [
                "Les interactions entre cartes et règles classiques demandent davantage de tests.",
                "L'équilibrage devrait s'appuyer sur des retours d'autres joueurs."
            ],
            tags: ["JavaScript", "HTML/CSS"],
            links: [
                { label: "Code", href: "https://github.com/DAHORD-08/Chess-Royale/" },
                { label: "Démo", href: "https://dahord-08.github.io/Chess-Royale/" }
            ]
        },
        "pixel-peril": {
            title: "Pixel Péril",
            status: "Terminé",
            period: "Décembre 2025",
            summary: "Un petit jeu mobile où il faut éviter les ennemis le plus longtemps possible.",
            context: "Un projet réalisé avec Godot pour découvrir la création d'un jeu, du premier écran à la version jouable.",
            goal: "Objectif : obtenir un jeu complet que l'on comprend immédiatement.",
            critique: [
                "J'aurais dû noter ce que je reprenais du tutoriel et ce que je changeais.",
                "La difficulté gagnerait à être réglée après des essais par d'autres joueurs.",
            ],
            tags: ["Godot Engine", "GDScript"],
            links: [
                { label: "Code", href: "https://github.com/DAHORD-08/Pixel-Peril/" },
                { label: "Démo", href: "https://dahord-08.github.io/Pixel-Peril/" }
            ]
        },
        "nsi-sim": {
            title: "Simulation Évolution — NSI",
            status: "Terminé",
            period: "Février 2026",
            summary: "Un proof of concept en Python, mené à cinq.",
            context: "En spécialité NSI, notre équipe a travaillé sur la planification, la logique et l'interface.",
            goal: "Objectif : montrer qu'une simulation de l'évolution de la vie en 2D était réalisable.",
            critique: [
                "La répartition des rôles et nos décisions auraient dû être mieux documentées.",
                "Tester la logique plus tôt aurait facilité l'assemblage du travail de chacun.",
            ],
            tags: ["Python", "GitHub Desktop"],
            links: [
                { label: "Code", href: "https://github.com/DAHORD-08/nsi-simulation-evolution" }
            ]
        },
        "warriors": {
            title: "Warriors",
            status: "En développement",
            period: "Depuis juillet 2026",
            summary: "Un jeu Unity qui mêle combats de boss et récit.",
            context: "Enlevé sous les yeux de ses parents, le héros enchaîne les combats et découvre son histoire entre deux affrontements.",
            goal: "Objectif : faire avancer le récit au fil des combats, avec plusieurs difficultés, mécaniques, quêtes et modes de jeu.",
            critique: [
                "Le scénario est ambitieux : la priorité est d'avoir un combat complet et testé.",
                "La répartition des tâches dans l'équipe est claire, mais elle mériterait d'être écrite."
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
    const modalPeriod = document.getElementById("modal-period");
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
            modalPeriod.textContent = data.period;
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