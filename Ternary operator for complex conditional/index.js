// const exerciseTimeMins = 40

// const message =
//     exerciseTimeMins < 30
//         ? "You need to try harder!"
//         : exerciseTimeMins < 60
//         ? "Doing good!"
//         : "Excellent!"

// console.log(message)

const playerGuess = 3
const correctAnswer = 6

const message =
    playerGuess === correctAnswer
        ? "Correct!"
        : playerGuess > correctAnswer
        ? "A little high"
        : "A little low"

console.log(message)
