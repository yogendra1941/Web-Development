// Events

// 1. Event Handlers
// (onclick, onload, onmouseover, onmouseout, onkeypress, onkeydown)

// function onClickFunc(){
//     console.log("The box has been clicked");
// }


// function keyPressEvent(){
//     console.log("The key has been hitted");
// }

// function onKeyUp(){
//     console.log("OnKeyUp");
// }

// function onKeyDown(){
//     console.log("OnKeyDown");
// }



// function firstFuncCall(){
//     console.log("func 1");
// }

// function secondFuncCall(){
//     console.log("func 2");
// }


// 2. Event Listner
// const box1 = document.getElementById('box-1');
// box1.addEventListener('click', ()=>{
//     console.log("click has been trigged - 1");
// })

// box1.addEventListener('click', ()=>{
//     console.log("click has been trigged - 2");
// })


// const box1 = document.getElementById('box-1');
// box1.addEventListener('click', (event)=>{
//     // console.log("click has been trigged - 1", event);
//     console.log("click has been trigged - 1", event.clientX, event.clientY);
// })

// box1.addEventListener('mousemove', (event)=>{
//     // console.log("click has been trigged - 1", event);
//     console.log("click has been trigged - 1", event.clientX, event.clientY);
// })

// box1.addEventListener('click', ()=>{
//     console.log("click has been trigged - 2");
// })


// bubbling and capture functionality
const box1 = document.getElementById('box-1');
box1.addEventListener('click', (event)=>{
    console.log("Box");
})
const cont = document.getElementById('cont');
box1.addEventListener('click', (event)=>{
    console.log("Container");
},true)