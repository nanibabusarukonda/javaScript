function isEven(num) {
    return num % 2 === 0;
}

console.log(isEven(10));
console.log(isEven(7));

function findFirstEven(numbers) {
    for (let i = 0; i < numbers.length; i++) {
        if (numbers[i] % 2 === 0) {
            return numbers[i];
        }
    }
    return null;
}
console.log(findFirstEven([1, 3, 5, 8]));
console.log(findFirstEven([1, 3, 5]));




function getOddNumbers(n) {
    let odds = [];
    for (let i = 1; i <= n; i++) {
        if (i % 2 !== 0) {
            odds.push(i);
        }
    }
    return odds;
}

console.log(getOddNumbers(5));
console.log(getOddNumbers(10));




function printNumbers(n) {
    let i = 1;
    let result = "";
    do {
        result += i + " ";
        i++;
    } while (i <= n);
    return result;
}

console.log(printNumbers(4));
console.log(printNumbers(2));





	function countDown(n) {
    let result = "";
    while (n > 0) {
        result += n + " ";
        n--;
    }
    return result;
}
console.log(countDown(5));
console.log(countDown(3));




function outerFunction(x) {
    function innerFunction(y) {
        return x * y;
    }
    return innerFunction;
}

const multiplyBy5 = outerFunction(5);
console.log(multiplyBy5(3));
console.log(multiplyBy5(4));


 	function sumNumbers(n) {
    let sum = 0;
    for (let i = 1; i <= n; i++) {
        sum += i;
    }
    return sum;
}
console.log(sumNumbers(5));
console.log(sumNumbers(3));

function checkEvenOrOdd(number) {
    if (number % 2 === 0) {
        return "Even";
    } else {
        return "Odd";
    }
}
console.log(checkEvenOrOdd(8));
console.log(checkEvenOrOdd(7));


function runOperation(operation, x, y) {
    return operation(x, y);
}

console.log(runOperation((a, b) => a - b, 7, 2));

function square(num) {
    return num * num;
}

console.log(square(4));


let array = [function() { return 1 }, function() { return 2 }];

console.log(array[1]());

function isNegative(num) {
    return num < 0;
}
console.log(isNegative(-5));


let divide = function(a, b) {
    return a / b;
};
console.log(divide(10, 2));


function factorial(n) {
    if (n === 0) {
        return 1;
    }
    return n * factorial(n - 1);
}
console.log(factorial(5));

function findFirstDivisibleBy3(numbers) {
    let i = 0;
    while (i < numbers.length) {
        if (numbers[i] % 3 === 0) {
            return numbers[i];
        }
        i++;
    }
    return -1;
}
console.log(findFirstDivisibleBy3([1, 2, 9, 4]));

function logMessage() {
    console.log("Hello!");
}

logMessage();

let multiply = (a, b) => a * b;
console.log(multiply(3, 4));


	function getFirstPositive(numbers) {
    for (let i = 0; i < numbers.length; i++) {
        if (numbers[i] > 0) {
            return numbers[i];
        }
    }
    return -1;
}
console.log(getFirstPositive([-3, -2, 1, 2]));

let calculator = {
    add: function(a, b) {
        return a + b;
    }
};
console.log(calculator.add(4, 6));


function add(a,b){
    return a+b;
}
console.log(add(5,7));

function printUpperCase(text) {
        console.log(text.toUpperCase());
}
printUpperCase("hello world");

function greet(name){
    console.log(name);
}
greet(undefined);

function check(arr){
    if(arr.length === 0){
        return "Array is Empty";
    }else{
        return "Array is not Empty";
    }
}
console.log(check([91, 2, 3]));


function sub(a,b){
    console.log(a-b);
}
sub(10,4);


function Add(names , age){
    console.log("Your name is "+ names + " and your age is "+ age);
}
Add("John", 30);

 function isEven(number) {
    console.log(number % 2 === 0);
}
isEven(10);
isEven(7);

function findFirstEven(numbers) {
    for (let i = 0; i < numbers.length; i++) {
        if (numbers[i] % 2 === 0) {
            return numbers[i];
        }
    }
    return -1;
}
console.log(findFirstEven([1, 3, 5, 8]));
console.log(findFirstEven([1, 3, 5]));