// Модуль для работы с корзиной
const CartModule = (function() {
    // Функция для загрузки корзины из localStorage
    function loadCartFromStorage() {
        const savedCart = localStorage.getItem('nintendoCart');
        return savedCart ? JSON.parse(savedCart) : [];
    }

    // Функция для сохранения корзины в localStorage
    function saveCartToStorage() {
        localStorage.setItem('nintendoCart', JSON.stringify(cart));
    }

    let cart = loadCartFromStorage();
    let discount = 0;
    let promoApplied = false;

    // Добавить товар в корзину
    function addToCart(productId, quantity = 1) {
        const product = ProductsModule.getProductById(productId);
        if (!product) return false;

        const existingItem = cart.find(item => item.id === productId);
        
        if (existingItem) {
            existingItem.quantity += quantity;
        } else {
            cart.push({
                id: product.id,
                name: product.name,
                price: product.price,
                image: product.image,
                quantity: quantity
            });
        }
        
        saveCartToStorage();
        updateCartDisplay();
        return true;
    }

    // Удалить товар из корзины
    function removeFromCart(productId) {
        const index = cart.findIndex(item => item.id === productId);
        if (index !== -1) {
            cart.splice(index, 1);
            saveCartToStorage();
            updateCartDisplay();
            return true;
        }
        return false;
    }

    // Изменить количество товара в корзине
    function updateQuantity(productId, newQuantity) {
        const item = cart.find(item => item.id === productId);
        if (item) {
            if (newQuantity <= 0) {
                removeFromCart(productId);
            } else {
                item.quantity = newQuantity;
                saveCartToStorage();
                updateCartDisplay();
            }
            return true;
        }
        return false;
    }

    // Получить общую стоимость корзины
    function getTotal() {
        return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    }

    // Получить количество товаров в корзине
    function getItemCount() {
        return cart.reduce((count, item) => count + item.quantity, 0);
    }

    // Применить промокод
    function applyPromoCode(code) {
        // Простая логика для демонстрации
        const promoCode = code.toLowerCase().trim();
        let discountPercent = 0;
        
        if (promoCode === "switch10") {
            discountPercent = 10;
        } else if (promoCode === "nintendo20") {
            discountPercent = 20;
        } else if (promoCode === "gamer30") {
            discountPercent = 30;
        }
        
        if (discountPercent > 0) {
            discount = (getTotal() * discountPercent) / 100;
            promoApplied = true;
            updateCartDisplay();
            return { success: true, message: `Промокод применен! Скидка ${discountPercent}%` };
        } else {
            return { success: false, message: "Неверный промокод" };
        }
    }

    // Сбросить скидку
    function resetDiscount() {
        discount = 0;
        promoApplied = false;
    }

    // Генерация HTML для товара в корзине
    function generateCartItem(item) {
        return `
            <div class="cart-item" data-id="${item.id}">
                <img src="${item.image}" alt="${item.name}" class="cart-item-image" onerror="this.src='https://via.placeholder.com/60x60/333333/FFFFFF?text=No+Img'">
                <div class="cart-item-details">
                    <div class="cart-item-title">${item.name}</div>
                    <div class="cart-item-price">${item.price} руб. × ${item.quantity}</div>
                    <div class="cart-item-controls">
                        <button class="quantity-btn decrease" data-id="${item.id}">-</button>
                        <span class="quantity">${item.quantity}</span>
                        <button class="quantity-btn increase" data-id="${item.id}">+</button>
                        <button class="remove-btn" data-id="${item.id}">
                            <i class="fas fa-trash"></i> Удалить
                        </button>
                    </div>
                </div>
            </div>
        `;
    }

    // Обновление отображения корзины
    function updateCartDisplay() {
        const cartItemsContainer = document.getElementById('cart-items');
        const cartCountElement = document.getElementById('cart-count');
        const cartTotalElement = document.getElementById('cart-total');
        const discountInfoElement = document.getElementById('discount-info');
        const discountAmountElement = document.getElementById('discount-amount');
        const finalTotalElement = document.getElementById('final-total');
        const checkoutBtn = document.getElementById('checkout-btn');

        // Обновляем количество товаров в корзине
        cartCountElement.textContent = getItemCount();

        // Очищаем и заполняем корзину
        cartItemsContainer.innerHTML = '';
        if (cart.length === 0) {
            cartItemsContainer.innerHTML = '<p>Корзина пуста</p>';
        } else {
            cart.forEach(item => {
                cartItemsContainer.innerHTML += generateCartItem(item);
            });
        }

        // Обновляем суммы
        const total = getTotal();
        const finalTotal = total - discount;
        
        cartTotalElement.textContent = `${total} руб.`;
        
        if (promoApplied) {
            discountInfoElement.classList.remove('hidden');
            discountAmountElement.textContent = `-${discount} руб.`;
        } else {
            discountInfoElement.classList.add('hidden');
        }
        
        finalTotalElement.textContent = `${finalTotal} руб.`;

        // Активируем/деактивируем кнопку оплаты
        checkoutBtn.disabled = cart.length === 0;
    }

    // Очистка корзины
    function clearCart() {
        cart = [];
        resetDiscount();
        saveCartToStorage();
        updateCartDisplay();
    }

    // Оформление заказа
    function checkout() {
        if (cart.length === 0) return false;
        
        const total = getTotal();
        const finalTotal = total - discount;
        
        alert(`Заказ оформлен! Сумма к оплате: ${finalTotal} руб.`);
        clearCart();
        return true;
    }

    return {
        cart, // Экспортируем cart для доступа извне
        addToCart,
        removeFromCart,
        updateQuantity,
        getTotal,
        getItemCount,
        applyPromoCode,
        resetDiscount,
        updateCartDisplay,
        clearCart,
        checkout
    };
})();