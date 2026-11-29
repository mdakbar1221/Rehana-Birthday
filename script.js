const symbols=['💜','✨','🌸','💫','🎉','🦋'];
function celebrate(){for(let i=0;i<34;i++){const el=document.createElement('span');el.className='confetti';el.textContent=symbols[Math.floor(Math.random()*symbols.length)];el.style.left=Math.random()*100+'vw';el.style.animationDelay=Math.random()*1.1+'s';el.style.fontSize=(16+Math.random()*15)+'px';document.body.appendChild(el);setTimeout(()=>el.remove(),5000);}}
document.getElementById('openBtn').addEventListener('click',()=>{document.getElementById('message').scrollIntoView({behavior:'smooth'});celebrate();});
document.getElementById('confettiBtn').addEventListener('click',celebrate);
const music = document.getElementById("birthdayMusic");
const musicBtn = document.getElementById("musicBtn");

musicBtn.addEventListener("click", async () => {
    if (music.paused) {
        try {
            await music.play();
            musicBtn.textContent = "⏸ গান বন্ধ করো";
        } catch (error) {
            alert("Music চালু করা যায়নি। আবার চেষ্টা করো।");
        }
    } else {
        music.pause();
        musicBtn.textContent = "🎵 গান চালু করো";
    }
});
