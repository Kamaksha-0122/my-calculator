const display = document.querySelector(".display");
const operators = document.querySelectorAll(".operators");
const numbers = document.querySelectorAll(".numbers");
const decimal = document.querySelector(".decimal");

let saveValue = "";

numbers.forEach((element) => {
    element.addEventListener("click", () => {
        if(saveValue=="0"){
            saveValue = "";
            saveValue += element.innerText;
            display.innerText = saveValue;
        } else{
            saveValue += element.innerText;
            display.innerText = saveValue;
        }
    });
});

operators.forEach((element) => {
    element.addEventListener("click", () => {
        let checkOpr = display.innerText.slice(-1);

        if(checkOpr == "+" || checkOpr == "-" || checkOpr == "*" || checkOpr == "/".at(-1)){
        return;
        }
        saveValue += element.innerText;
        display.innerText = saveValue;
    })
})

// decimal button
decimal.addEventListener("click", () => {
    let abc = display.innerText.split(/[+%-*/]/).pop();
    if(abc.includes(".")){
        return;
    }

    saveValue += decimal.innerText;
    display.innerText = saveValue;
});

// equal button
document.querySelector(".equal").addEventListener("click", () => {
    saveValue = eval(display.innerText);
    display.innerText = saveValue;
});

// clear button
document.getElementById("clear").addEventListener("click", () => {
    saveValue = 0;
    display.innerText = saveValue;
});

// delete button
document.getElementById("delete").addEventListener("click", () => {
    saveValue = display.innerText.slice(0, -1);
    
    if(saveValue == ""){
        display.innerText = "0";
    } else {
        display.innerText = saveValue;
    }
});

// brackets button
document.querySelector(".brackets").addEventListener("click", () => {
    saveValue += "(";

    if(display.innerText.includes("(") && !display.innerText.includes(")")) {
        saveValue += ")";
    }
    display.innerText = saveValue;
});