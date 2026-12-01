// Mobile navigation toggle
const menuToggle = document.getElementById("menu-toggle");
const navMenu = document.getElementById("nav-menu");

if (menuToggle && navMenu) {
	menuToggle.addEventListener("click", function () {
		navMenu.classList.toggle("open");
	});
}

// Client testimonials switcher on the home page
const testimonials = [
	{
		quote: '"Thank you so much for healing my body towards healthy lifestyle and gain weight in few days... cure my under weight problem and fatty liver too."',
		client: "— Manohar Kumar",
	},
	{
		quote: '"I have lost 8kg in a couple of weeks, i am very thankful to Dr. Monika badhwar who gave me a diet which was easy to follow..."',
		client: "— Ritu Sharma",
	},
	{
		quote: '"I loose my inches inches and weight 7 kg in 2 months... My cholesterol medicine dropped and really I feel energetic now..."',
		client: "— Rampal Prasad",
	},
];

let currentTestimonialIndex = 0;
const quoteElement = document.getElementById("testimonial-quote");
const clientElement = document.getElementById("testimonial-client");
const prevButton = document.getElementById("prev-testimonial");
const nextButton = document.getElementById("next-testimonial");

function showTestimonial(index) {
	if (!quoteElement || !clientElement) {
		return;
	}
	const safeIndex =
		((index % testimonials.length) + testimonials.length) %
		testimonials.length;
	currentTestimonialIndex = safeIndex;
	quoteElement.textContent = testimonials[safeIndex].quote;
	clientElement.textContent = testimonials[safeIndex].client;
}

if (prevButton && nextButton) {
	prevButton.addEventListener("click", function () {
		showTestimonial(currentTestimonialIndex - 1);
	});

	nextButton.addEventListener("click", function () {
		showTestimonial(currentTestimonialIndex + 1);
	});
}

// Contact form validation and status message
const contactForm = document.getElementById("contact-form");
const formFeedback = document.getElementById("form-feedback");

if (contactForm && formFeedback) {
	contactForm.addEventListener("submit", function (event) {
		const nameInput = document.getElementById("full-name");
		const emailInput = document.getElementById("email-address");
		const phoneInput = document.getElementById("phone-number");
		const goalInput = document.getElementById("health-goal");
		const confirmCheckbox = document.getElementById("confirm-info");

		const nameValue = nameInput ? nameInput.value.trim() : "";
		const emailValue = emailInput ? emailInput.value.trim() : "";
		const phoneValue = phoneInput ? phoneInput.value.trim() : "";
		const goalValue = goalInput ? goalInput.value.trim() : "";
		const isChecked = confirmCheckbox ? confirmCheckbox.checked : false;

		if (
			nameValue.length < 2 ||
			emailValue === "" ||
			phoneValue.length < 7 ||
			goalValue === "" ||
			!isChecked
		) {
			event.preventDefault();
			formFeedback.textContent =
				"Please fill out all required fields accurately and check the confirmation box.";
			return;
		}

		formFeedback.textContent =
			"Opening your email app with your inquiry details...";
	});
}
