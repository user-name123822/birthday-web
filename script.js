function showPage(current, next) {
    document.getElementById(current).classList.remove("active");
    document.getElementById(next).classList.add("active");
}

// Page 1 → Page 2
document.getElementById("startBtn").onclick = function () {
    showPage("page1", "page2");
};

// Page 2 → Page 3
document.getElementById("cakeBtn").onclick = function () {
    showPage("page2", "page3");
};

// Page 3 → Page 4
document.getElementById("giftBtn").onclick = function () {
    showPage("page3", "page4");
};

// Page 4 → Page 5
document.getElementById("cardBtn").onclick = function () {
    showPage("page4", "page5");
};

// Page 5 → Page 6
document.getElementById("qrBtn").onclick = function () {
    showPage("page5", "page6");
};