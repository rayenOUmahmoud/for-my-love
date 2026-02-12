function goMemories(){
window.location.href="memories.html";
}

// hearts generator
setInterval(()=>{
const heart=document.createElement("div");
heart.className="heart";
heart.style.left=Math.random()*100+"vw";
heart.style.animationDuration=3+Math.random()*5+"s";
document.body.appendChild(heart);

setTimeout(()=>{
heart.remove();
},8000);
},300);
setTimeout(()=>{
document.getElementById("loveMsg").innerHTML =
"<br>I love you Hana… more than you imagine 💗";
},3000);
 
document.querySelectorAll(".media").forEach(m=>{

m.onclick=()=>{

popup.innerHTML="";

if(m.tagName=="IMG"){
popup.innerHTML=`<img src="${m.src}">`;
}else{
popup.innerHTML=`<video src="${m.src}" controls autoplay></video>`;
}

popup.style.display="flex";
}

});

popup.onclick=()=>{
popup.style.display="none";
popup.innerHTML="";
}

let message = `
I don’t love you because I need you.
<br><br>
I need you because I love you.
<br><br>
You’re not my option.
<br>
You’re my choice.
<br><br>
Even with distance.
<br>
Even with problems.
<br><br>
I choose you.
<br>
Every day.
`;

document.getElementById("msg").innerHTML = message;

function playSong(){
document.getElementById("song").play();
}
