const toggle = document.getElementById("theme-toggle");
const icon = toggle.querySelector("i");
const body = document.body;

toggle.addEventListener("click", () => {
	body.classList.toggle("dark");
	const darkMode = body.classList.contains("dark");

	if (darkMode) {
		icon.classList.replace("fa-moon", "fa-sun");
		localStorage.setItem("theme", "dark");
	} else {
		icon.classList.replace("fa-sun", "fa-moon");
		localStorage.setItem("theme", "light");
	}
});
