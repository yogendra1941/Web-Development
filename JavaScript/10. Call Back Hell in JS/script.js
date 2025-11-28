// console.log("One");
// console.log("Two");
// console.log("Three");
// setTimeout(function(){
//     console.log("this will be executed after 3 seconds!");
// }, 3000)


// console.log("One");
// console.log("Two");
// setTimeout(function(){
//     console.log("this will be executed after 3 seconds!");
// }, 3000)
// console.log("Three");


// function getCandies(){
//     setTimeout(() => {
//         const candies = "🍬";
//         console.log("here is our candie", candies);
//         // return candies;
//     }, 3000);
// }
// console.log(getCandies());


function getCandies(callback1){
    setTimeout(() => {
        const candies = "🍬";
        console.log("In our getcandies method", candies);
        callback1(candies)
        // return candies;
    }, 3000);
}

function handOverKeys(candies ,callback2){
    setTimeout(() => {
        const keys = candies+ "🗝️";
        console.log("In our handOverKey method", keys);
        callback2(keys)
    }, 3000);
}

function onBoarding(keys, callback3){
    setTimeout(() => {
        const onboarded =keys + "🏢";
        console.log("In our onBoarding method", onboarded);
        callback3(onboarded)
    }, 3000);
}

// console.log(getCandies());
getCandies((candies)=>{
    handOverKeys(candies, (keys) => {
        onBoarding(keys, (onboarded)=> {
            console.log("Welcome to our restaurant", onboarded);
        })
    })
})
