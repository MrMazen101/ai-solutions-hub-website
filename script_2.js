const API_URL = "http://localhost:3000";

function setupHeroButton() {
  var btn = document.getElementById("hero-btn");
  if (!btn) return;

  var messages = [
    "See Our Services",
    "Let's Build Together",
    "Start Your AI Journey",
    "Explore What We Do"
  ];
  var index = 0;

  btn.addEventListener("click", function (e) {
    e.preventDefault(); 
    
    index = (index + 1) % messages.length;
    btn.textContent = messages[index];
    
    setTimeout(function() {
        window.location.href = "products.html";
    }, 600); 
  });
}

function loadProducts() {
  var tbody = document.getElementById("products-table-body");
  if (!tbody) return;

  fetch(API_URL + "/products")
    .then(readJson)
    // Without the local API, for example on a static host, read the same list from the file.
    .catch(() => fetch("db.json").then(readJson).then(data => data.products))
    .then(function(data) {
      tbody.innerHTML = ""; 
      
      data.forEach(function (item) {
        var row = document.createElement("tr");
        row.innerHTML =
          "<td>" + item.name + "</td>" +
          "<td>" + item.price + "</td>" +
          "<td>" + item.description + "</td>";
        tbody.appendChild(row);
      });
    })
    .catch(function(error) {
      console.error("Error loading products:", error);
      tbody.innerHTML = "<tr><td colspan='3' style='text-align:center; color:#ff9999;'>The services could not be loaded.</td></tr>";
    });
}

function readJson(response) {
  if (!response.ok) throw new Error("Request failed: " + response.status);
  return response.json();
}

function setupFormValidation() {
  var form = document.getElementById("contact-form");
  if (!form) return;

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    clearErrors();

    var name    = document.getElementById("name").value.trim();
    var email   = document.getElementById("email").value.trim();
    var message = document.getElementById("message").value.trim();
    var valid = true;

    if (!name) { showError("name-error", "Name is required"); valid = false; }
    if (!email) { showError("email-error", "Email is required"); valid = false; }
    else if (!email.includes("@") || !email.includes(".")) { showError("email-error", "Please enter a valid email"); valid = false; }
    if (!message) { showError("message-error", "Message is required"); valid = false; }

    if (valid) {
      var newMessage = {
        name: name,
        email: email,
        message: message,
        date: new Date().toLocaleString()
      };

      fetch(API_URL + "/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newMessage)
      })
      .then(readJson)
      .then(() => {
        showResult("✓ Message sent and saved to Database!");
        form.reset();
      })
      .catch(error => {
        console.error("Error saving message:", error);
        showResult("This is a demo without a server, so your message was checked but not sent.");
      });
    }
  });
}

function showResult(msg) {
  var result = document.getElementById("form-success");
  if (result) { result.textContent = msg; result.style.display = "block"; }
}

function showError(id, msg) {
  var el = document.getElementById(id);
  if (el) { el.textContent = msg; el.style.display = "block"; }
}

function clearErrors() {
  document.querySelectorAll(".error-msg").forEach(function (el) { el.style.display = "none"; });
  var success = document.getElementById("form-success");
  if (success) success.style.display = "none";
}

document.addEventListener("DOMContentLoaded", function () {
  setupHeroButton();
  setupFormValidation();
  loadProducts();
});