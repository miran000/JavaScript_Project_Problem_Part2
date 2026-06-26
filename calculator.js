function addition(num1, num2){
    return num1 + num2;
}

function subtraction(num1, num2){
    return num1 - num2;
}

function multiplication(num1, num2){
    return num1 * num2;
}

function divide(num1, num2){
    return num1 / num2;
}

function calculator(a, b, operation){
    if(operation === 'addition'){
        return addition(a, b);  
    }
    else if(operation === 'subtraction'){
        return subtraction(a, b);
    }
    else if(operation === 'multiplication'){
        return multiplication(a, b);
    }
    else if(operation === 'divide'){
        return divide(a, b);
    }
    else{
        return "only 'addition', 'subtraction', 'multiplication', 'divide' is allowed";
    }
}

const result = calculator(5, 7, 'addition');
console.log(result);