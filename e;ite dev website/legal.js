/* ==============================
===========
ELITEDEV LEGAL PAGE JAVASCRIPT
==============================
=========== */
document.addEventListener("
DOMContentLoaded", () => {
/* ==============================
=======
MOBILE MENU
==============================
======= */
const menuButton =
document.getElementById("
mobileMenuBtn");
const navLinks =
document.getElementById("navLinks");
if (menuButton && navLinks) {
menuButton.addEventListener("
click", () => {
navLinks.classList.toggle("
open");
if
(navLinks.classList.contains("open")) {
menuButton.innerHTML =
"✕";
} else {
menuButton.innerHTML =
"☰";
}
});
}
/* ==============================
=======
CLOSE MOBILE MENU AFTER CLICK
==============================
======= */
document.querySelectorAll(".navlinks a").forEach(link => {
link.addEventListener("click",
() => {
navLinks.classList.remove("
open");
if (menuButton) {
menuButton.innerHTML = "☰";
}
});
});
/* ==============================
=======
ACTIVE POLICY SIDEBAR
==============================
======= */
const sections =
document.querySelectorAll(".policysection");
const policyLinks =
document.querySelectorAll(".policylink");
const observer = new
IntersectionObserver(
entries => {
entries.forEach(entry => {
if
(entry.isIntersecting) {
const id =
entry.target.getAttribute("id");
policyLinks.forEach(link => {
link.classList.remove("active");
});
const activeLink =document.querySelector(
`.policylink[href="#${id}"]`
);
if (activeLink) {
activeLink.classList.add("active");
}
}
});
},
{
rootMargin: "-20% 0px -65%
0px"
}
);
sections.forEach(section => {
observer.observe(section);});
/* ==============================
=======
SMOOTH POLICY NAVIGATION
==============================
======= */
policyLinks.forEach(link => {
link.addEventListener("click",event => {
event.preventDefault();
const targetID =
link.getAttribute("href");
const target =
document.querySelector(
targetID);
if (target) {
target.scrollIntoView({
behavior: "smooth",
block: "start"
});
}
});
});
/* ==============================
=======
CURRENT YEAR
==============================
======= */
const yearElement =
document.getElementById("
currentYear");
if (yearElement) {
yearElement.textContent =
new Date().getFullYear();
}
/* ==============================
=======
UPDATE DATE
==============================
======= */
const dateElement =
document.getElementById("
lastUpdated");
if (dateElement) {
const date = new Date();
const formattedDate =
date.toLocaleDateString(
"en-US",
{
year: "numeric",
month: "long",
day: "numeric"
}
);
dateElement.textContent =
formattedDate;
}
})