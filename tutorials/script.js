const bar =document.getElementById('bar');
const nav =document.getElementById('navbar');
const close=document.getElementById('close');

if(bar){
    bar.addEventListener('click',()=>{
        nav.classList.add( 'active');
    })
}

if(close){
    close.addEventListener('click',()=>{
        nav.classList.remove( 'active');
    })
}

function updateHeaderForUser() {
    const userEmail = localStorage.getItem('userEmail');
    const username = localStorage.getItem('username');
    
    if (userEmail) {
        // User is logged in
        const navbar = document.getElementById('navbar');
        const loginButton = navbar.querySelector('.login');
        if (loginButton) {
            loginButton.innerHTML = `<a href="#">${username}</a>`;
        }
        
        // Add logout option
        const logoutLi = document.createElement('li');
        logoutLi.innerHTML = '<a href="#" id="logout">Logout</a>';
        navbar.appendChild(logoutLi);
        
        document.getElementById('logout').addEventListener('click', (e) => {
            e.preventDefault();
            localStorage.removeItem('userEmail');
            localStorage.removeItem('username');
            window.location.reload();
        });
    }
}

// Add this function to check authentication
function checkAuth() {
    const userEmail = localStorage.getItem('userEmail');
    if (!userEmail) {
        const currentPage = window.location.pathname;
        if (currentPage.includes('cart.html')) {
            sessionStorage.setItem('previousPage', currentPage);
            window.location.href = '/login.html';
        }
    }
}

// Call this on page load
document.addEventListener('DOMContentLoaded', () => {
    checkAuth();
    updateHeaderForUser();
});

// Update the logout function
function logout() {
    fetch('/logout', { method: 'POST' })
        .then(() => {
            localStorage.removeItem('userEmail');
            localStorage.removeItem('username');
            window.location.href = '/index.html';
        })
        .catch(error => console.error('Error:', error));
}

const allProducts = [
    { id: 'f1', name: 'Cartoon Astronaut T-shirts', brand: 'adidas', price: 78, category: 't-shirts', img: 'img/f1.jpg' },
    { id: 'f2', name: 'Striped T-shirts', brand: 'adidas', price: 78, category: 't-shirts', img: 'img/f2.jpg' },
    { id: 'f3', name: 'Floral T-shirts', brand: 'adidas', price: 78, category: 't-shirts', img: 'img/f3.jpg' },
    { id: 'f4', name: 'Casual Shirts', brand: 'adidas', price: 78, category: 'shirts', img: 'img/f4.jpg' },
    { id: 'f5', name: 'Denim Jackets', brand: 'adidas', price: 78, category: 'jackets', img: 'img/f5.jpg' },
    { id: 'f6', name: 'Sportswear', brand: 'adidas', price: 78, category: 'sportswear', img: 'img/f6.jpg' },
    { id: 'f7', name: 'Winter Collection Jackets', brand: 'adidas', price: 78, category: 'jackets', img: 'img/f7.jpg' },
    { id: 'f8', name: 'Formal Wear', brand: 'adidas', price: 78, category: 'shirts', img: 'img/f8.jpg' },
    { id: 'n1', name: 'New Arrival T-shirts', brand: 'adidas', price: 78, category: 't-shirts', img: 'img/n1.jpg' },
    { id: 'n2', name: 'New Arrival Striped T-shirts', brand: 'adidas', price: 78, category: 't-shirts', img: 'img/n2.jpg' },
    { id: 'n3', name: 'New Arrival Floral T-shirts', brand: 'adidas', price: 78, category: 't-shirts', img: 'img/n3.jpg' },
    { id: 'n4', name: 'New Arrival Casual Shirts', brand: 'adidas', price: 78, category: 'shirts', img: 'img/n4.jpg' },
    { id: 'n5', name: 'New Arrival Denim Jackets', brand: 'adidas', price: 78, category: 'jackets', img: 'img/n5.jpg' },
    { id: 'n6', name: 'New Arrival Sportswear', brand: 'adidas', price: 78, category: 'sportswear', img: 'img/n6.jpg' },
    { id: 'n7', name: 'New Arrival Winter Collection Jackets', brand: 'adidas', price: 78, category: 'jackets', img: 'img/n7.jpg' },
    { id: 'n8', name: 'New Arrival Formal Wear', brand: 'adidas', price: 78, category: 'shirts', img: 'img/n8.jpg' }
];

