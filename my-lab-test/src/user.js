// src/user.js

// --- Unit (Модульні) функції ---

function isValidName(name) {
    // Ім'я має бути не пустим і без цифр
    const hasNumbers = /\d/;
    return name.length > 0 && !hasNumbers.test(name);
}

function isValidAge(age) {
    // Вік від 18 до 100
    return age >= 18 && age <= 100;
}

function formatWelcomeMessage(name) {
    return `Welcome, ${name}!`;
}

// --- Integration (Інтеграційна) функція ---

function registerUser(name, age) {
    // Ця функція об'єднує попередні три
    if (!isValidName(name)) {
        return { status: 'error', msg: 'Invalid name' };
    }
    if (!isValidAge(age)) {
        return { status: 'error', msg: 'Too young or invalid age' };
    }
    
    // Якщо все ок - повертаємо привітання
    return { status: 'success', msg: formatWelcomeMessage(name) };
}

module.exports = { isValidName, isValidAge, formatWelcomeMessage, registerUser };