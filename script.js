// Меню для телефона
const menuToggle = document.querySelector('.menu-toggle');
const navMenu = document.querySelector('nav ul');
menuToggle.addEventListener('click', () => {
  navMenu.classList.toggle('active');
});

// Корзина
let cartCount = 0;
const cartDisplay = document.getElementById('cart-count');
const buttons = document.querySelectorAll('.add-to-cart');

buttons.forEach(btn => {
  btn.addEventListener('click', () => {
    cartCount++;
    cartDisplay.textContent = cartCount;
  });
});


const products = document.querySelector('.products')

fetch('data.json')
  .then(response => response.json()) 
  .then(data => {
    data.forEach(element => {
      const card = document.createElement('div');
      card.classList.add('product-card');

      card.innerHTML = `
        <img src="${element.photo}" alt="${element.name}">
        <h3>${element.name}</h3>
        <p>${element.price} ₽</p>
      
      `;

      products.append(card);
    });
  })
  .catch(error => console.error("Ошибка загрузки JSON:", error));


