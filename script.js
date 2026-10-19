// il faut  que a chaque touche on verifie le mot de passe et on affiche le resultat.
// Etape 1 : Récuperer les elements de la page
const zoneMdp = document.getElementById("zoneMdp");
const boutonAfficher = document.getElementById("boutonAfficher");
const jauge = document.getElementById("jauge");
const niveauTexte = document.getElementById("niveau");
const conseilTexte = document.getElementById("conseil");

// Pour chaque règles il me faut son élément HTML, son test, et le conseil manquant à afficher 
const regles = [
    {element: document.getElementById("regle-longueur"),
    test: (mdp) => mdp.length >= 8,
    conseil: "Allonge ton mot de passe : 8 caractères minimum (12 ou plus c'est le top!)."
    },

{element: document.getElementById("critere-minuscule"),
test: (mdp) => /[a-z]/.test(mdp),
conseil: "Ajoute une lettre minuscule."
},

    {element: document.getElementById("critere-majuscule"),
    test: (mdp) => /[A-Z]/.test(mdp),
    conseil: "Ajoute une lettre majuscule."
    },

{element: document.getElementById("critere-chiffre"),
test: (mdp) => /[0-9]/.test(mdp),
conseil: "Ajoute un chiffre."
},
{element: document.getElementById("critere-special"),
        test: (mdp) => /[^A-Za-z0-9]/.test(mdp),
        conseil: "Ajoute un caractère spécial (! @ # $ ...)."
    }


];

//  Etape 2 : Définir les mots de passes courants. const mots_courants (change les mots de moins de 5 comme lyon et nice) les mots sont generes par copilote 
const mots_courants = [
"azerty", "123456", "password", "qwerty", "abc123", "letmein", "monmotdepasse", "admin", "welcome","marseille", "toulouse", "bordeaux", "montpellier", "strasbourg", "nantes", "rennes",
"coffeeenjoyer", "footballfan", "basketballlover", "socceraddict", "tennisenthusiast", "golfplayer", "swimmingchampion", "runningjunkie", "cyclingfanatic", "hikingadventurer", "travellover", "musicfanatic", "movielover", "bookworm", "gamingenthusiast", "photographylover", "artappreciator", "foodie", "fashionista", "techgeek", "fitnessfreak",
];

function estCourant(mdp) {
    const minuscule = mdp.toLowerCase();
    return mots_courants.some((mot) => minuscule.includes(mot));
}

// Etape 3 : Préciser le nb de regles/criteres validé(e)s de 0 a 5.

const NIVEAUX = [
    { texte: "Aucun mot de passe", largeur: 0,   couleur: "var(--bordure)" },
    { texte: "Très faible",        largeur: 20,  couleur: "var(--rouge)" },
    { texte: "Faible",             largeur: 40,  couleur: "var(--orange)" },
    { texte: "Moyen",              largeur: 60,  couleur: "var(--jaune)" },
    { texte: "Solide",             largeur: 80,  couleur: "var(--bleu)" },
    { texte: "Très solide",        largeur: 100, couleur: "var(--vert)" }
];

// Etape 4 : Fonctions principales

function mettreAJour() {
    const mdp = zoneMdp.value;
 
    // champ vide
    if (mdp.length === 0) {
        afficherNiveau(NIVEAUX[0]);
        conseilTexte.textContent = "";
        regles.forEach((r) => marquerRegle(r.element, false));
        return;
    }
 
    // On teste chaque règle et on garde les conseils des criteres non validés
    let score = 0;
    const conseils = [];
 
    regles.forEach((regle) => {
        const valide = regle.test(mdp);
        marquerRegle(regle.element, valide);
        if (valide) {
            score++;
        } else {
            conseils.push(regle.conseil);
        }
    });
 
    // Un mot de passe courant = faible meme si les 5 critères sont ok
    if (estCourant(mdp)) {
        afficherNiveau(NIVEAUX[1]);
        conseilTexte.textContent = "Ce mot de passe contient un mot très courant : les pirates l'essaient en premier. Change-le !";
        return;
    }
 
    // Un mot de passe trop court ne dépasse jamais le niveau faible
    if (mdp.length < 8 && score > 2) {
        score = 2;
    }
 
    // Il faut au moins 1 caractere 
    afficherNiveau(NIVEAUX[Math.max(score, 1)]);
 
    // On affiche seulement le premier conseil 
    conseilTexte.textContent = conseils.length > 0
        ? conseils[0]
        : "Bien joué ! Pense aussi à utiliser un mot de passe différent par site.";
}

// Etape 5 : Les petites fonctions d'affichage 
function afficherNiveau(niveau) {
    jauge.style.width = niveau.largeur + "%";
    jauge.style.background = niveau.couleur;
    niveauTexte.textContent = niveau.texte;
}
 
function marquerRegle(element, valide) {
    element.classList.toggle("ok", valide);
    element.querySelector(".icone").textContent = valide ? "YES ))" : "NO ((";                                                                                                                                                                                                                                            
}

// Etape 6 : Le mot de passe peut etre masquer/afficher 
boutonAfficher.addEventListener("click", () => {
    const estCache = zoneMdp.type === "password";
    zoneMdp.type = estCache ? "text" : "password";
    boutonAfficher.textContent = estCache ? "Masquer" : "Afficher";
});

// Et en fin l'etape 7 addeventlistener pour le demarrage 
zoneMdp.addEventListener("input", mettreAJour);
mettreAJour();