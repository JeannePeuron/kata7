console.log("Coucou");

const actions = [
  { type: "win", points: 10 },
  { type: "bonus", points: 5 },
  { type: "penalty", points: 3 },
  { type: "win", points: 20 },
  { type: "penalty", points: 2 },
];

// 10 + 5 - 3 + 20 - 2 = 30
// Énoncé
// Écris calculateScore(actions) qui :

// ajoute les points si type = “win”

// ajoute les points si type = “bonus”

// soustrait les points si type = “penalty”

// Le score final ne peut jamais être négatif.

// Retourne le score final.

// Boucle for

function calculateScore1(actions) {
  let finalScore = 0;

  for (let i = 0; i < actions.length; i++) {
    if (actions[i].type === "win" || actions[i].type === "bonus") {
      finalScore += actions[i].points;
    } else if (actions[i].type === "penalty") {
      finalScore -= actions[i].points;
    }
    if (finalScore < 0) {
      finalScore = 0;
    }
  }

  return finalScore;
}

console.log(calculateScore1(actions));

// Reduce

// array.reduce((acc, currentElement) => fnCallBack{}, valeurInitiale de acc)

function calculateScore2(actions) {
  const finalScore = actions.reduce((score, actions) => {
    if (actions.type === "win" || actions.type === "bonus") {
      score += actions.points;
    } else if (actions.type === "penalty") {
      score -= actions.points;
    }

    return Math.max(score, 0);
  }, 0);

  return finalScore;
}

console.log(calculateScore2(actions));

// Reduce + switch case
function calculateScore3(actions) {
  const finalScore = actions.reduce((score, action) => {
    switch (action.type) {
      case "win":
      case "bonus":
        score += action.points;
        break;

      case "penalty":
        score -= action.points;
        break;
    }

    return Math.max(score, 0);
  }, 0);

  return finalScore;
}

console.log(calculateScore3(actions));
