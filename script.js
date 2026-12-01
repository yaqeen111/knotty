
// KNOTTY WEBSITE

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', function(event) {
        const target = document.querySelector(this.getAttribute('href'));

        if (target) {
            event.preventDefault();
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Welcome message in the console
console.log("Welcome to KNOTTY! Too knotty to handle. ♡");
// FILTER PRODUCTS BY COLLECTION
const categoryCards = document.querySelectorAll('.category-card');
const productCards = document.querySelectorAll('.product-card');
const showAllButton = document.querySelector('.show-all');

function filterProducts(category) {
    productCards.forEach(card => {
        if (category === 'all' || card.dataset.category === category) {
            card.style.display = '';
        } else {
            card.style.display = 'none';
        }
    });

    categoryCards.forEach(cat => {
        cat.classList.toggle('active', cat.dataset.filter === category);
    });
}

categoryCards.forEach(card => {
    card.addEventListener('click', () => {
        filterProducts(card.dataset.filter);
    });
});

showAllButton.addEventListener('click', () => {
    filterProducts('all');
});
// LAZY LOADING FOR PRODUCT PHOTOS
document.querySelectorAll('.product-placeholder img').forEach(img => {
    img.setAttribute('loading', 'lazy');
});