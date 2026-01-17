let characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()"

let pass1El = document.getElementById("pass1")
let pass2El = document.getElementById("pass2")

function generatePassword() {
    let password = ""

    for (let i = 0; i < 15; i++) {
        let randomIndex = Math.floor(Math.random() * characters.length)
        password += characters[randomIndex]
    }

    return password
}

function generatePasswords() {
    pass1El.textContent = generatePassword()
    pass2El.textContent = generatePassword()
}


function getFirst(arr) {
    return arr[0]
}

let firstCard =getFirst([10, 2, 5])
console.log(firstCard)