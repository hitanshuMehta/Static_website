document.addEventListener("DOMContentLoaded", () => {
  const loginBtn = document.getElementById("loginBtn");
  const loginSection = document.getElementById("loginSection");
  const closeBtn = document.getElementById("close");
  const form = document.getElementById("loginForm");

  loginBtn.addEventListener("click", () => {
    loginSection.style.display = "block";
  });

  closeBtn.addEventListener("click", () => {
    loginSection.style.display = "none";
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    alert(`Name: ${name}\nPassword: ${password}`);

    loginSection.style.display = "none";
    form.reset();
  });


  const menuBtn = document.getElementById("menu_btn");
  const navList = document.getElementById("list");

  menuBtn.addEventListener("click", () => {
    navList.classList.toggle("show");
  });

  document.querySelectorAll("#list a").forEach((link) => {
    link.addEventListener("click", () => {
      navList.classList.remove("show");
    });
  });


  const track = document.querySelector(".pizza-track");
  document.querySelector(".left").onclick = () => (track.scrollLeft -= 300);
  document.querySelector(".right").onclick = () => (track.scrollLeft += 300);
});
