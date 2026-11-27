let currentStep = 0;
const form = document.querySelector("form");
const prevBtn = document.querySelector("#prev");
const nextBtn = document.querySelector("#next");
const indicators = document.querySelectorAll(".indicator ul li");
const steps = document.querySelectorAll(".step");

function updateSteps() {
    if (currentStep === 0) {
        prevBtn.style.display = "none";
    } else {
        prevBtn.style.display = "block";
    }

    if (currentStep === steps.length - 1) {
        nextBtn.textContent = "Submit";
    } else {
        nextBtn.textContent = "Next";
    }

    indicators.forEach((el) => el.classList.remove("active"));
    for (let i = 0; i <= currentStep; i++) {
        indicators[i].classList.add("active");
    }

    steps.forEach((el) => el.classList.remove("active"));
    steps[currentStep].classList.add("active");
}

prevBtn.onclick = (e) => {
    e.preventDefault();
    if (currentStep > 0) {
        currentStep--;
        updateSteps();
    }
};

nextBtn.onclick = (e) => {
    e.preventDefault();
    const errors = [];

    steps[currentStep].querySelectorAll("input").forEach((input) => {
        if (input.value.trim() === "") {
            input.style.borderColor = "red";
            errors.push(input);
        } else {
            input.style.borderColor = "#eee";
        }
    });

    if (errors.length > 0) {
        return;
    }

    if (currentStep === steps.length - 1) {
        window.location.href = "submit.html";
        return;
    }

    currentStep++;
    updateSteps();
};

updateSteps();

