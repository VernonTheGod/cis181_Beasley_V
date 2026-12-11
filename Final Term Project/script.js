var OWNER_EMAIL = "youremail@example.com";

function greetVisitor() {
  alert("Welcome to Best Chicken in Chicago. This site compares Harold's, Uncle Remus, and Shark's. It does not take orders.");
}

function recommendSpot(data) {
  var scores = { harolds: 0, remus: 0, sharks: 0 };
  var sauce = data.get("sauce");
  if (sauce === "mild") { scores.harolds += 1; scores.remus += 1; }
  if (sauce === "lemon") { scores.sharks += 2; }
  if (sauce === "both") { scores.harolds += 1; scores.remus += 1; scores.sharks += 1; }
  if (data.get("food") === "half") { scores.harolds += 2; }
  if (data.get("food") === "wings") { scores.remus += 2; }
  if (data.get("food") === "fish") { scores.sharks += 2; }
  if (data.get("story") === "old") { scores.harolds += 2; }
  if (data.get("story") === "west") { scores.remus += 2; }
  if (data.get("story") === "new") { scores.sharks += 2; }
  var winner = "harolds";
  if (scores.remus > scores[winner]) { winner = "remus"; }
  if (scores.sharks > scores[winner]) { winner = "sharks"; }
  return winner;
}

var toggle = document.querySelector(".menu-toggle");
var nav = document.querySelector(".site-nav");
if (toggle && nav) {
  toggle.addEventListener("click", function () {
    var open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
  });
}
if (document.body.getAttribute("data-page") === "home") { greetVisitor(); }

var quiz = document.querySelector("#quiz");
var quizResult = document.querySelector("#quiz-result");
if (quiz && quizResult) {
  quiz.addEventListener("submit", function (event) {
    event.preventDefault();
    var winner = recommendSpot(new FormData(quiz));
    var picks = {
      harolds: { name: "Harold's Chicken", href: "harolds.html", why: "You leaned toward a half-chicken plate, mild sauce, or the oldest South Side story." },
      remus: { name: "Uncle Remus", href: "uncle-remus.html", why: "You leaned toward wings, mild sauce, or the West Side family story from 1969." },
      sharks: { name: "Shark's Fish & Chicken", href: "sharks.html", why: "You leaned toward lemon pepper, fish, or the newer Chicago chain." }
    };
    var pick = picks[winner];
    quizResult.hidden = false;
    quizResult.innerHTML = "<strong>Start with " + pick.name + ".</strong> " + pick.why + " <a href=\"" + pick.href + "\">Read that page</a>.";
  });
}

var contactForm = document.querySelector("#contact-form");
var contactError = document.querySelector("#contact-error");
if (contactForm && contactError) {
  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();
    var name = contactForm.name.value.trim();
    var email = contactForm.email.value.trim();
    var message = contactForm.message.value.trim();
    var spot = contactForm.spot.value;
    if (!name || !email || !message) {
      contactError.textContent = "Name, email, and message are all required.";
      return;
    }
    if (email.indexOf("@") === -1 || email.indexOf(".") === -1) {
      contactError.textContent = "Enter an email address that includes an @ symbol.";
      return;
    }
    var ready = confirm("Open your email app with this note about " + spot + "?");
    if (!ready) {
      contactError.textContent = "Message was not sent.";
      return;
    }
    contactError.textContent = "";
    window.location.href = "mailto:" + OWNER_EMAIL + "?subject=" + encodeURIComponent("Best Chicken in Chicago") + "&body=" + encodeURIComponent(name + " (" + email + ")\nSpot: " + spot + "\n\n" + message);
  });
}