// some other code snippt
// Anonymous Function/ Function Expression
// Anonymous functions in JavaScript, by themselves, are not inherently global. Their scope and accessibility depend on how they are used.
let summation = function (r, k){
    const result = r + k;
    return result;
}
console.log(summation(20,30));


const a = 10;
const b = 2;
// const aPlusB = a+b;
// console.log("Result", aPlusB);
// summation(a,b); //global function This means it is accessible from anywhere
const resultAAndB = summation(a,b);
console.log(resultAAndB);


// some other code snippt
const x = 12;
const y = 6;
// const xPlusY = x+y;
// console.log("Result", xPlusY);
summation(x,y); //global function This means it is accessible from anywhere
console.log(summation(12,6));

// some other code snippt
const l = 20;
const k = 4;
// const lPlusK = l+k;
// console.log("Result", lPlusK);
summation(l,k); //global function This means it is accessible from anywhere

summation(20,23)

// // function

// // named function declared directly in the global scope (outside of any other function, block, or module) becomes a global function This means it is accessible from anywhere within your JavaScript code.
// // function def
// function summation(r,k){
//     const result = r+k;
//     console.log("Result", result);
//     return result;
// }
// // function call
// summation(20, 12);


// function greet (){
//     console.log("hey welcome to our house");
// }
// greet()

// function greet (username){
//     console.log("hey welcome to our house", username);
// }
// greet("yogendra")


// Nested Function 
// A nested function in JavaScript is not inherently global. Its scope is typically limited to the function in which it is defined. and we can call any external variable inside the function.

// let mul = 40
// function addSquares(x,y){
//     let res = 2;

//     console.log(mul); //we can call any external variable inside the function.
    
//     function square (num){
//         return num*num;
//     }
//     console.log(res);
//     console.log(square(5));
// }
// // console.log(res); // can't access outside the function
// addSquares(1,5);


function addSquares(x,y){
    const a = square(x)
    const b = square(y)

    function square (num){
        return num * num;
    }
    return a+b;
}
console.log(addSquares(2,5));