// Autocomplete functionality for the search bar
const searchBar = document.getElementById('search-bar');

if (searchBar) {
    searchBar.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase();
        const suggestions = allProducts.filter(product =>
            product.name.toLowerCase().includes(searchTerm)
        );
        displaySuggestions(suggestions);
    });
}

function displaySuggestions(suggestions) {
    // For now, let's just log them to the console
    console.log('Search Suggestions:', suggestions);
    // In a real application, you would dynamically create a dropdown list here
}

// Product filtering and sorting functionality
const productContainer = document.querySelector('#product1 .pro-container');
const categoryFilter = document.getElementById('category-filter');
const sortBy = document.getElementById('sort-by');

function displayProducts(productsToDisplay) {
    if (!productContainer) return;
    productContainer.innerHTML = '';
    productsToDisplay.forEach(product => {
        const proDiv = document.createElement('div');
        proDiv.classList.add('pro');
        proDiv.setAttribute('onclick', `window.location.href='sproduct.html?id=${product.id}';`);
        proDiv.innerHTML = `
            <img src="${product.img}">
            <div class="des">
                <span>${product.brand}</span>
                <h5>${product.name}</h5>
                <div class="star">
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                </div>
                <h4>$${product.price}</h4>
            </div>
            <a href="#"><i class="fa-solid fa-cart-shopping"></i></a>
        `;
        productContainer.appendChild(proDiv);
    });
}

function applyFiltersAndSort() {
    let filteredProducts = [...allProducts];

    // Apply category filter
    const selectedCategory = categoryFilter ? categoryFilter.value : 'all';
    if (selectedCategory !== 'all') {
        filteredProducts = filteredProducts.filter(product => product.category === selectedCategory);
    }

    // Apply sorting
    const selectedSort = sortBy ? sortBy.value : 'default';
    if (selectedSort === 'price-asc') {
        filteredProducts.sort((a, b) => a.price - b.price);
    } else if (selectedSort === 'price-desc') {
        filteredProducts.sort((a, b) => b.price - a.price);
    } else if (selectedSort === 'name-asc') {
        filteredProducts.sort((a, b) => a.name.localeCompare(b.name));
    } else if (selectedSort === 'name-desc') {
        filteredProducts.sort((a, b) => b.name.localeCompare(a.name));
    }

    displayProducts(filteredProducts);
}

if (categoryFilter) {
    categoryFilter.addEventListener('change', applyFiltersAndSort);
}

if (sortBy) {
    sortBy.addEventListener('change', applyFiltersAndSort);
}

// Initial display of products on page load (only for shop.html)
document.addEventListener('DOMContentLoaded', () => {
    checkAuth();
    updateHeaderForUser();
    if (window.location.pathname.includes('shop.html')) {
        applyFiltersAndSort();
    } else if (window.location.pathname.includes('index.html')) {
        // For index.html, display a subset of products or featured products
        // For now, let's display all products but this can be refined later
        displayProducts(allProducts.slice(0, 8)); // Display first 8 products as featured
    }
});

// Cart functionality
function getCart() {
    const cart = localStorage.getItem('cart');
    return cart ? JSON.parse(cart) : [];
}

function saveCart(cart) {
    localStorage.setItem('cart', JSON.stringify(cart));
}

function addToCart(productId, quantity = 1) {
    let cart = getCart();
    const product = allProducts.find(p => p.id === productId);

    if (!product) {
        console.error('Product not found:', productId);
        return;
    }

    const existingItemIndex = cart.findIndex(item => item.productId === productId);

    if (existingItemIndex > -1) {
        cart[existingItemIndex].quantity += quantity;
    } else {
        cart.push({ productId: product.id, name: product.name, price: product.price, image: product.img, quantity: quantity });
    }
    saveCart(cart);
    updateCartIcon();
    alert(`${product.name} added to cart!`);
}

