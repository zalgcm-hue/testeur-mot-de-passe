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
    conseil: "Allonge ton mot de passe : 8 caractères minimum (12 ou plus, c'est mieux)."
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
b    }
];

