// tests/user.test.js
const { isValidName, isValidAge, formatWelcomeMessage, registerUser } = require('../src/user');

describe('Модульні тести (Unit)', () => {
    // Тест 1
    test('isValidName: повертає true для коректного імені', () => {
        expect(isValidName("Ivan")).toBe(true);
    });

    // Тест 2
    test('isValidName: повертає false, якщо є цифри', () => {
        expect(isValidName("Ivan2000")).toBe(false);
    });

    // Тест 3
    test('isValidAge: повертає true для 18+', () => {
        expect(isValidAge(20)).toBe(true);
    });
});

describe('Інтеграційні тести (Integration)', () => {
    // Тест 4: Перевірка успішної реєстрації (взаємодія всіх функцій)
    test('registerUser: успішна реєстрація', () => {
        const result = registerUser("Maria", 25);
        expect(result).toEqual({ status: 'success', msg: 'Welcome, Maria!' });
    });

    // Тест 5: Перевірка провалу через валідацію
    test('registerUser: помилка через вік', () => {
        const result = registerUser("Maria", 10); // Замала
        expect(result).toEqual({ status: 'error', msg: 'Too young or invalid age' });
    });
});