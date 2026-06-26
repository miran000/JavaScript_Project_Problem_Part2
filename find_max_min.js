const heights1 = [44, 55, 66, 77, 22, 44, 11, 10];

function getMax(numbers){
    let max = numbers[0];
    for(const number of numbers){
        if(number > max){
           max = number;
        }
    }
    return max;
}
const max = getMax(heights1);
console.log('Max value is:', max);


const heights2 = [5.6, 4.5, 6.6, 7.5];

function getMin(numbers){
    let min = numbers[0];
    for(const num of numbers){
        if(num < min){
            min = num;
        }
    }
    return min;
}
const min = getMin(heights2);
console.log('Min value is:', min);

