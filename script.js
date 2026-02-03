// Enhanced JavaScript for interactivity

// ===== DARK MODE TOGGLE =====
const darkModeToggle = document.getElementById('dark-mode-toggle');
const body = document.body;

// Check for saved theme preference
if (localStorage.getItem('darkMode') === 'enabled') {
    body.classList.add('dark-mode');
    darkModeToggle.textContent = '☀️ Light Mode';
}

darkModeToggle.addEventListener('click', () => {
    body.classList.toggle('dark-mode');
    const isDark = body.classList.contains('dark-mode');
    localStorage.setItem('darkMode', isDark ? 'enabled' : 'disabled');
    darkModeToggle.textContent = isDark ? '☀️ Light Mode' : '🌙 Dark Mode';
});

// ===== GREETING CHANGE =====
function changeGreeting() {
    const nameHeading = document.getElementById('name');
    const currentText = nameHeading.innerText;
    nameHeading.innerText = currentText === 'Hi — I’m Pragati 👋' 
        ? 'Welcome to My Portfolio 😊' 
        : 'Hi — I’m Pragati 👋';
}

// Add click event to name heading
document.getElementById('name').addEventListener('click', changeGreeting);

// ===== SKILL HIGHLIGHT =====
function highlight(element) {
    element.classList.add('highlight');
}