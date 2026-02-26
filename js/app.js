//toggle function for dark mode//
const body = document.body;
const toggleLight = document.querySelector(".toggle-btn");
const toggleIcon = document.querySelector(".toggle-con-elem");

toggleLight.addEventListener("click", () => {
  if (!body.classList.contains("dark-mode")) {
    body.classList.add("dark-mode");
    toggleIcon.innerHTML = '<i class="fa-solid fa-moon" ></i>';
  } else {
    body.classList.remove("dark-mode");
    toggleIcon.innerHTML = '<i class="fa-solid fa-sun "></i>';
  }
});
//toggle function for dark mode ends//

//togle navbar //

const navLink = document.querySelector(".nav-links");
const menuBarBtn = document.querySelector(".menu-bar");
menuBarBtn.addEventListener("click", () => {
  navLink.classList.toggle("active");
  menuBarBtn.querySelector("i").classList.toggle("fa-xmark");
});
