const openMenuBtn = document.getElementById("open-menu-btn");
const mobileMenu = document.querySelector(".mobile-menu");
const closeMenuBtn = document.getElementById("close-menu-btn");
const navLinks = mobileMenu.querySelectorAll(".nav-link");
// const navLinks1 = document.querySelectorAll(".mobile-menu .nav-link");

// console.log(navLinks);

const openMenuFunc = () => {
	// console.log("You clicked me");
	// TODO
	mobileMenu.classList.add("active");
};

const closeMenuFunc = () => {
	// console.log("You clicked me");
	// TODO
	if (mobileMenu.className.includes("active")) {
		mobileMenu.classList.remove("active");
	}
};

openMenuBtn.addEventListener("click", openMenuFunc);
closeMenuBtn.addEventListener("click", closeMenuFunc);

for (let i = 0; i < navLinks.length; i++) {
	navLinks[i].addEventListener("click", closeMenuFunc);
}

// function openMenuFunc() {
// 	console.log("You clicked me");
// }
