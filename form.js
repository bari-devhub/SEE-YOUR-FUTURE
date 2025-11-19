    const starsContainer = document.querySelector('.stars');

    for (let i = 0; i < 140; i++) {
        const star = document.createElement('div');
        star.classList.add('star');

        star.style.left = Math.random() * 100 + "vw";
        star.style.top = Math.random() * -200 + "px";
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

    function submitForm() {
        let name = document.getElementById("name").value;
        let father = document.getElementById("father").value;
        let dob = document.getElementById("dob").value;
        let age = document.getElementById("age").value;
        let year = document.getElementById("year").value;

        // Form Validation (Retained)
        if (!/^[A-Za-z ]+$/.test(name) || name === "") {
            alert("Please enter a valid Name (letters only)");
            return;
        }

        if (!/^[A-Za-z ]+$/.test(father) || father === "") {
            alert("Please enter a valid Father Name (letters only)");
            return;
        }

        if (dob === "") {
            alert("Please enter Date of Birth");
            return;
        }

        if (!/^[0-9]+$/.test(age)) {
            alert("Please enter Age (numbers only)");
            return;
        }

        if (!/^[0-9]+$/.test(year)) {
            alert("Please enter Current Year (numbers only)");
            return;
        }

        location.href ="video.html";
    }