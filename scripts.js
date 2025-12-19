// scripts.js - All JavaScript functionality for Sisyphus Gym

document.addEventListener('DOMContentLoaded', function() {
    // ======================
    // DARK/LIGHT MODE TOGGLE
    // ======================
    const toggleButton = document.getElementById('theme-toggle');
    const body = document.body;

    // Check for saved theme preference or default to light
    const savedTheme = localStorage.getItem('theme') || 'light-theme';
    body.classList.add(savedTheme);
    updateToggleText(savedTheme);

    // Toggle theme on button click
    if (toggleButton) {
        toggleButton.addEventListener('click', function() {
            if (body.classList.contains('light-theme')) {
                body.classList.replace('light-theme', 'dark-theme');
                localStorage.setItem('theme', 'dark-theme');
                updateToggleText('dark-theme');
            } else {
                body.classList.replace('dark-theme', 'light-theme');
                localStorage.setItem('theme', 'light-theme');
                updateToggleText('light-theme');
            }
        });
    }

    function updateToggleText(theme) {
        if (toggleButton) {
            toggleButton.textContent = theme === 'light-theme' ? 'Dark Mode' : 'Light Mode';
        }
    }

    // ======================
    // ACTIVE NAV LINK
    // ======================
    const currentPath = window.location.pathname.split('/').pop();
    const navLinks = document.querySelectorAll('.nav-right a');

    navLinks.forEach(link => {
        link.classList.remove('active');
        const linkPath = link.getAttribute('href');
        if (linkPath === currentPath) {
            link.classList.add('active');
        }
    });

    // ======================
    // AUTOMATIC SLIDESHOW
    // ======================
    let slideIndex = 0;
    showSlides();

    function showSlides() {
        // Get all slides
        let slides = document.getElementsByClassName("mySlides");
        
        // If no slides found, return (for pages without slideshow)
        if (slides.length === 0) return;
        
        // Hide all slides first
        for (let i = 0; i < slides.length; i++) {
            slides[i].style.display = "none";
        }
        
        // Move to next slide
        slideIndex++;
        
        // If at the end, go back to first slide
        if (slideIndex > slides.length) {
            slideIndex = 1;
        }
        
        // Show current slide
        slides[slideIndex - 1].style.display = "block";

        // Change slide every 4 seconds
        setTimeout(showSlides, 4000);
    }

    // ======================
    // FORM VALIDATION
    // ======================
    setupFormValidation();
});

// ======================
// FORM VALIDATION FUNCTION
// ======================
function setupFormValidation() {
    const form = document.getElementById('membership-form');
    if (!form) return;
    
    // Form elements
    const fields = {
        name: document.getElementById('full-name'),
        email: document.getElementById('email'),
        phone: document.getElementById('phone'),
        age: document.getElementById('age'),
        membership: document.getElementById('membership'),
        goals: document.getElementById('goals')
    };
    
    // Reset button
    const resetBtn = document.getElementById('reset-btn');
    if (resetBtn) {
        resetBtn.addEventListener('click', function() {
            clearErrors();
            const messageDiv = document.getElementById('message');
            if (messageDiv) {
                messageDiv.style.display = 'none';
            }
        });
    }
    
    // Form submission
    form.addEventListener('submit', function(event) {
        event.preventDefault();
        clearErrors();
        
        // Arrays for validation
        const errors = [];
        const errorMessages = [];
        
        // Check all required fields
        for (const field in fields) {
            if (fields[field] && !fields[field].value.trim()) {
                errors.push(field);
                errorMessages.push(`${field.replace('-', ' ')} is required`);
            }
        }
        
        // Email validation
        if (fields.email && fields.email.value && !isValidEmail(fields.email.value)) {
            errors.push('email');
            errorMessages.push('Please enter a valid email');
        }
        
        // Phone validation (simple: 10 digits)
        if (fields.phone && fields.phone.value && !isValidPhone(fields.phone.value)) {
            errors.push('phone');
            errorMessages.push('Please enter a valid phone number (10 digits minimum)');
        }
        
        // Age validation
        if (fields.age && fields.age.value) {
            const age = parseInt(fields.age.value);
            if (isNaN(age) || age < 16 || age > 100) {
                errors.push('age');
                errorMessages.push('Age must be a number between 16 and 100');
            }
        }
        
        // Show errors or success
        if (errors.length > 0) {
            // Use a loop to display errors
            for (let i = 0; i < errors.length; i++) {
                const errorField = errors[i];
                const errorElement = document.getElementById(`${errorField}-error`);
                if (errorElement && fields[errorField]) {
                    errorElement.textContent = errorMessages[i];
                    fields[errorField].classList.add('error-input');
                }
            }
            
            // Show error message
            const messageDiv = document.getElementById('message');
            if (messageDiv) {
                messageDiv.className = 'error-message';
                messageDiv.textContent = 'Please fix the errors above';
                messageDiv.style.display = 'block';
            }
            
        } else {
            // Show success
            const messageDiv = document.getElementById('message');
            if (messageDiv) {
                messageDiv.className = 'success-message';
                messageDiv.innerHTML = '<strong>Success!</strong> Form submitted.';
                messageDiv.style.display = 'block';
            }
            
            // Log data to console (instead of sending to server)
            console.log('Form Data Submitted:');
            for (const field in fields) {
                if (fields[field]) {
                    console.log(`${field}:`, fields[field].value);
                }
            }
            
            // Optional: Reset form after 3 seconds
            setTimeout(() => {
                form.reset();
                if (messageDiv) {
                    messageDiv.style.display = 'none';
                }
            }, 3000);
        }
    });
    
    // Helper functions
    function clearErrors() {
        // Clear error messages
        const errorElements = document.querySelectorAll('.error');
        errorElements.forEach(el => {
            el.textContent = '';
        });
        
        // Remove error styling
        const inputs = document.querySelectorAll('.error-input');
        inputs.forEach(el => {
            el.classList.remove('error-input');
        });
    }
    
    function isValidEmail(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }
    
    function isValidPhone(phone) {
        // Remove non-digits and check length
        const digits = phone.replace(/\D/g, '');
        return digits.length >= 10;
    }
}