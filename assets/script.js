// let elementBody = document.querySelector("body");

// console.log(elementBody);

// let fristEltinput =document.getElementById("firstColor");
// let secondEltinput =document.getElementById("secondColor");

// console.log(fristEltinput);

// console.log(secondEltinput);

// // événement
// fristEltinput.addEventListener("input" , (evt) => {
//     //    console.log(evt);
//     elementBody.style = `background : linear-gradient(to right ,${fristEltinput.value}, ${secondEltinput.value} )`;

//     document.querySelector("p").innerText=elementBody.style.background;

//  })





//   secondEltinput.addEventListener("input" , (evt) => {
  
//     elementBody.style = `background : linear-gradient(to right,${fristEltinput.value}, ${secondEltinput.value} )`;

// document.querySelector("p").innerText=elementBody.style.background;



//  })
 

let elementBody = document.querySelector("body");

console.log(elementBody);

let fristEltinput = document.getElementById("firstColor");
let secondEltinput = document.getElementById("secondColor");

console.log(fristEltinput);

console.log(secondEltinput);

// événement
fristEltinput.addEventListener("input", (evt) => {
    // console.log(evt);
    elementBody.style.setProperty("--c1", fristEltinput.value);
    elementBody.style.setProperty("--c2", secondEltinput.value);

    document.querySelector("p").innerText = `linear-gradient(120deg, #050014, ${fristEltinput.value}, #0800FF, #A000FF, ${secondEltinput.value}, #050014)`;
});

secondEltinput.addEventListener("input", (evt) => {
    elementBody.style.setProperty("--c1", fristEltinput.value);
    elementBody.style.setProperty("--c2", secondEltinput.value);

    document.querySelector("p").innerText = `linear-gradient(120deg, #050014, ${fristEltinput.value}, #0800FF, #A000FF, ${secondEltinput.value}, #050014)`;
});
