const mim = 33;
const dim = 55;
const tim = 66;

if(mim > dim && mim > tim){
    console.log('mim got highest number');
}
else if(dim > mim && dim > tim){
   console.log('dim got the highest number');
}
else{
    console.log('tim is the best student');
}


// inside function

function maxOfthree(num1, num2, num3){
        if(num1 > num2 && num1 > num3){
    return num1;
    }
    else if(num2 > num1 && num2 > num3){
    return num2;
    }
    else{
        return num3;
    }
}
const max = maxOfthree(55, 670, 900);
console.log('the max of 3 is', max);


const max1 = Math.max(11, 22, 33, 44, 55, 66, 77, 88);
console.log(max);