const btn1 = document.querySelector("#insta");

btn1.addEventListener("click", () => {
    if (document.querySelector(".hideinsta").style.display == "grid") {
        document.querySelector(".hideinsta").style.display = "none"
    } else {
        document.querySelector(".hideinsta").style.display = "grid";

    }
});

const btn2 = document.querySelector("#WhatsApp");

btn2.addEventListener("click", () => {
    if (document.querySelector(".hidewhats").style.display == "grid") {
        document.querySelector(".hidewhats").style.display = "none"
    } else {
        document.querySelector(".hidewhats").style.display = "grid";

    }
});

const btn3 = document.querySelector("#Email");

btn3.addEventListener("click", () => {
    if (document.querySelector(".hideemail").style.display == "grid") {
        document.querySelector(".hideemail").style.display = "none"
    } else {
        document.querySelector(".hideemail").style.display = "grid";

    }
});