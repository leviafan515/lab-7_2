let button2 = document.querySelector('#btn2');  /* document.querySelector('#btn2') шукає елемент із id="btn2". */
button2.addEventListener('click', addCircle); /* Коли користувач натискає на кнопку — викликається функція addCircle */

function addCircle() { /* Оголошення функції*/
    let newCircle = document.createElement('div'); /* Створюємо новий елемент <div> */

    // Додаємо клас для стилів
    newCircle.classList.add('circle');   /* Додаємо клас "circle" до нового елемента для застосування стилів */

    // Додаємо до елемента task2
    let task2 = document.querySelector('#task2'); // Знаходимо елемент із id="task2"
    task2.appendChild(newCircle); /* Додаємо новий елемент як дочірній до елемента task2 */
}