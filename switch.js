// Kris Lee, 6/30/2026
"use strict";

const favMonth = prompt("What is your favorite month?", "April");

// Ensure favMonth is not empty or null
if (!favMonth || favMonth.trim() == "") {
    alert("You need to type something at least.");
    location.reload();
} else {
    switch(favMonth.toLowerCase()) {
        // Spring months
        case "march":
        case "april":
        case "may":
            alert("Spring is nice with everything blooming.");
            break;

        // Summer months
        case "june":
        case "july":
        case "august":
            alert("You enjoy the summer months!");
            break;

        // Fall months
        case "september":
        case "october":
        case "november":
            alert("Fall is fun with all of the pretty colors.");
            break;

        // Winter months
        case "december":
        case "january":
        case "february":
            alert("You love the winter months!");
            break;

        default:
            alert("Other months are interesting too!");
    }
}
