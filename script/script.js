// =================================
// 🌱 1. Sélection des éléments DOM
// =================================
const lisLivres = document.querySelector(`.liste-livres`)
const maMoyenne = document.querySelector(`.moyenne`)
const myMax = document.querySelector(`.max`)
const myMin = document.querySelector(`.min`)
const myFav = document.querySelector(`.liste-favoris`)
const inputTitle = document.querySelector(`.inputTitre`)
const inputAutor = document.querySelector(`.inputAuteur`)
const inputNote = document.querySelector(`.inputNote`)
const inputGenere = document.querySelector(`.inputGenre`)
const myButton = document.querySelector(`button`)
const myForm = document.querySelector(`form`)


// =================================
// 🧠 2. Variables globales / état
// =================================
const livres = [
    { titre: "Dune", auteur: "Frank Herbert", note: 18, genre: "Science-fiction" },
    { titre: "1984", auteur: "George Orwell", note: 15, genre: "Dystopie" },
    { titre: "Le Petit Prince", auteur: "Antoine de Saint-Exupéry", note: 12, genre: "Conte" },
    { titre: "Fondation", auteur: "Isaac Asimov", note: 17, genre: "Science-fiction" },
    { titre: "Les Misérables", auteur: "Victor Hugo", note: 14, genre: "Roman" },
    { titre: "Fahrenheit 451", auteur: "Ray Bradbury", note: 16, genre: "Dystopie" },
    { titre: "Le Seigneur des Anneaux", auteur: "J.R.R. Tolkien", note: 19, genre: "Fantasy" },
    { titre: "Candide", auteur: "Voltaire", note: 11, genre: "Conte" }
];
// =================================
// 🎊 3. Fonctions (logique métier)
// =================================



function render() {
    lisLivres.innerHTML = "";
    myFav.innerHTML = "";
    createElement();
    //const moyenne = stats() è equivalente a dire "esegui tutta la funzione stats(), e quando arrivi al return moyenne, metti quel valore qui".
    //È come se la funzione "diventasse" il valore che restituisce. Quindi const moyenne = stats() finisce per valere const moyenne = 15.25 — il risultato del calcolo fatto dentro.
    const moyenne = stats();
    topBook(moyenne);
}

function createElement() {
    //LOOP CREAZIONE ELEMENTI LISTA
    livres.forEach(function (livre) {
        //creo nuovo elemento da inserire in HTML
        newLivre = document.createElement(`li`)
        //dono a questo elemento le proprietà del parametro LIVRE che il forEach sta analizzando
        newLivre.textContent = `${livre.titre} (${livre.auteur}) - ${livre.note}/20 - [Genre: ${livre.genre}]`
        //Aggiungo classe
        if (livre.note >= 14) {
            newLivre.classList.add("coup-de-coeur")
        } else {
            newLivre.classList.add("bof")
        }
        //Aggiugno al Dom
        lisLivres.appendChild(newLivre)
    })
}

function stats() {
    //LOOP CREAZIONE MEDIA,MIN e MAX
    let moyenne = 0;
    let min = livres[0].note
    let max = livres[0].note
    //per ogni elemento nella tab livres
    for (i = 0; i < livres.length; i++) {
        //aggiungo(+=) alla media(moyenne) il valore del voto(.note) dell'elemento(livres[i])
        moyenne += livres[i].note
        //loop per aggiungere min e max
        if (livres[i].note > max) {
            max = livres[i].note
        } else if (livres[i].note < min) {
            min = livres[i].note
        }
    }
    //si da alla variabile moyenne il valore di moyenne/numero elementi
    moyenne = moyenne / livres.length;
    // aggiungti valori al DOM
    maMoyenne.textContent = moyenne;
    myMin.textContent = min;
    myMax.textContent = max;
    //NB il return qui serve per ovviare al problema di riutilizzare una variabile creata all'inerno di una funzione da un'altra parte
    return moyenne;
}

function topBook(moyenne) {
    //Versione .filter con return
    // const livresFav = livres.filter(function(fav){
    //     return fav.note >= moyenne
    // })
    //versione .filter short di Quentin
    const livresFav = livres.filter((fav) => fav.note >= moyenne)
    //aggiungo i favoriti con li nelle ul
    livresFav.forEach(function (livre) {
        favLiv = document.createElement(`li`)
        favLiv.textContent = `${livre.titre} - ${livre.note}/20`
        myFav.appendChild(favLiv)
    })
}

function insert() {
    myForm.addEventListener('submit', function (e) {
        e.preventDefault();
        let newTitle = inputTitle.value;
        let newAuthor = inputAutor.value;
        let newNote = Number(inputNote.value);
        let newGenere = inputGenere.value;
        livres.push({ titre: newTitle, auteur: newAuthor, note: newNote, genre: newGenere })
        render()
        reset()
    })
}

function reset() {
    inputTitle.value = ""
    inputAutor.value = ""
    inputNote.value = ""
    inputGenere.value = ""
}
// =================================
// 🧲 4. Événements (interactions)
// =================================
render()
insert()