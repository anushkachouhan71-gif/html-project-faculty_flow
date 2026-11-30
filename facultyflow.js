/* JavaScript for FacultyFlow - two small functions only. */

/* 1. Search box: hides the cards that do not match what you typed. */
function filterCards(inputId, cardClass) {
    var text = document.getElementById(inputId).value.toLowerCase();
    var cards = document.getElementsByClassName(cardClass);
    for (var i = 0; i < cards.length; i++) {
        if (cards[i].textContent.toLowerCase().includes(text)) {
            cards[i].style.display = "";
        } else {
            cards[i].style.display = "none";
        }
    }
}

/* 2. Timetable dropdown: shows only the day you picked. */
function filterTimetable() {
    var chosen = document.getElementById("dayFilter").value;
    var rows = document.getElementsByClassName("timetable-day");
    for (var i = 0; i < rows.length; i++) {
        if (chosen == "all" || rows[i].getAttribute("data-day") == chosen) {
            rows[i].style.display = "";
        } else {
            rows[i].style.display = "none";
        }
    }
}
