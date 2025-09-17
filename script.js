// Toggle Navbar
function toggleMenu() {
  document.querySelector(".nav-links").classList.toggle("show");
}

// Contact Form (simple alert)
document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault();
  alert("Thank you! Your message has been sent.");
  this.reset();
});
