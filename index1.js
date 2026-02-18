function performTasks(number, cb1, cb2) {
    let result = cb1(number); 
    result = cb2(result); 
    console.log(result);      
}
function addFive(num) {
    return num + 5;
}
function multiplyByTwo(num) {
    return num * 2;
}
performTasks(10, addFive, multiplyByTwo);




function forEach(array, callback) {
    for (let i = 0; i < array.length; i++) {
        callback(array[i]);
    }
}
function printElement(element) {
    console.log(element);
}
const myArray = [1, 2, 3, 4, 5];
forEach(myArray, printElement);

function sayHello(name, callback) {
    setTimeout(function() {
        var message = "Hello, " + name ;
        callback(message);
    }, 1000);
}
function printMessage(msg) {
    console.log(msg);
}
sayHello("Sandeep", printMessage);



function checkEven(number, evenCallback, oddCallback) {
    if (number % 2 === 0) {
        evenCallback(number);
    } else {
        oddCallback(number);
    }
}
function handleEven(num) {
    console.log(num + " is Even");
}
function handleOdd(num) {
    console.log(num + " is Odd");
}
checkEven(4, handleEven, handleOdd);
checkEven(9, handleEven, handleOdd);