function updateCartIcon() {
    const cart = getCart();
    const cartIcon = document.querySelector('#lg-bag a');
    if (cartIcon) {
        const itemCount = cart.reduce((total, item) => total + item.quantity, 0);
        // This assumes a simple display, e.g., a number next to the bag icon
        // You might need to adjust your HTML/CSS to properly display this count
        if (itemCount > 0) {
            cartIcon.setAttribute('data-count', itemCount);
            cartIcon.style.position = 'relative';
            cartIcon.style.setProperty('--cart-count', `"${itemCount}"`);
            cartIcon.style.setProperty('--cart-count-display', 'block');
        } else {
            cartIcon.removeAttribute('data-count');
            cartIcon.style.setProperty('--cart-count-display', 'none');
        }
    }
}

// Call this on page load to update the cart icon
document.addEventListener('DOMContentLoaded', updateCartIcon);

// Functions for cart.html
function renderCart() {
    const tbody = document.getElementById('cart-items');
    if (!tbody) return; // Only run on cart.html
    tbody.innerHTML = '';
    let cart = getCart();
    let subtotal = 0;

    if (cart.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="6" style="text-align: center;">Your cart is empty</td>
            </tr>
        `;
        document.querySelector('#subtotal table tr:first-child td:last-child').textContent = `$0.00`;
        document.querySelector('#subtotal table tr:last-child td:last-child').textContent = `$0.00`;
        return;
    }

    cart.forEach(item => {
        const total = item.price * item.quantity;
        subtotal += total;

        tbody.innerHTML += `
            <tr>
                <td><a onclick="removeItem('${item.productId}')"><i class="far fa-times-circle"></i></a></td>
                <td><img src="${item.image}" alt="${item.name}"></td>
                <td>${item.name}</td>
                <td>$${item.price.toFixed(2)}</td>
                <td>
                    <input type="number" value="${item.quantity}" min="1"
                        onchange="updateQuantity('${item.productId}', this.value)">
                </td>
                <td>$${total.toFixed(2)}</td>
            </tr>
        `;
    });

    document.querySelector('#subtotal table tr:first-child td:last-child').textContent = `$${subtotal.toFixed(2)}`;
    document.querySelector('#subtotal table tr:last-child td:last-child').textContent = `$${subtotal.toFixed(2)}`;
}

function updateQuantity(productId, quantity) {
    let cart = getCart();
    const itemIndex = cart.findIndex(item => item.productId === productId);
    const newQuantity = parseInt(quantity);

    if (itemIndex > -1) {
        if (newQuantity > 0) {
            cart[itemIndex].quantity = newQuantity;
        } else {
            cart.splice(itemIndex, 1); // Remove item if quantity is 0
        }
        saveCart(cart);
        renderCart();
        updateCartIcon();
    }
}

function removeItem(productId) {
    updateQuantity(productId, 0);
}

// Call renderCart if on cart.html
if (window.location.pathname.includes('cart.html')) {
    document.addEventListener('DOMContentLoaded', renderCart);
}

// Product Detail Page (sproduct.html) functionality
function getProductIdFromUrl() {
    const params = new URLSearchParams(window.location.search);
    return params.get('id');
}

function loadProductDetails() {
    const productId = getProductIdFromUrl();
    if (!productId) return;

    const product = allProducts.find(p => p.id === productId);
    if (product) {
        document.getElementById('MainImg').src = product.img;
        document.querySelector('.single-pro-details h4').textContent = product.name;
        document.querySelector('.single-pro-details h2').textContent = `$${product.price.toFixed(2)}`;
        document.getElementById('review-product-id').value = productId;
        // You might want to update other details like brand, category, description here
    }
}

// Product Review functionality
function getProductReviews(productId) {
    const reviews = localStorage.getItem(`reviews_${productId}`);
    return reviews ? JSON.parse(reviews) : [];
}

function saveProductReviews(productId, reviews) {
    localStorage.setItem(`reviews_${productId}`, JSON.stringify(reviews));
}

function renderReviews(productId) {
    const reviewsList = document.getElementById('reviews-list');
    if (!reviewsList) return;

    const reviews = getProductReviews(productId);
    reviewsList.innerHTML = '';

    if (reviews.length === 0) {
        reviewsList.innerHTML = '<p>No reviews yet. Be the first to review this product!</p>';
        return;
    }

    reviews.forEach(review => {
        const reviewDiv = document.createElement('div');
        reviewDiv.classList.add('review-item');
        reviewDiv.innerHTML = `
            <strong>${review.name}</strong> - ${'★'.repeat(review.rating) + '☆'.repeat(5 - review.rating)}
            <p>${review.text}</p>
            <small>${new Date(review.date).toLocaleDateString()}</small>
        `;
        reviewsList.appendChild(reviewDiv);
    });
}

// Related Products functionality
function renderRelatedProducts(currentProductId, category) {
    const relatedProductsContainer = document.querySelector('#related-products .pro-container');
    if (!relatedProductsContainer) return;

    const relatedProducts = allProducts.filter(product =>
        product.category === category && product.id !== currentProductId
    ).slice(0, 4); // Display up to 4 related products

    if (relatedProducts.length > 0) {
        const tempProductContainer = productContainer; // Store original productContainer
        productContainer = relatedProductsContainer; // Temporarily change productContainer
        displayProducts(relatedProducts);
        productContainer = tempProductContainer; // Restore original productContainer
    } else {
        relatedProductsContainer.innerHTML = '<p>No related products found.</p>';
    }
}

if (window.location.pathname.includes('sproduct.html')) {
    document.addEventListener('DOMContentLoaded', () => {
        loadProductDetails();
        const productId = getProductIdFromUrl();
        if (productId) {
            renderReviews(productId);
            const currentProduct = allProducts.find(p => p.id === productId);
            if (currentProduct) {
                renderRelatedProducts(currentProduct.id, currentProduct.category);
            }
        }

        const addToCartBtn = document.getElementById('add-to-cart-btn');
        if (addToCartBtn) {
            addToCartBtn.addEventListener('click', () => {
                const quantity = parseInt(document.getElementById('product-quantity').value);
                addToCart(productId, quantity);
            });
        }

        const reviewForm = document.getElementById('review-form');
        if (reviewForm) {
            reviewForm.addEventListener('submit', (e) => {
                e.preventDefault();
                const reviewerName = document.getElementById('reviewer-name').value;
                const reviewRating = parseInt(document.getElementById('review-rating').value);
                const reviewText = document.getElementById('review-text').value;
                const reviewProductId = document.getElementById('review-product-id').value;

                if (!reviewerName || !reviewRating || !reviewText || !reviewProductId) {
                    alert('Please fill in all review fields.');
                    return;
                }

                let reviews = getProductReviews(reviewProductId);
                const newReview = {
                    name: reviewerName,
                    rating: reviewRating,
                    text: reviewText,
                    date: new Date().toISOString()
                };
                reviews.push(newReview);
                saveProductReviews(reviewProductId, reviews);
                renderReviews(reviewProductId);
                reviewForm.reset();
                alert('Review submitted successfully!');
            });
        }
    });
}

// Image Gallery functionality for sproduct.html
if (window.location.pathname.includes('sproduct.html')) {
    document.addEventListener('DOMContentLoaded', () => {
        var MainImg = document.getElementById("MainImg");
        var smallimg = document.getElementsByClassName("small-img");

        for (let i = 0; i < smallimg.length; i++) {
            smallimg[i].onclick = function() {
                MainImg.src = smallimg[i].src;
            };
        }
    });
}

// Wishlist functionality
function getWishlist() {
    const wishlist = localStorage.getItem('wishlist');
    return wishlist ? JSON.parse(wishlist) : [];
}

function saveWishlist(wishlist) {
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
}

function toggleWishlist(productId) {
    let wishlist = getWishlist();
    const productIndex = wishlist.indexOf(productId);

    if (productIndex > -1) {
        wishlist.splice(productIndex, 1);
        alert('Product removed from wishlist!');
    } else {
        wishlist.push(productId);
        alert('Product added to wishlist!');
    }
    saveWishlist(wishlist);
    updateWishlistIcons();
}

function updateWishlistIcons() {
    const wishlist = getWishlist();
    document.querySelectorAll('.fa-heart').forEach(icon => {
        const productId = icon.parentElement.getAttribute('onclick').match(/\(\'(.+)\'\)/)[1];
        if (wishlist.includes(productId)) {
            icon.classList.remove('fa-regular');
            icon.classList.add('fa-solid');
            icon.style.color = 'red';
        } else {
            icon.classList.remove('fa-solid');
            icon.classList.add('fa-regular');
            icon.style.color = '';
        }
    });
}

document.addEventListener('DOMContentLoaded', updateWishlistIcons);

// Quick View functionality
const quickViewModal = document.getElementById('quick-view-modal');
const closeButton = document.querySelector('.quick-view-modal .close-button');
const quickViewImage = document.getElementById('quick-view-image');
const quickViewName = document.getElementById('quick-view-name');
const quickViewBrand = document.getElementById('quick-view-brand');
const quickViewPrice = document.getElementById('quick-view-price');
const quickViewCategory = document.getElementById('quick-view-category');
const quickViewQuantity = document.getElementById('quick-view-quantity');
const quickViewAddToCartBtn = document.getElementById('quick-view-add-to-cart');

let currentQuickViewProductId = null;

function openQuickView(productId) {
    const product = allProducts.find(p => p.id === productId);
    if (!product) return;

    currentQuickViewProductId = productId;

    quickViewImage.src = product.img;
    quickViewName.textContent = product.name;
    quickViewBrand.textContent = product.brand;
    quickViewPrice.textContent = `$${product.price.toFixed(2)}`;
    quickViewCategory.textContent = product.category;
    quickViewQuantity.value = 1; // Reset quantity
    quickViewModal.style.display = 'flex';
}

function closeQuickView() {
    quickViewModal.style.display = 'none';
    currentQuickViewProductId = null;
}

if (closeButton) {
    closeButton.addEventListener('click', closeQuickView);
}

window.addEventListener('click', (event) => {
    if (event.target === quickViewModal) {
        closeQuickView();
    }
});

if (quickViewAddToCartBtn) {
    quickViewAddToCartBtn.addEventListener('click', () => {
        if (currentQuickViewProductId) {
            const quantity = parseInt(quickViewQuantity.value);
            addToCart(currentQuickViewProductId, quantity);
            closeQuickView();
        }
    });
}

// Attach quick view buttons to products (if on index.html or shop.html)
document.addEventListener('DOMContentLoaded', () => {
    if (window.location.pathname.includes('index.html') || window.location.pathname.includes('shop.html')) {
        document.querySelectorAll('.pro').forEach(productDiv => {
            const productId = productDiv.querySelector('a[onclick*="addToCart"]').onclick.toString().match(/\(\'(.+)\'\)/)[1];
            const quickViewBtn = document.createElement('button');
            quickViewBtn.textContent = 'Quick View';
            quickViewBtn.classList.add('normal', 'quick-view-btn');
            quickViewBtn.onclick = (e) => {
                e.stopPropagation(); // Prevent navigating to sproduct.html
                openQuickView(productId);
            };
            productDiv.appendChild(quickViewBtn);
        });
    }
});

// Newsletter subscription functionality
const newsletterForm = document.querySelector('#newsletter .form');
if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const emailInput = newsletterForm.querySelector('input[type="text"]');
        const email = emailInput.value;

        if (email && email.includes('@') && email.includes('.')) {
            alert(`Thank you for subscribing, ${email}!`);
            emailInput.value = '';
        } else {
            alert('Please enter a valid email address.');
        }
    });
}