
  function toggleDetails(id) {
    const section = document.getElementById(id);
    const btn = section.previousElementSibling;

    if (section.classList.contains("hidden")) {
      section.classList.remove("hidden");
      btn.textContent = "Hide Details";
    } else {
      section.classList.add("hidden");
      btn.textContent = "Show Details";
    }
  }
