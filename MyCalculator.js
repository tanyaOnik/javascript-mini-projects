let number1 = Number(prompt());
let number2 = Number(prompt());
let op = prompt();

function calculate(num1,num2,operator){
    if(operator == "+"){
        return num1+num2;
    }
    else if(operator == "-"){
        return num1-num2;
    }
    else if(operator =="/"){
        if(num2 == 0){
            return `Can not divide by zero`;
        }
        else{
            return num1/num2;
        }
    }
    else if(operator == "*"){
        return num1*num2;
    }
    else{
        return`Invalid operator`
    }
}    console.log(calculate(number1,number2,op));
