
const contenantChoixOrdinateur  = document.getElementById("choix-ordinateur") ;
const contenantChoixUtilisateur  = document.getElementById("choix-utilisateur") ;
const contenantResultat  = document.getElementById("resultat") ; 

const choixPossibles = document.querySelectorAll('button') ; 

let choixUtilisateur  ; 
let resultat ; 
let choixOrdinateur ; 

// event click sur buttons
choixPossibles.forEach(choixPossible => choixPossible.addEventListener('click' , (e)=>{
  //recuperation de l id du button cliqué
  choixUtilisateur= e.target.id ;
  //on ajoute l image qui correspond au choix  
  //contenantChoixUtilisateur.innerHTML='<img src="${choixUtilisateur}.png"> ' ;
  contenantChoixUtilisateur.innerHTML = `<img src="${choixUtilisateur}.png">`;
  generer_choix_ordinateur();
  verification();
}))

//fct pour generer le choix de l ordinateur 
function generer_choix_ordinateur(){
    random = Math.floor(Math.random()*3)+1  ;//generer un nombre compris entre 1 et 3 
    if(random===1){
        choixOrdinateur = 'pierre'
    } 
    if(random===2){
        choixOrdinateur = 'papier'
    } 
    if(random===3){
        choixOrdinateur = 'ciseaux'
    } 
    //on ajoute l image qui correspond au choix 
    contenantChoixOrdinateur.innerHTML = `<img src="${choixOrdinateur}.png">`;

}

//fct pour verifier si le joueur a gangé ou pas 
function verification(){
  if(choixUtilisateur == choixOrdinateur){
    resultat = "Egalité !!"
  }
    //cas ou le user perd
  if(choixUtilisateur == "pierre" && choixOrdinateur=="papier"){
    resultat = "Perdu !!"
  }
  if(choixUtilisateur == "ciseaux" && choixOrdinateur=="pierre"){
    resultat = "Perdu !!"
  }
    //cas ou le user gagne
    if(choixUtilisateur == "pierre" && choixOrdinateur=="ciseaux"){
    resultat = "Gagné !!"
  }
  if(choixUtilisateur == "ciseaux" && choixOrdinateur=="papier"){
    resultat = "Gagné !!"
  } 
   if(choixUtilisateur == "papier" && choixOrdinateur=="pierre"){
    resultat = "Gagné !!"
  } 
  contenantResultat.innerHTML =  resultat ; 
}



