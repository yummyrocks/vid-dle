export const SCORE_MUDAH = 20;
export const SCORE_SEDANG = 40;
export const SCORE_SULIT = 60;
export const SCORE_SANGAT_SULIT = 80;
export const SCORE_EKSTREM = 100;

export const BASE_SCORE = [20, 40, 60, 80, 100]
export const MULTS = [4, 3, 2, 1.5, 1]
export const GAME_DIFFICULTY = [0.2, 0.2, 0.4, 1, 1]

export type Summary = {
  finalScore: number,
  totalCorrect: number,
  totalFalse: number,
}

export const TOTAL_QUESTIONS = 5;

export function calcScore(answersList: boolean[], multList: number[]): Summary {
  let finalScore = 0;
  let totalCorrect = 0;
  for (let index = 0; index < BASE_SCORE.length; index++) {
    if(answersList[index]){
      finalScore = finalScore + (BASE_SCORE[index] * multList[index])
      totalCorrect = totalCorrect + 1
    } else finalScore = finalScore + 0
    console.log(`${BASE_SCORE[index]} * ${multList[index]}`)
  }
  const totalFalse = 5 - totalCorrect;
  return { finalScore, totalCorrect, totalFalse };
}

