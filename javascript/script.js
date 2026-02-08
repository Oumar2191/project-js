/***********************
 FONCTIONS SUR LES CHAINES
************************/

function inverserChaine(str) {
  return str.split("").reverse().join("");
}

function compterCaracteres(str) {
  return str.length;
}

function majusculeMots(phrase) {
  return phrase
    .split(" ")
    .map(mot => mot.charAt(0).toUpperCase() + mot.slice(1))
    .join(" ");
}

/***********************
 FONCTIONS SUR LES TABLEAUX
************************/

function trouverMax(tab) {
  return Math.max(...tab);
}

function trouverMin(tab) {
  return Math.min(...tab);
}

function sommeTableau(tab) {
  return tab.reduce((total, valeur) => total + valeur, 0);
}

function filtrerTableau(tab) {
  return tab.filter(nombre => nombre % 2 === 0);
}

/***********************
 FONCTIONS MATHEMATIQUES
************************/

function factorielle(n) {
  if (n === 0 || n === 1) return 1;
  let resultat = 1;
  for (let i = 2; i <= n; i++) {
    resultat *= i;
  }
  return resultat;
}

function estPremier(n) {
  if (n <= 1) return false;
  for (let i = 2; i <= Math.sqrt(n); i++) {
    if (n % i === 0) return false;
  }
  return true;
}

function fibonacci(n) {
  let suite = [0, 1];
  for (let i = 2; i < n; i++) {
    suite.push(suite[i - 1] + suite[i - 2]);
  }
  return suite.slice(0, n);
}

/***********************
 TESTS (OPTIONNELS)
************************/

console.log(inverserChaine("Gomycode"));
console.log(compterCaracteres("Bonjour"));
console.log(majusculeMots("je suis developpeur"));

console.log(trouverMax([1, 3, 9, 2]));
console.log(trouverMin([1, 3, 9, 2]));
console.log(sommeTableau([1, 2, 3, 4]));
console.log(filtrerTableau([1, 2, 3, 4, 5, 6]));

console.log(factorielle(5));
console.log(estPremier(11));
console.log(fibonacci(7));
