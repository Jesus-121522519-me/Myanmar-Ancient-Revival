// scroll event Control
window.onscroll = function () {
  showScrollButton();
};

function showScrollButton() {
  const btn = document.getElementById("scrollBtn");

  if (document.body.scrollTop > 300 || document.documentElement.scrollTop > 300) {
    btn.style.display = "block";
  } else {
    btn.style.display = "none";
  }
}

// Scroll-to-top action
function scrollToTop() {
  window.scrollTo({
    top: 0,
    behavior: 'smooth' // Smooth animation
  });
}
