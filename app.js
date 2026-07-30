/*-------------------------------- Constants --------------------------------*/

/*-------------------------------- Variables --------------------------------*/
let num1 = null
let num2 = null
let operator = null 

/*------------------------ Cached Element References ------------------------*/
const numberElements = document.querySelectorAll(".number")
const operaterElements = document.querySelectorAll(".operator")
const equalElement = document.querySelector(".equals")
const clearElement = document.querySelector(".clear")

const displayElement = document.querySelector(".display") 

console.log(numberElements)
console.log(operaterElements)
console.log(equalElement)
console.log(clearElement)


/*-------------------------------- Functions --------------------------------*/
function handleClickNumber(event){
    console.log("clicked on number")
    if(!num1 && !num2 && !operator){
        num1 = event.target.textContent
        displayElement.textContent = num1
    }
    else if(num1 && !num2 && !operator) {
        num1 += event.target.textContent
        displayElement.textContent = num1
    }
    else if (num1 && operator && !num2 ) {
        num2 = event.target.textContent
        displayElement.textContent = num1 + operator + num2
    }
    else if (num1 && operator && num2){
        num2 += event.target.textContent
        displayElement.textContent = num1 + operator + num2

    }

    console.log("num1 " + num1)
    console.log("num2 " + num2)
    console.log("operator " + operator)
}

function handleClickOperator(event){
    console.log("clicked on operator")


    if(num1 && !operator && !num2){
        operator = event.target.textContent
        displayElement.textContent = operator
    }

    console.log("num1 " + num1)
    console.log("num2 " + num2)
    console.log("operator " + operator)
}

function handleClickEquals(event){    
    console.log("clicked on equals")

    let result = null 

    if (operator === "+"){
        result = Number(num1)+Number(num2)
    }
    else if (operator === "-"){
        result = Number(num1) - Number(num2)
    }
    else if (operator === "*"){
        result = Number(num1) * Number(num2)
    }
    else if (operator === "/"){
        result = Number(num1) / Number(num2)
    }
    console.log("Result: " + result)
    displayElement.textContent = result
}

function handleClear(event){
    console.log("clicked clear")
    num1 = null
    num2 = null
    operator = null
    displayElement.textContent = "0"

}



/*----------------------------- Event Listeners -----------------------------*/
equalElement.addEventListener("click", handleClickEquals)

clearElement.addEventListener("click", handleClear)

for (let oneNumElement of numberElements){
    oneNumElement.addEventListener("click", handleClickNumber)
}

for (let oneOpElement of operaterElements){
    oneOpElement.addEventListener("click", handleClickOperator )
}


















