
  const menuBtn = document.getElementById("menuBtn");
  const navUl = document.getElementById("navul");

  menuBtn.addEventListener("click", () => {
    navUl.classList.toggle("active");
  });

  // Optional: close menu after clicking a link
  navUl.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      navUl.classList.remove("active");
    });
  });

