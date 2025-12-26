/* ----------------------
   THEME SWITCHING
----------------------- */
function changeTheme(theme) {
    document.body.className = theme;
}

/* ----------------------
   RESPONSIVE NAV MENU
----------------------- */
function toggleMenu() {
    const navList = document.getElementById("navList");
    navList.style.display = navList.style.display === "flex" ? "none" : "flex";
}

/* ----------------------
   SECTION NAVIGATION
----------------------- */
function navigate(id) {
    document.querySelectorAll("section").forEach(s => s.classList.remove("active"));
    document.getElementById(id).classList.add("active");
}
