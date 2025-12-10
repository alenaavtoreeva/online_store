// Основной скрипт для связывания модулей и обработки событий
document.addEventListener('DOMContentLoaded', function() {
    // Элементы DOM
    const productsGrid = document.getElementById('products-grid');
    const addProductBtn = document.getElementById('add-product-btn');
    const productModal = document.getElementById('product-modal');
    const closeModalBtn = document.getElementById('close-modal');
    const cancelModalBtn = document.getElementById('cancel-modal');
    const productForm = document.getElementById('product-form');
    const modalTitle = document.getElementById('modal-title');
    const promoCodeInput = document.getElementById('promo-code');
    const applyPromoBtn = document.getElementById('apply-promo');
    const checkoutBtn = document.getElementById('checkout-btn');

    // Инициализация страницы
    function init() {
        // Загружаем товары
        ProductsModule.renderProducts(productsGrid);
        
        // Обновляем отображение корзины
        CartModule.updateCartDisplay();
        
        // Назначаем обработчики событий
        setupEventListeners();
    }

    // Настройка обработчиков событий
    function setupEventListeners() {
        // Добавление товара в корзину
        productsGrid.addEventListener('click', function(e) {
            if (e.target.closest('.add-to-cart')) {
                const productId = parseInt(e.target.closest('.add-to-cart').dataset.id);
                CartModule.addToCart(productId);
            }
            
            // Редактирование товара
            if (e.target.closest('.edit-btn')) {
                const productId = parseInt(e.target.closest('.edit-btn').dataset.id);
                openEditModal(productId);
            }
        });

        // Управление корзиной - ОБНОВЛЕННЫЙ ОБРАБОТЧИК
        document.getElementById('cart-items').addEventListener('click', function(e) {
            const button = e.target.closest('button');
            if (!button) return;
            
            const productId = parseInt(button.dataset.id);
            
            if (button.classList.contains('increase')) {
                const item = CartModule.cart.find(item => item.id === productId);
                if (item) {
                    CartModule.updateQuantity(productId, item.quantity + 1);
                }
            } else if (button.classList.contains('decrease')) {
                const item = CartModule.cart.find(item => item.id === productId);
                if (item) {
                    CartModule.updateQuantity(productId, item.quantity - 1);
                }
            } else if (button.classList.contains('remove-btn')) {
                CartModule.removeFromCart(productId);
            }
        });

        // Кнопка добавления нового товара
        addProductBtn.addEventListener('click', function() {
            openAddModal();
        });

        // Закрытие модального окна
        closeModalBtn.addEventListener('click', closeModal);
        cancelModalBtn.addEventListener('click', closeModal);
        
        // Клик вне модального окна для закрытия
        window.addEventListener('click', function(e) {
            if (e.target === productModal) {
                closeModal();
            }
        });

        // Обработка формы товара
        productForm.addEventListener('submit', function(e) {
            e.preventDefault();
            saveProduct();
        });

        // Применение промокода
        applyPromoBtn.addEventListener('click', function() {
            const promoCode = promoCodeInput.value.trim();
            if (promoCode) {
                const result = CartModule.applyPromoCode(promoCode);
                alert(result.message);
                if (result.success) {
                    promoCodeInput.value = '';
                }
            } else {
                alert('Введите промокод');
            }
        });

        // Оформление заказа
        checkoutBtn.addEventListener('click', function() {
            CartModule.checkout();
        });
    }

    // Открытие модального окна для добавления товара
    function openAddModal() {
        modalTitle.textContent = 'Добавить новую игру';
        productForm.reset();
        document.getElementById('product-id').value = '';
        productModal.classList.remove('hidden');
    }

    // Открытие модального окна для редактирования товара
    function openEditModal(productId) {
        const product = ProductsModule.getProductById(productId);
        if (!product) return;

        modalTitle.textContent = 'Редактировать игру';
        document.getElementById('product-id').value = product.id;
        document.getElementById('product-name').value = product.name;
        document.getElementById('product-price').value = product.price;
        document.getElementById('product-image').value = product.image;
        document.getElementById('product-description').value = product.description || '';
        
        productModal.classList.remove('hidden');
    }

    // Закрытие модального окна
    function closeModal() {
        productModal.classList.add('hidden');
    }

    // Сохранение товара (добавление или обновление)
    function saveProduct() {
        const productId = document.getElementById('product-id').value;
        const productData = {
            name: document.getElementById('product-name').value,
            price: parseFloat(document.getElementById('product-price').value),
            image: document.getElementById('product-image').value,
            description: document.getElementById('product-description').value
        };

        if (productId) {
            // Редактирование существующего товара
            ProductsModule.updateProduct(parseInt(productId), productData);
        } else {
            // Добавление нового товара
            ProductsModule.addProduct(productData);
        }

        // Обновляем отображение товаров
        ProductsModule.renderProducts(productsGrid);
        
        // Закрываем модальное окно
        closeModal();
    }

    // Инициализация приложения
    init();
});