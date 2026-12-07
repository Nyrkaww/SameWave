// Автоматически устанавливаем текущий год в подвале сайта

const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}
