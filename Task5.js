document.addEventListener("DOMContentLoaded", () => {
  const faqCards = document.querySelectorAll(".faq-card");

  faqCards.forEach(card => {
    const btn = card.querySelector(".faq-question");
    btn.addEventListener("click", () => {
      faqCards.forEach(c => {
        if (c !== card) c.classList.remove("active");
      });

      card.classList.toggle("active");
    });
  });
});

function toggleTheme() {
  document.body.classList.toggle('dark');
  const btn = document.querySelector('.toggle-btn');
  const icon = btn.querySelector("i");

  if (document.body.classList.contains('dark')) {
    btn.innerHTML = '<i class="fa-solid fa-sun"></i> Light Mode';
  } else {
    btn.innerHTML = '<i class="fa-solid fa-moon"></i> Dark Mode';
  }
}
