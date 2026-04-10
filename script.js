const text = "Alisha... From the day you entered my life, everything feels brighter. Your smile is my favorite notification, your voice is my calm place. I don’t just like you… I choose you. Today and always. Will you be mine forever? 💫";
let i = 0;

function typeWriter(){
    if(i < text.length){
        document.getElementById("message").innerHTML += text.charAt(i);
        i++;
        setTimeout(typeWriter, 35);
    }
}
typeWriter();

function sayYes(){
    document.getElementById("celebrate").style.display="block";
    document.getElementById("bgMusic").play();
    createHearts();
}

const noBtn=document.getElementById("noBtn");
noBtn.addEventListener("mouseover",function(){
    noBtn.style.position="absolute";
    noBtn.style.left=Math.random()*80+"%";
    noBtn.style.top=Math.random()*80+"%";
});

function createHearts(){
    setInterval(()=>{
        const heart=document.createElement("div");
        heart.innerHTML="💖";
        heart.style.position="absolute";
        heart.style.left=Math.random()*100+"vw";
        heart.style.bottom="0";
        heart.style.fontSize="24px";
        heart.style.animation="float 6s linear infinite";
        document.body.appendChild(heart);
        setTimeout(()=>heart.remove(),6000);
    },300);
}

for(let i=0;i<40;i++){
    const p=document.createElement("div");
    p.classList.add("particle");
    p.style.left=Math.random()*100+"vw";
    p.style.bottom=Math.random()*100+"vh";
    p.style.animationDuration=(Math.random()*5+5)+"s";
    document.body.appendChild(p);
}