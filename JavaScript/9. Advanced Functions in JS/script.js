// // Named function
// function greet1 (){
//     console.log("hey everyone");
// }
// greet1()

// // Anonymous Function / Function Expresson
// let greet2 = function(){
//     console.log("hey everyone");
// }
// greet2()

// // Arrow Function
// let greet3 = () => {
//     console.log("hey everyone");
// }
// greet3()
// // or
// let greet4 = () => console.log("hey everyone");
// greet4()


// const greet = (count) =>{
//     console.log("Hello All", count);
// }
// greet("Friends")


// const squre = (num) => {
//     return num * num
// }
// console.log(squre(6));
// // ya other way
// const squre = (num) => num * num
// console.log(squre(6));



// Callback Function
// const claculate = (a, b, operation) => {
//     return operation (a,b)
// }
// // console.log(claculate(2,4, function (n1, n2){
// //     return n1+n2
// // }));

// const summation = claculate(2,4, function (n1, n2){
//     return n1+n2;
// })
// console.log(summation);

// const subtraction = claculate(2,4, function (n1, n2){
//     return n1-n2;
// })
// console.log(subtraction);

// const multiplication = claculate(2,4, function (n1, n2){
//     return n1*n2;
// })
// console.log(multiplication);

// const divison = claculate(6,2, function(n1, n2){
//     return n1/n2
// })
// console.log(divison);

// const claculate = (a, b, operation) => {
//     return operation(a,b)
// }
// // anonymous - method 1
// const summation = claculate(2,3, function(n1, n2){
//     return n1+n2
// })
// console.log(summation);

// // named func - method 2
// function sub(a,b){
//     return a-b
// }
// const subtraction = claculate(2,3, sub)
// console.log(subtraction);

// // arrow func - method 3
// const mul = (a,b) => a*b
// // console.log(claculate(2,3,mul));
// const multiplication = claculate(2,3,mul)
// console.log(multiplication);


const arr = [2, 3, 5, 6, 7, 0, -3, -6, -4, -3];

// method 1
const printFirstNegativeNumber = (num) => num<0

// method 2
// const printFirstNegativeNumber = (num) => {
//     return num<0
// }

// method 3
// const printFirstNegativeNumber = (num) => {
//     if(num<0){
//         return num
//     }
// }

// const result = arr.find(printFirstNegativeNumber)
// console.log(result);

// const result = arr.indexOf(printFirstNegativeNumber)
// console.log(result);

arr.forEach((num, index)=>{
    console.log("Element",num, "index:",index);
})