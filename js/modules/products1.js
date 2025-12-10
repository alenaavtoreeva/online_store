// Модуль для работы с товарами
const ProductsModule = (function() {
    // Функция для загрузки товаров из localStorage
    function loadProductsFromStorage() {
        const savedProducts = localStorage.getItem('nintendoProducts');
        if (savedProducts) {
            return JSON.parse(savedProducts);
        } else {
            // Инициализация начальных товаров с реальными изображениями
            return [
                {
                    id: 1,
                    name: "The Legend of Zelda: Breath of the Wild",
                    price: 3999,
                    image: "https://cdn02.nintendo-europe.com/media/images/10_share_images/games_15/nintendo_switch_4/H2x1_NSwitch_TheLegendOfZeldaBreathOfTheWild_image1280w.jpg",
                    description: "Открытый мир, полный загадок и приключений"
                },
                {
                    id: 2,
                    name: "Super Mario Odyssey",
                    price: 3499,
                    image: "https://cdn02.nintendo-europe.com/media/images/10_share_images/games_15/nintendo_switch_4/H2x1_NSwitch_SuperMarioOdyssey_image1280w.jpg",
                    description: "Приключения Марио в захватывающем путешествии по разным мирам"
                },
                {
                    id: 3,
                    name: "Animal Crossing: New Horizons",
                    price: 3799,
                    image: "https://cdn02.nintendo-europe.com/media/images/10_share_images/games_15/nintendo_switch_4/H2x1_NSwitch_AnimalCrossingNewHorizons_image1280w.jpg",
                    description: "Создайте свой идеальный остров и живите в гармонии с природой"
                },
                {
                    id: 4,
                    name: "Splatoon 3",
                    price: 4199,
                    image: "https://cdn02.nintendo-europe.com/media/images/10_share_images/games_15/nintendo_switch_4/H2x1_NSwitch_Splatoon3_image1280w.jpg",
                    description: "Командный шутер с уникальным стилем и механикой покраски"
                }
            ];
        }
    }

    let products = loadProductsFromStorage();

    // Функция для сохранения товаров в localStorage
    function saveProductsToStorage() {
        localStorage.setItem('nintendoProducts', JSON.stringify(products));
    }

    // Получить все товары
    function getAllProducts() {
        return products;
    }

    // Получить товар по ID
    function getProductById(id) {
        return products.find(product => product.id === parseInt(id));
    }

    // Добавить новый товар
    function addProduct(productData) {
        const newId = products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 1;
        const newProduct = {
            id: newId,
            ...productData
        };
        products.push(newProduct);
        saveProductsToStorage();
        return newProduct;
    }

    // Обновить товар
    function updateProduct(id, productData) {
        const index = products.findIndex(product => product.id === parseInt(id));
        if (index !== -1) {
            products[index] = { ...products[index], ...productData };
            saveProductsToStorage();
            return products[index];
        }
        return null;
    }

    // Удалить товар
    function deleteProduct(id) {
        const index = products.findIndex(product => product.id === parseInt(id));
        if (index !== -1) {
            products.splice(index, 1);
            saveProductsToStorage();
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