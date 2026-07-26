// ===============================
// Std 9 Warriors
// ===============================

// Dark Mode
const darkBtn = document.querySelector(".dark-btn");

if(localStorage.getItem("theme") === "dark"){
    document.body.classList.add("dark");
    darkBtn.textContent="☀️";
}

darkBtn.onclick=()=>{

    document.body.classList.toggle("dark");

    if(document.body.classList.contains("dark")){
        localStorage.setItem("theme","dark");
        darkBtn.textContent="☀️";
    }else{
        localStorage.setItem("theme","light");
        darkBtn.textContent="🌙";
    }

};

// ================= Search =================

const search=document.querySelector(".hero input");
const cards=document.querySelectorAll(".card");

search.addEventListener("keyup",()=>{

    let value=search.value.toLowerCase();

    cards.forEach(card=>{

        let text=card.innerText.toLowerCase();

        if(text.includes(value)){
            card.style.display="block";
        }else{
            card.style.display="none";
        }

    });

});

// ================= Smooth Scroll =================

document.querySelectorAll("nav a").forEach(link=>{

    link.onclick=(e)=>{

        if(link.hash!=""){

            e.preventDefault();

            document.querySelector(link.hash).scrollIntoView({
                behavior:"smooth"
            });

        }

    }

});

// ================= Scroll Animation =================

const observer=new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.style.opacity="1";
entry.target.style.transform="translateY(0px)";

}

});

},{threshold:.2});

document.querySelectorAll(".card,.quiz-box,.about,.contact").forEach(item=>{

item.style.opacity="0";
item.style.transform="translateY(50px)";
item.style.transition=".8s";

observer.observe(item);

});

// ================= Ripple Effect =================

document.querySelectorAll("button").forEach(btn=>{

btn.addEventListener("click",function(e){

const circle=document.createElement("span");

circle.classList.add("ripple");

const x=e.clientX-this.getBoundingClientRect().left;
const y=e.clientY-this.getBoundingClientRect().top;

circle.style.left=x+"px";
circle.style.top=y+"px";

this.appendChild(circle);

setTimeout(()=>{
circle.remove();
},600);

});

});

// ================= Quiz =================

const quizButtons=document.querySelectorAll(".quiz-box button");

quizButtons.forEach((btn,index)=>{

btn.onclick=()=>{

quizButtons.forEach(b=>{

b.style.background="#2563eb";

});

if(index==0){

btn.style.background="#10b981";

confetti();

}else{

btn.style.background="#ef4444";

}

}

});

// ================= Progress Bar =================

const progress=document.createElement("div");

progress.style.position="fixed";
progress.style.top="0";
progress.style.left="0";
progress.style.height="5px";
progress.style.background="#ffd54f";
progress.style.width="0%";
progress.style.zIndex="9999";

document.body.appendChild(progress);

window.addEventListener("scroll",()=>{

const total=document.documentElement.scrollHeight-window.innerHeight;

const current=(window.pageYOffset/total)*100;

progress.style.width=current+"%";

});

// ================= Back To Top =================

const topBtn=document.createElement("button");

topBtn.innerHTML="⬆";

topBtn.style.position="fixed";
topBtn.style.bottom="30px";
topBtn.style.right="30px";
topBtn.style.width="50px";
topBtn.style.height="50px";
topBtn.style.borderRadius="50%";
topBtn.style.border="none";
topBtn.style.background="#2563eb";
topBtn.style.color="#fff";
topBtn.style.fontSize="22px";
topBtn.style.cursor="pointer";
topBtn.style.display="none";

document.body.appendChild(topBtn);

window.onscroll=()=>{

if(scrollY>400){

topBtn.style.display="block";

}else{

topBtn.style.display="none";

}

}

topBtn.onclick=()=>{

window.scrollTo({

top:0,
behavior:"smooth"

});

};

// ================= Hero Typing =================

const heading=document.querySelector(".hero h1");

const text=heading.innerText;

heading.innerHTML="";

let i=0;

function type(){

if(i<text.length){

heading.innerHTML+=text.charAt(i);

i++;

setTimeout(type,60);

}

}

type();

// ================= Confetti =================

function confetti(){

for(let i=0;i<80;i++){

let div=document.createElement("div");

div.style.position="fixed";
div.style.left=Math.random()*100+"vw";
div.style.top="-20px";
div.style.width="8px";
div.style.height="8px";
div.style.background=`hsl(${Math.random()*360},100%,50%)`;
div.style.borderRadius="50%";
div.style.zIndex="9999";
div.style.transition="3s linear";

document.body.appendChild(div);

setTimeout(()=>{

div.style.transform=`translateY(${window.innerHeight+50}px) rotate(720deg)`;

},20);

setTimeout(()=>{

div.remove();

},3000);

}

}