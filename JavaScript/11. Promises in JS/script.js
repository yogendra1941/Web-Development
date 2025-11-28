// const ticket = new Promise (function(resolve, reject){
//     // const isBoarded = true;
//     const isBoarded = false;
//     if(isBoarded){
//         resolve("You are eligible to onboard")
//     }else{
//         reject("You are not eligible to onboard")
//     }
// })
// ticket.then((data)=> {
//     console.log("wohoo", data);
// }).catch((data)=>{
//     console.log("oh no", data);
// }).finally(()=>{
//     console.log("This will be executed all time");
// })

// function getCandies(){
//     return new Promise((resolve, reject)=>{
//         setTimeout(() => {
//         const candies = "🍬";
//         console.log("In our getcandies method", candies);
//         resolve(candies)
//     }, 3000);
//     })
// }
// console.log(getCandies());


// function getCandies(){
//     return new Promise((resolve, reject)=>{
//         resolve("success")
//     //     setTimeout(() => {
//     //     const candies = "🍬";
//     //     console.log("In our getcandies method", candies);
//     //     resolve(candies)
//     // }, 3000);
//     })
// }
// console.log(getCandies());

// function getCandies(){
//     return new Promise((resolve, reject)=>{
//         // reject("Denied")
//         setTimeout(() => {
//         const candies = "🍬";
//         // console.log("In our getcandies method", candies);
//         resolve(candies)
//     }, 3000);
//     })
// }
// // console.log(getCandies());


// function handOverKeys(candies){
//     return new Promise((resolve, reject)=>{
//         // reject("Denied")
//         setTimeout(() => {
//         const keys = candies+ "🗝️";
//         // console.log("In our handOverKeys method", keys);
//         // resolve(keys)
//         reject("Key not found")
//     }, 3000);
//     })
// }

// function onBoarding(keys){
//     return new Promise((resolve, reject)=>{
//         // reject("Denied")
//         setTimeout(() => {
//         const onboarded =keys + "🏢";
//         // console.log("In our onBoarding method", onboarded);
//         resolve(keys)
//     }, 3000);
//     })
// }
// getCandies().then((candies)=>{
//     console.log("Here is the candy", candies);
//     return handOverKeys (candies)
// }).then((keys)=>{
//     console.log("Here is the key", keys);
//     return onBoarding(keys)
// }).then((onboarded)=>{
//     console.log("welcome to the restaurant", onboarded);  
// }).catch((err)=>{
//     console.log("Error Occured :-(", err);
// }).finally(()=>{
//     console.log("Happy to assist you :-)");
// })




function getCandies(){
    return new Promise((resolve, reject)=>{
        // reject("Denied")
        setTimeout(() => {
        const candies = "🍬";
        // console.log("In our getcandies method", candies);
        resolve(candies)
    }, 3000);
    })
}
// console.log(getCandies());


function handOverKeys(candies){
    return new Promise((resolve, reject)=>{
        // reject("Denied")
        setTimeout(() => {
        const keys = candies+ "🗝️";
        // console.log("In our handOverKeys method", keys);
        // resolve(keys)
        reject("Key not found")
    }, 3000);
    })
}

function onBoarding(keys){
    return new Promise((resolve, reject)=>{
        // reject("Denied")
        setTimeout(() => {
        const onboarded =keys + "🏢";
        // console.log("In our onBoarding method", onboarded);
        resolve(keys)
    }, 3000);
    })
}
// async-await
// async function onboardClient() {
//     const candies = await getCandies();
//     console.log("Here is the candy", candies);

//     const keys = await handOverKeys(candies);
//     console.log("Here is the key", keys);

//     const onboarded = await onBoarding(keys);
//     console.log("welcome to the restaurant", onboarded);
// }
// onboardClient()


async function onboardClient() {
    try{
    const candies = await getCandies();
    console.log("Here is the candy", candies);

    const keys = await handOverKeys(candies);
    console.log("Here is the key", keys);

    const onboarded = await onBoarding(keys);
    console.log("welcome to the restaurant", onboarded);
    }
    catch(err){
        console.log("Error Occured,", err);
    }
    console.log("Happy to assist you :-)");
}
onboardClient()