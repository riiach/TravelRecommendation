document.addEventListener("DOMContentLoaded", () => {
  const elementToToggle = document.querySelector(".search-bar");
  const searchResult = document.querySelector(".search-result")
  const firstSection = document.querySelector("section"); // your first section

  const observer = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) {
      elementToToggle.classList.add("show");
      elementToToggle.classList.remove("fade-out");
      searchResult.classList.add("show");
      searchResult.classList.remove("fade-out");
    } else {
      elementToToggle.classList.remove("show");
      elementToToggle.classList.add("fade-out");
      searchResult.classList.remove("show");
      searchResult.classList.add("fade-out");
    }
  }, { threshold: 0.4 });

  observer.observe(firstSection);
});
