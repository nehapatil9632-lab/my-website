

function sayNo() {

    document.getElementById("please").innerHTML =
    "Badboyy, smile na baby please 😭";

    // Hide the two original buttons
    document.querySelector("#page1 button").style.display = "none";

    document.querySelectorAll("#page1 button")[1].style.display = "none";

    // Add a YES button
    document.getElementById("please").innerHTML +=
    '<br><button onclick="sayYes()">Yesss! 💗</button>';
}


function sayYes() {

    document.getElementById("page1").classList.add("hidden");

    document.getElementById("happy").classList.remove("hidden");

}


function nextPage() {

    document.getElementById("happy").classList.add("hidden");

    document.getElementById("page2").classList.remove("hidden");

}
function openForgivenessPage() {
    openPage(3);
}

function hideAllPages() {

    for (let i = 1; i <= 9; i++) {

        const page = document.getElementById("page" + i);

        if (page) {
            page.classList.add("hidden");
        }

    }

}


function openPage(number) {

    hideAllPages();

    document.getElementById("page" + number)
        .classList.remove("hidden");

}


// FIRST QUESTION: NO -> TOFFEES

function showToffee() {
    openPage(4);
}


// TOFFEES: NO -> MOMOS

function showMomos() {
    openPage(5);
}


// MOMOS: NO -> CYCLE

function showCycle() {
    openPage(6);
}


// CYCLE: OKAY BYEE -> PLEADING CAT

function showPleading() {
    openPage(7);
}


// PLEADING CAT: NO -> WAITING PAGE

function showWaiting() {
    openPage(8);
}


// ANY YES -> HAPPY ENDING

function showHappy() {
    openPage(9);
}
