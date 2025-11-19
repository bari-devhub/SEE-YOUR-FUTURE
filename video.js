// Generate stars
const starsContainer = document.querySelector('.stars');
for (let i = 0; i < 140; i++) {
    const s = document.createElement('div');
    s.classList.add('star');
    s.style.left = Math.random() * 100 + 'vw';
    s.style.top = Math.random() * -200 + 'px';
    s.style.height = (60 + Math.random() * 90) + 'px';
    s.style.width = (1 + Math.random() * 2.5) + 'px';
    s.style.animationDuration = (3 + Math.random() * 4) + 's';
    const hue = Math.floor(Math.random() * 360);
    s.style.background = `linear-gradient(transparent, hsla(${hue},90%,70%,0.9), hsla(${(hue+40)%360},90%,70%,1))`;
    starsContainer.appendChild(s);
}

// Play video on button click
const video = document.getElementById('myVideo');
const playBtn = document.getElementById('playBtn');

playBtn.addEventListener('click', () => {
    video.style.display = 'block'; // show video
    video.play(); // play with sound
    playBtn.style.display = 'none'; // hide button
});
