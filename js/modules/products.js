// Модуль для работы с товарами
const ProductsModule = (function() {
    // Инициализация начальных товаров с реальными изображениями
    let products = [
        {
            id: 1,
            name: "The Legend of Zelda: Breath of the Wild",
            price: 3999,
            image: "https://assets.nintendo.com/image/upload/c_fill,w_1200/q_auto:best/f_auto/dpr_2.0/ncom/software/switch/70010000000025/7137262b5a64d921e193653f8aa0b722925abc5680380ca0e18a5cfd91697f58",
            description: "Открытый мир, полный загадок и приключений"
        },
        {
            id: 2,
            name: "Super Mario Odyssey",
            price: 3499,
            image: "https://i.pinimg.com/originals/41/e0/eb/41e0ebeeaa88016fdd129be64294f487.jpg",
            description: "Приключения Марио в захватывающем путешествии по разным мирам"
        },
        {
            id: 3,
            name: "Animal Crossing: New Horizons",
            price: 3799,
            image: "https://images.stopgame.ru/games/logos/19614/c896x896/hhh32SBCHcWDIfBKbGFg5w/animal_crossing_new_horizons-square.jpg",
            description: "Создайте свой идеальный остров и живите в гармонии с природой"
        },
        {
            id: 4,
            name: "Splatoon 3",
            price: 4199,
            image: "https://i.ytimg.com/vi/S6Xxm97jPzQ/maxresdefault.jpg",
            description: "Командный шутер с уникальным стилем и механикой покраски"
        },
        {
            id: 5,
            name: "Mario Kart 8 Deluxe",
            price: 4299,
            image: "https://i.ytimg.com/vi/D_PooDl_5f4/maxresdefault.jpg",
            description: "Легендарные гонки с Марио и друзьями"
        },
        {
            id: 6,
            name: "Pokémon Legends: Arceus",
            price: 4599,
            image: "https://static0.gamerantimages.com/wordpress/wp-content/uploads/2023/01/pokemon-legends-arceus-1.jpg",
            description: "Новое приключение в мире покемонов"
        }
    ];

    // Получить все товары
    function getAllProducts() {
        return products;
    }

    // Получить товар по ID
    function getProductById(id) {
        return products.find(product => product.id === id);
    }

    // Добавить новый товар
    function addProduct(productData) {
        const newId = products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 1;
        const newProduct = {
            id: newId,
            ...productData
        };
        products.push(newProduct);
        return newProduct;
    }

    // Обновить товар
    function updateProduct(id, productData) {
        const index = products.findIndex(product => product.id === id);
        if (index !== -1) {
            products[index] = { ...products[index], ...productData };
            return products[index];
        }
        return null;
    }

    // Удалить товар
    function deleteProduct(id) {
        const index = products.findIndex(product => product.id === id);
        if (index !== -1) {
            products.splice(index, 1);
            return true;
        }
        return false;
    }

    // Генерация HTML для карточки товара
    function generateProductCard(product) {
        return `
            <div class="product-card" data-id="${product.id}">
                <img src="${product.image}" alt="${product.name}" class="product-image" onerror="this.src='https://via.placeholder.com/300x400/333333/FFFFFF?text=No+Image'">
                <div class="product-info">

                    <h3 class="product-title">${product.name}</h3>
                    <p class="product-price">${product.price} руб.</p>
                    <div class="product-actions">
                        <button class="btn btn-primary add-to-cart" data-id="${product.id}">
                            <i class="fas fa-cart-plus"></i> В корзину
                        </button>
                        <button class="edit-btn" data-id="${product.id}">
                            <i class="fas fa-edit"></i>
                        </button>
                    </div>
                </div>
            </div>
        `;
    }

    // Отображение всех товаров
    function renderProducts(container) {
        container.innerHTML = '';
        products.forEach(product => {
            container.innerHTML += generateProductCard(product);
        });
    }

    return {
        getAllProducts,
        getProductById,
        addProduct,
        updateProduct,
        deleteProduct,
        renderProducts,
        generateProductCard
    };
})();