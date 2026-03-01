document.getElementById('repairForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    let isValid = true;
    const name = document.getElementById('name');
    const phone = document.getElementById('phone');
    const problem = document.getElementById('problem');
    
    // Simple Validation Logic
    if (name.value.trim().length < 2) {
        showError(name, "Please enter your full name.");
        isValid = false;
    } else {
        clearError(name);
    }

    const phoneRegex = /^(\+?\d{1,2}[- ]?)?\(?\d{3}\)?[- ]?\d{3}[- ]?\d{4}$/;
    if (!phoneRegex.test(phone.value.trim())) {
        showError(phone, "Please enter a valid phone number.");
        isValid = false;
    } else {
        clearError(phone);
    }

    if (problem.value.trim().length < 10) {
        showError(problem, "Please provide a bit more detail (min 10 chars).");
        isValid = false;
    } else {
        clearError(problem);
    }

    if (isValid) {
        // Form is valid - in a real app, you'd send this to a server
        document.getElementById('repairForm').classList.add('hidden');
        document.getElementById('successMsg').style.display = 'block';
        console.log("Form Submitted:", {
            name: name.value,
            phone: phone.value,
            problem: problem.value
        });
    }
});

function showError(input, message) {
    const group = input.parentElement;
    const errorDisplay = group.querySelector('.error-msg');
    errorDisplay.innerText = message;
    input.style.borderColor = "#dc3545";
}

function clearError(input) {
    const group = input.parentElement;
    const errorDisplay = group.querySelector('.error-msg');
    errorDisplay.innerText = "";
    input.style.borderColor = "#ccc";
}


/* Floating Chat Button */
const chatToggle = document.getElementById('chatToggle');
const chatMenu = document.getElementById('chatMenu');
const openIcon = document.querySelector('.open-icon');
const closeIcon = document.querySelector('.close-icon');

chatToggle.addEventListener('click', () => {
    chatMenu.classList.toggle('active');
    openIcon.classList.toggle('hidden');
    closeIcon.classList.toggle('hidden');
});

// Close menu if clicking outside
document.addEventListener('click', (e) => {
    if (!chatToggle.contains(e.target) && !chatMenu.contains(e.target)) {
        chatMenu.classList.remove('active');
        openIcon.classList.remove('hidden');
        closeIcon.classList.add('hidden');
    }
});