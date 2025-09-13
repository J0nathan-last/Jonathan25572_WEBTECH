// =========================
// THEME TOGGLE SCRIPT
// =========================

// Wait for the DOM to load
document.addEventListener("DOMContentLoaded", () => {

    // Create a toggle button dynamically
    const toggleBtn = document.createElement("button");
    toggleBtn.textContent = "Toggle Theme";
    toggleBtn.id = "theme-toggle";
    toggleBtn.style.position = "fixed";
    toggleBtn.style.bottom = "20px";
    toggleBtn.style.right = "20px";
    toggleBtn.style.padding = "10px 20px";
    toggleBtn.style.border = "none";
    toggleBtn.style.borderRadius = "25px";
    toggleBtn.style.backgroundColor = "#58a6ff";
    toggleBtn.style.color = "#0d1117";
    toggleBtn.style.cursor = "pointer";
    toggleBtn.style.zIndex = "1000";
    toggleBtn.style.fontWeight = "bold";
    toggleBtn.style.transition = "opacity 0.3s ease";
    toggleBtn.onmouseover = () => toggleBtn.style.opacity = "0.8";
    toggleBtn.onmouseout = () => toggleBtn.style.opacity = "1";

    document.body.appendChild(toggleBtn);

    // Function to toggle theme
    toggleBtn.addEventListener("click", () => {
        document.body.classList.toggle("light-theme");
    });
});
