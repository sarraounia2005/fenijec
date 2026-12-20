const slides = Array.from(document.querySelectorAll(".hero-slide"));
let activeSlide = 0;

if (slides.length > 1) {
    window.setInterval(() => {
        slides[activeSlide].classList.remove("active");
        activeSlide = (activeSlide + 1) % slides.length;
        slides[activeSlide].classList.add("active");
    }, 5000);
}

const titleElement = document.querySelector("#hero-title-text");
const acronymElement = document.querySelector("#hero-title-acronym");

if (titleElement && acronymElement) {
    const title = "Fédération Nigériennne des jeux d'échecs";
    const acronym = " (FENIJEC)";
    const fullText = title + acronym;
    const typingDuration = 8000;
    let characterIndex = 0;
    let typewriterInterval;

    const writeTitle = () => {
        const visibleText = fullText.slice(0, characterIndex);
        const titleLength = visibleText.length <= title.length
            ? visibleText.length
            : title.length;

        titleElement.textContent = visibleText.slice(0, titleLength);
        acronymElement.textContent = visibleText.length > title.length
            ? visibleText.slice(title.length)
            : "";

        characterIndex += 1;

        if (characterIndex > fullText.length) {
            window.clearInterval(typewriterInterval);
            window.setTimeout(startTypewriter, 3000);
        }
    };

    const startTypewriter = () => {
        characterIndex = 0;
        titleElement.textContent = "";
        acronymElement.textContent = "";
        typewriterInterval = window.setInterval(writeTitle, typingDuration / fullText.length);
    };

    startTypewriter();
}
