// document.getElementById("count-el").innerText = 5

// let count = 0
// console.log(count)

// var Myage = 8
// console.log(Myage)

// let firstBatch = 5
// let secondBatch = 12
// let count = firstBatch + secondBatch

// console.log(count)

// let humanAge = 21
// let dogAge = 2
// let age = humanAge * dogAge
// console.log(age)

// let count = 5
// count = count + 2
// console.log(count)

// function increment() {
//     console.log("Button was Clicked")
// }

// function number() {
//     console.log(42)
// }
// number()

// let lap1 = 34
// let lap2 = 33
// let lap3 = 32

// function laptime() {
//      console.log(lap1 + lap2 + lap3)
// }
// laptime()

// let lapsCompleted = 0

// function incrementLap() {
//     lapsCompleted = lapsCompleted + 1

// }
// incrementLap()
// incrementLap()
// incrementLap()

// console.log(lapsCompleted)
let saveEl = document.getElementById("save-el")
let countEl = document.getElementById("count-el")
let count = 0

function increment() {
    count += 1
    countEl.innerText = count
}

function save() {
    let countStr = count + " - "
    saveEl.innerText += countStr
    console.log(count)
    countEl.textContent = 0
    count = 0
}

save()

