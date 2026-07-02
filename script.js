let password = "";
const correctPassword = "2227";

const dots = document.querySelectorAll(".dot");
const keys = document.querySelectorAll(".key");
const deleteBtn = document.getElementById("delete");
const loveBtn = document.getElementById("love");
const error = document.getElementById("error");

function updateDots(){

    dots.forEach((dot,index)=>{

        if(index<password.length){

            dot.classList.add("active");

        }else{

            dot.classList.remove("active");

        }

    });

}

function checkPassword() {
    if (password.length !== 4) return;

    if (password === correctPassword) {
heartExplosion();
        if (navigator.vibrate) navigator.vibrate(100);

        document.querySelector(".card").style.boxShadow =
            "0 0 40px #ff69b4";

        error.style.color = "#28a745";
        error.innerHTML = "❤️ Verifying....";

        setTimeout(() => {
            window.location.href = "video.html";
        }, 1500);

    } else {

        if (navigator.vibrate) navigator.vibrate([100,50,100]);

        error.innerHTML = "🥺 Wrong Password";

        password = "";
        updateDots();

        document.querySelector(".card").animate([
            {transform:"translateX(-8px)"},
            {transform:"translateX(8px)"},
            {transform:"translateX(-8px)"},
            {transform:"translateX(8px)"},
            {transform:"translateX(0px)"}
        ],{
            duration:350
        });

    }
}

keys.forEach(btn => {

    btn.addEventListener("click", () => {

        if(password.length < 4){

            password += btn.innerText;

            updateDots();

            checkPassword();

        }

    });

});

deleteBtn.addEventListener("click",()=>{

    password=password.slice(0,-1);

    updateDots();

});

loveBtn.addEventListener("click",()=>{

    error.innerHTML="❤️ I Love You ❤️";

});
/* Floating Hearts */

const hearts = document.querySelector(".hearts");

for(let i=0;i<35;i++){

    const heart=document.createElement("div");

    heart.className="heart";

    heart.innerHTML=["❤","💖","💕","💗"][Math.floor(Math.random()*4)];

    heart.style.left=(45+Math.random()*10)+"vw";

    heart.style.fontSize=(14+Math.random()*18)+"px";

    heart.style.animationDuration=(6+Math.random()*6)+"s";

    heart.style.animationDelay=Math.random()*5+"s";
heart.style.setProperty(
    "--drift",
    Math.random()*300-150
);
    hearts.appendChild(heart);

}
/* Subtitle Animation */

const texts=[
"Only you can unlock this surprise...",
"Made with love ❤️",
"For the prettiest girl 🌸",
"Happy Anniversary 💖"
];

let current=0;

setInterval(()=>{

current++;

if(current>=texts.length){

current=0;

}

document.querySelector(".subtitle").innerHTML=texts[current];

},3000);
document.querySelectorAll(".key").forEach(button=>{

button.addEventListener("click",()=>{

button.animate([

{

transform:"scale(1)"

},

{

transform:"scale(.88)"

},

{

transform:"scale(1)"

}

],{

duration:180

});

});

});
/* Sparkles */

const sparkleContainer=document.querySelector(".sparkles");

for(let i=0;i<45;i++){

const s=document.createElement("div");

s.className="spark";

s.style.left=Math.random()*100+"vw";

s.style.top=Math.random()*100+"vh";

s.style.animationDuration=(2+Math.random()*3)+"s";

s.style.animationDelay=Math.random()*3+"s";

sparkleContainer.appendChild(s);

}
/* Mouse Glow */

const glow=document.querySelector(".cursor-glow");

document.addEventListener("mousemove",(e)=>{

glow.style.left=e.clientX+"px";

glow.style.top=e.clientY+"px";

});

document.addEventListener("touchmove",(e)=>{

glow.style.left=e.touches[0].clientX+"px";

glow.style.top=e.touches[0].clientY+"px";

});
function heartExplosion(){

    for(let i=0;i<25;i++){

        const heart=document.createElement("div");

        heart.className="burst-heart";

        heart.innerHTML=Math.random()>0.5?"❤️":"💖";

        heart.style.left=(window.innerWidth/2)+"px";
        heart.style.top=(window.innerHeight/2)+"px";

        heart.style.setProperty(
            "--x",
            (Math.random()*500-250)+"px"
        );

        heart.style.setProperty(
            "--y",
            (Math.random()*500-250)+"px"
        );

        document.body.appendChild(heart);

        setTimeout(()=>{
            heart.remove();
        },1600);

    }

}
function heartExplosion() {

    for (let i = 0; i < 25; i++) {

        const heart = document.createElement("div");

        heart.className = "burst-heart";

        heart.innerHTML = Math.random() > 0.5 ? "❤️" : "💖";

        heart.style.left = (window.innerWidth / 2) + "px";
        heart.style.top = (window.innerHeight / 2) + "px";

        heart.style.setProperty("--x", (Math.random() * 500 - 250) + "px");
        heart.style.setProperty("--y", (Math.random() * 500 - 250) + "px");

        document.body.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 1600);
    }
}