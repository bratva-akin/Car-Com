// Sidebar dropdown

function sidebar(icon) {
  const list = document.querySelector("nav ul");
  if (icon.classList.contains("fa-bars")) {
    icon.classList.remove("fa-bars");
    icon.classList.add("fa-xmark");
    list.classList.add("top-[80px]", "opacity-100");
    list.classList.remove("top-[-400px]");
  } else {
    icon.classList.remove("fa-xmark");
    icon.classList.add("fa-bars");
    list.classList.remove("top-[80px]", "opacity-100");
    list.classList.add("top-[-400px]");
  }
}
