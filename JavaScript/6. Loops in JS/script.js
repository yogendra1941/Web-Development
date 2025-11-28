// For Loop

// i++
// i = i+1
// i+=3 or i=i+3

// for(let i = 1; i<= 16; i++){
//     console.log("yogendra",i);
// }

// for(let i = 1; i<= 16; i+=4){
//     console.log("yogendra",i);
// }

// for(let i = 18; i>0; i--){
//     console.log("yogendra",i);
// }


// infinite loop
// // for(;;){
// //     console.log("i")
// // }


// While Loop;
console.log("While Loop");
let count1 = 0
while(count1<5){
    console.log("HI" ,count1);
    count1 +=2;
}

// DO While Loop
console.log("Do While Loop");
let count2 = 0;
do{
    console.log("Hello",count2);
    count2++;
}while(count2<5)

console.log("Condition False, one time run");
let count3 = 8;
do{
    console.log("Hello",count3);
    count3++;
}while(count3<5)


// Continue & break
console.log("Continue");
let count4 = 0;
while(count4<5){
    count4++;
    if(count4 == 2){
        continue;
    }
    console.log(count4);
}

console.log("Break");
let count5 = 0;
while(count5<5){
    count5++;
    if(count5 == 2){
        break;
    }
    console.log(count5);
}
