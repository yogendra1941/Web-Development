// console.log(document.body);
// const bodyBackground = document.body;
// bodyBackground.style.backgroundColor = "green";

// 1st approch
// const box4 = document.getElementById('box-4');
// console.log(box4);

// 2nd approch
// const h1 = document.getElementsByTagName('h1');
// console.log(h1);

// 3rd approch
// const boxes = document.getElementsByClassName('box');
// console.log(boxes);


// Modifying HTML Elements
// const box1 = document.getElementById('box-1');
// box1.innerHTML = "yogendra";
// box1.innerHTML = "<h2>yogendra</h2>";
// box1.innerText = "yogendra"

// document.getElementById('box-1').innerText= "yogendra";
// document.getElementById('p').innerText="yogendra";

// const box1 = document.getElementById('box-1');
// box1.style.backgroundColor="yellow"

// const box2 = document.getElementById('box-2');
// box2.classList.add('circle') // here i use classList because more than one class name


// const box3 = document.getElementById('box-3');
// box3.classList.remove('circle')

// const boxes= document.getElementsByClassName('box');
// for(let i = 0; i<boxes.length; i++){
//     boxes[i].classList.add('circle')
// }
// box3.classList.remove('box')


// Creating a new element

// 1st is to get the access
// 2nd is the contents
// 3rd is appending

const newPara = document.createElement('p')
newPara.innerText="This is our new paragraph"

const cont = document.getElementById('cont');
cont.appendChild(newPara);

newPara.classList.add('box');
newPara.classList.add('circle');