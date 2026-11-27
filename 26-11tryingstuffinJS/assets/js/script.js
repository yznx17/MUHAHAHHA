// بسم الله الرحمن الرحيم

document.oncontextmenu = function () {
    return false;
}

window.oncontextmenu = function (menu) {
    document.querySelector(".menu").style.top = menu.clientY + "px";
    document.querySelector(".menu").style.left = menu.clientX + "px";
    document.querySelector(".menu").style.display = "grid";

}

window.onclick = function (hidemenu) {
    document.querySelector(".menu").style.display = "none";

}