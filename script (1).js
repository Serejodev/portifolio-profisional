/* ========================================= */
/* NAVBAR INTELIGENTE */
/* ========================================= */

const navbar = document.querySelector('.navbar');

window.addEventListener('scroll',()=>{

if(window.scrollY > 50){

navbar.classList.add('active');

}

else{

navbar.classList.remove('active');

}

});

/* ========================================= */
/* TYPEWRITER */
/* ========================================= */


const textElement = document.querySelector(".typing");

const texts = [

"Desenvolvedor Roblox",

"Criador de Sistemas",

"Modelador 3D",

"Estudante de Python",

"Desenvolvedor Web"

];


let textIndex = 0;
let charIndex = 0;



function type(){


if(charIndex < texts[textIndex].length){

textElement.textContent += texts[textIndex].charAt(charIndex);

charIndex++;

setTimeout(type,100);

}

else{

setTimeout(erase,2000);

}


}



function erase(){


if(charIndex > 0){


textElement.textContent = texts[textIndex].substring(0,charIndex-1);


charIndex--;


setTimeout(erase,50);

}


else{


textIndex++;


if(textIndex >= texts.length){

textIndex = 0;

}


setTimeout(type,300);

}


}



document.addEventListener("DOMContentLoaded",()=>{


setTimeout(type,500);


});

const observer = new IntersectionObserver(entries=>{


entries.forEach(entry=>{


if(entry.isIntersecting){

entry.target.classList.add("show");

}

});


});



const hiddenElements = document.querySelectorAll(


'.card,.skill,.project,.sobre'


);



hiddenElements.forEach(el=>{


el.classList.add('hidden');


observer.observe(el);


});

const counters = document.querySelectorAll(".card h1");



counters.forEach(counter=>{


counter.innerText='0';



const updateCounter=()=>{


const target=+counter.getAttribute('data-target');


const c=+counter.innerText;



const increment=target/100;




if(c<target){

counter.innerText=`${Math.ceil(c+increment)}`;

setTimeout(updateCounter,30);

}



else{

counter.innerText=target+"+";

}



}



updateCounter();



});

#cursor


position:fixed;


width:20;

height:20;


border-radius50;


background:orange;


pointer-eventsnone;


z-index9999;


filter:blur(5);



transition:.05;



const cursor = document.getElementById("cursor");



document.addEventListener("mousemove",e=>{


cursor.style.left=e.clientX+"px";

cursor.style.top=e.clientY+"px";



});

const avatar = document.querySelector(".hero-image img");



document.addEventListener("mousemove",e=>{



const x = (window.innerWidth/2 - e.pageX)/40;

const y = (window.innerHeight/2 - e.pageY)/40;



avatar.style.transform =


`translate(${x}px,${y}px)`;


});


window.addEventListener("load",()=>{


setTimeout(()=>{


document.getElementById("loader").style.display='none';


},1500);


});
/* ===================================== */
/* ⭐ CARDS 3D */
/* ===================================== */

const cards = document.querySelectorAll(

'.card,.skill,.project'

);


cards.forEach(card=>{


card.addEventListener('mousemove',(e)=>{


const rect = card.getBoundingClientRect();



const x = e.clientX - rect.left;
const y = e.clientY - rect.top;



const centerX = rect.width/2;
const centerY = rect.height/2;



const rotateX = (y-centerY)/15;
const rotateY = (centerX-x)/15;




card.style.transform=`

perspective(1000px)

rotateX(${rotateX}deg)

rotateY(${rotateY}deg)

translateY(-10px)

`;



});



card.addEventListener('mouseleave',()=>{


card.style.transform=`

perspective(1000px)

rotateX(0)

rotateY(0)

translateY(0)

`;



});


});


const themeButton =

document.getElementById("themeToggle");




themeButton.onclick=()=>{


document.body.classList.toggle('light');



};
