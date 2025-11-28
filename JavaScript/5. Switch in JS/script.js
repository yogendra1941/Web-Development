// Else-If Ladder
// const score = 20;
// if(score >= 90){
//     console.log("A+");
// }else if(score >= 80){
//     console.log("A");
// }else if(score >= 70){
//     console.log("B+")
// }else if(score >= 60){
//     console.log("B");
// }else{
//     console.log("Need to improve");
// }
// console.log("Last line of the program flow");


// Switch Condition
// const score = 50;
// switch(score){
//     case 90:
//         console.log("A+");
//         break;
//     case 80:
//         console.log("A");
//         break;
//     case 70:
//         console.log("B+");
//         break;
//     case 60:
//         console.log("B");
//         break;
//     default:
//         console.log("Need to Improve");
// }


const score = 50;
switch(score){
    case 90:
        console.log("A+");
        break;
    case 80:
        console.log("A");
        break;
    case 70:
        console.log("B+");
        break;
    case 60:
    case 50:
        console.log("B");
        break;
    default:
        console.log("Need to Improve");
}

const grade = "C";
switch(grade){
    case "A":
        console.log("Excellent Work");
        break;
    case "B":
        console.log("Good Work");
        break;
    case "C":
        console.log("Good");
        break;
    case "D":
    case "E":
        console.log("Need to Improve");
        break;
    default:
        console.log("Faild :-)");
}