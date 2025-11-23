// let h1 = document.querySelector('h1');
// console.log(h1)



/*
var h1 = document.querySelector("h1"); //helps in selecting the HTML Body Element
console.log(h1)

h1.innerHTML = 'I am Batman' //helps you change the HTML content

h1.style.color = 'yellow'; //helps in changing the color of the element color



let box = document.querySelector("#box");

box.innerHTML = 'Vivek Mishra';
box.style.background = 'Blue';
box.style.color = 'red'
*/

// Event Listner Starting Now

// h1.addEventListener('dblclick', function(){
//     console.log("hello");
// })

// let h1 = document.querySelector("h1");
// let btn = document.querySelector("button");

// btn.addEventListener("dblclick", function(){
//     h1.innerHTML = "Surprise!";
// });


//Now, we can also select elements by ID or Class as well but we widely use Query selector only

// let h2 = document.getElementById("rkro");
// console.log(h2);




// Difference between querySelector and querySelectorAll is that All can select all and normal will select only the first element



//Assignment type #1

let inc = document.querySelector("#inc");
let decr = document.querySelector('#decr');
let h2 = document.querySelector("h2");

let a = 0;

inc.addEventListener('click', function(){
    a++

    h2.innerHTML = a;
})


decr.addEventListener("click", function(){
    a--;
    h2.innerHTML = a;
})