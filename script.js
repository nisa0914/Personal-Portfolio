document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault();

  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;
  let message = document.getElementById("message").value;

  if (name && email && message) {
    document.getElementById("responseMsg").innerText =
      "✅ Thank you " + name + "! I will contact you soon.";
  } else {
    document.getElementById("responseMsg").innerText =
      "⚠ Please fill all fields.";
    document.getElementById("responseMsg").style.color = "red";
  }

  this.reset();
});
