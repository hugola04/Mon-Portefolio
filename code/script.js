// Initialise le bouton de thème et mémorise le choix de l'utilisateur.
function initialiserTheme() {
    const bouton = document.querySelector("#bouton-theme");
    const libelle = document.querySelector("#libelle-theme");

    if (!bouton || !libelle || bouton.dataset.initialise === "true") {
        return;
    }

    // Applique le thème à la page et met à jour les informations du bouton.
    function appliquerTheme(theme) {
        const modeClair = theme === "clair";
        document.documentElement.dataset.theme = theme;
        bouton.setAttribute("aria-checked", String(modeClair));
        bouton.setAttribute("title", modeClair ? "Activer le mode sombre" : "Activer le mode clair");
        libelle.textContent = modeClair ? "Clair" : "Sombre";
    }

    let theme = "sombre";

    try {
        const choix = localStorage.getItem("portfolio-theme");
        if (choix === "clair" || choix === "sombre") {
            theme = choix;
        }
    } catch {}

    appliquerTheme(theme);

    bouton.addEventListener("click", () => {
        const nouveauTheme = document.documentElement.dataset.theme === "sombre" ? "clair" : "sombre";
        appliquerTheme(nouveauTheme);

        try {
            localStorage.setItem("portfolio-theme", nouveauTheme);
        } catch {}
    });

    bouton.dataset.initialise = "true";
    bouton.hidden = false;
}

// Initialise la navigation entre les projets du carrousel.
function initialiserCarrousel() {
    const carrousel = document.querySelector("#carrousel-projets");

    if (!carrousel || carrousel.dataset.initialise === "true") {
        return;
    }

    const projets = carrousel.querySelectorAll(".carte-projet");
    const points = carrousel.querySelectorAll(".point-projet");
    const precedent = carrousel.querySelector("#projet-precedent");
    const suivant = carrousel.querySelector("#projet-suivant");
    const compteur = carrousel.querySelector("#compteur-projets");
    const commandes = carrousel.querySelector(".commandes-carrousel");

    if (projets.length === 0 || !precedent || !suivant || !compteur || !commandes) {
        return;
    }

    carrousel.dataset.initialise = "true";
    let projetActuel = 0;

    // Affiche le projet demandé et synchronise les indicateurs du carrousel.
    function afficherProjet(index) {
        projetActuel = (index + projets.length) % projets.length;

        projets.forEach((projet, position) => {
            projet.hidden = position !== projetActuel;
            projet.style.marginTop = "0";
        });

        points.forEach((point, position) => {
            if (position === projetActuel) {
                point.setAttribute("aria-current", "true");
            } else {
                point.removeAttribute("aria-current");
            }
        });

        compteur.textContent = `Projet ${projetActuel + 1} sur ${projets.length}`;
    }

    precedent.addEventListener("click", () => {
        afficherProjet(projetActuel - 1);
    });

    suivant.addEventListener("click", () => {
        afficherProjet(projetActuel + 1);
    });

    points.forEach((point, position) => {
        point.addEventListener("click", () => {
            afficherProjet(position);
        });
    });

    carrousel.addEventListener("keydown", (event) => {
        if (event.altKey || event.ctrlKey || event.metaKey) {
            return;
        }

        if (event.key === "ArrowRight") {
            event.preventDefault();
            afficherProjet(projetActuel + 1);
        } else if (event.key === "ArrowLeft") {
            event.preventDefault();
            afficherProjet(projetActuel - 1);
        } else if (event.key === "Home") {
            event.preventDefault();
            afficherProjet(0);
        } else if (event.key === "End") {
            event.preventDefault();
            afficherProjet(projets.length - 1);
        }
    });

    afficherProjet(0);
    commandes.hidden = projets.length < 2;
}

// Incrémente et affiche le nombre de visites enregistré dans le navigateur.
function initialiserCompteurVisites() {
    const compteur = document.querySelector("#compteur-visites");
    const nombre = document.querySelector("#nombre-visites");

    if (!compteur || !nombre || compteur.dataset.initialise === "true") {
        return;
    }

    compteur.dataset.initialise = "true";

    try {
        let visites = Number(localStorage.getItem("portfolio-visites"));

        if (!Number.isSafeInteger(visites) || visites < 0 || visites >= Number.MAX_SAFE_INTEGER) {
            visites = 0;
        }

        visites += 1;
        localStorage.setItem("portfolio-visites", String(visites));
        nombre.textContent = visites.toLocaleString("fr-FR");
    } catch {
        nombre.textContent = "Indisponible";
    }

    compteur.hidden = false;
}

// Déclenche les animations des éléments lorsqu'ils apparaissent à l'écran.
function initialiserAnimations() {
    const page = document.documentElement;

    if (page.dataset.entreesInitialisees === "true") {
        return;
    }

    if (typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return;
    }

    if (typeof IntersectionObserver !== "function") {
        return;
    }

    const elements = document.querySelectorAll("[data-entree]");
    const observateur = new IntersectionObserver((entrees) => {
        entrees.forEach((entree) => {
            if (entree.isIntersecting) {
                entree.target.classList.add("est-visible");
                observateur.unobserve(entree.target);
            }
        });
    }, {
        threshold: 0,
        rootMargin: "0px 0px -20px 0px"
    });

    elements.forEach((element) => {
        element.style.setProperty("--delai-entree", `${element.dataset.delai || 0}ms`);
        element.classList.add("element-entree");
        observateur.observe(element);
    });

    page.dataset.entreesInitialisees = "true";
}

// Ouvre l'application e-mail avec le contenu du formulaire déjà renseigné.
function initialiserFormulaireContact() {
    const formulaire = document.querySelector("#formulaire-contact");

    if (!formulaire || formulaire.dataset.initialise === "true") {
        return;
    }

    formulaire.addEventListener("submit", (event) => {
        event.preventDefault();

        const donnees = new FormData(formulaire);
        const nom = donnees.get("nom").toString().trim();
        const email = donnees.get("email").toString().trim();
        const message = donnees.get("message").toString().trim();
        const sujet = `Message depuis le portfolio de ${nom}`;
        const corps = `Nom : ${nom}\nE-mail : ${email}\n\n${message}`;

        window.location.href = `mailto:laude.hugo.hl@gmail.com?subject=${encodeURIComponent(sujet)}&body=${encodeURIComponent(corps)}`;
    });

    formulaire.dataset.initialise = "true";
}

// Lance les différentes initialisations nécessaires au fonctionnement de la page.
function initialiserPage() {
    initialiserTheme();
    initialiserCarrousel();
    initialiserCompteurVisites();
    initialiserAnimations();
    initialiserFormulaireContact();
}

// Attend que le document soit prêt avant d'initialiser ses fonctionnalités.
if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initialiserPage, { once: true });
} else {
    initialiserPage();
}
