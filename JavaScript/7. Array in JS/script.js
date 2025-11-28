let varName = 123;
console.log(varName);

let arrName = [123, 456, 789]
console.log(arrName);


// let studentArray = ["abc", "xyz", "ijk"]
// // index num         0,      1,     2
// console.log(studentArray);
// console.log(studentArray[2]);  // index 2

let studentArray = ["abc", "xyz", "ijk", 123, true, function dummyFunc () {console.log("Dummy Function");}, {name: "yogendra", age: 21}]
// index num         0,      1,     2,     3,  4,      5,                                                        6
console.log(studentArray);
console.log(studentArray[5]);  // index 5

console.log(studentArray.length); // length

// let newArr = studentArray;

studentArray[2] = 20;
console.log(studentArray);

let newArr = studentArray;
console.log(newArr);
newArr[0] = "Student"
console.log(newArr);
console.log(studentArray);

console.log(studentArray.indexOf("xyz"));
console.log(studentArray.includes(20)); // it is present or not in array
console.log(studentArray.includes(456)); // is it present or not in array

console.log(studentArray);
studentArray.push("Laptop")
console.log(studentArray);

console.log(studentArray);
studentArray.unshift("Mobile")
console.log(studentArray);

console.log(studentArray);
studentArray.pop()
console.log(studentArray);

console.log(studentArray);
studentArray.shift()
console.log(studentArray);


let marks =   [98, 78, 65, 43, 66, 34, 22, 92];
// index num:- 0,   1,  2,  3, 4,   5,  6,  7
console.log(marks);

marks.sort();
console.log(marks);

let subArrMarks = marks.slice(2,6);
console.log(subArrMarks);


