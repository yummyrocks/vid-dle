export const SCORE_MUDAH = 20;
export const SCORE_SEDANG = 40;
export const SCORE_SULIT = 60;
export const SCORE_SANGAT_SULIT = 80;
export const SCORE_EKSTREM = 100;

export const BASE_SCORE = [20, 40, 60, 80, 100]
export const MULTS = [1, 1.5, 2, 3, 4]

export const TOTAL_QUESTIONS = 5;

export function calcScore(answersList: boolean[], multList: number[]) {
  let finalScore = 0;
  for (let index = 0; index < BASE_SCORE.length; index++) {
    if(answersList[index]){
      finalScore =+ BASE_SCORE[index] * multList[index]
    } else finalScore =+ 0
    console.log(` question = ${index} final score is ${finalScore}` )
  }
  return finalScore;
}

