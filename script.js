  
        const starsContainer = document.querySelector('.stars');

        for (let i = 0; i < 140; i++) {
            const star = document.createElement('div');
            star.classList.add('star');

            star.style.left = Math.random() * 100 + "vw";
            star.style.top = Math.random() * -200 + "px";
            star.style.height = (60 + Math.random() * 90) + "px";
            star.style.width = (1 + Math.random() * 2.5) + "px";
            star.style.animationDuration = (3 + Math.random() * 4) + "s";

            const hue = Math.floor(Math.random() * 360);
            star.style.background = 
                `linear-gradient(
                    transparent,
                    hsla(${hue}, 90%, 70%, 0.9),
                    hsla(${(hue + 40) % 360}, 90%, 70%, 1)
                )`;

            starsContainer.appendChild(star);
        }
    