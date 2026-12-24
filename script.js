const AnswerBtn = document.getElementById("btn")
const resulte = document.getElementById("resulte")

AnswerBtn.addEventListener("click", Answer)

function Answer(){

    const operators = document.getElementById("operators").value
    const num1 = Number(document.getElementById("num1").value)
    const num2 = Number(document.getElementById("num2").value)


    if(operators == '+'){
        resulte.innerHTML = num1 + num2
    }
    if(operators == '-'){
        resulte.innerHTML = num1 - num2
    }
    if(operators == '*'){
        resulte.innerHTML = num1 * num2
    }
    if(operators == '/'){
        resulte.innerHTML = num1 / num2
    }
}
