
const mobileMenu = document.getElementById('mobile-menu');
const navLinks = document.querySelector('.nav-links');

if (mobileMenu) {
    mobileMenu.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });
}

const products = [
    { id: 1, name: "Silk Velvet Bed", price: "$89", icon: "fas fa-bed", tag: "Luxury" },
    { id: 2, name: "Organic Salmon Bites", price: "$24", icon: "fas fa-fish", tag: "Treats" },
    { id: 3, name: "Handcrafted Leather Collar", price: "$59", icon: "fas fa-paw", tag: "Accessory" },
    { id: 4, name: "Aromatic Grooming Kit", price: "$72", icon: "fas fa-soap", tag: "Spa" },
    { id: 5, name: "Designer Denim Jacket", price: "$45", icon: "fas fa-tshirt", tag: "Clothing" },
    { id: 6, name: "Smart Feeder", price: "$129", icon: "fas fa-robot", tag: "Tech" },
];

const sliderContainer = document.getElementById('productsSlider');
let currentIndex = 0;

function renderProducts() {
    if (!sliderContainer) return;
    sliderContainer.innerHTML = '';
    products.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <div class="product-img"><i class="${product.icon}"></i></div>
            <h4>${product.name}</h4>
            <p style="font-size:0.8rem; color:#8f9b85;">${product.tag}</p>
            <div class="price">${product.price}</div>
            <button class="btn-sm" data-id="${product.id}"><i class="fas fa-shopping-bag"></i> Get it</button>
        `;
        sliderContainer.appendChild(card);
    });

    document.querySelectorAll('.btn-sm').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            alert('✨ Added to your elegant cart! ✨');
        });
    });
}

function slideLeft() {
    if (sliderContainer) {
        sliderContainer.scrollBy({ left: -280, behavior: 'smooth' });
    }
}
function slideRight() {
    if (sliderContainer) {
        sliderContainer.scrollBy({ left: 280, behavior: 'smooth' });
    }
}

document.getElementById('prevBtn')?.addEventListener('click', slideLeft);
document.getElementById('nextBtn')?.addEventListener('click', slideRight);

const newsletterForm = document.getElementById('newsletterForm');
if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const emailInput = document.getElementById('newsEmail');
        if (emailInput.value.trim() !== '') {
            alert(`Thank you! Elegant updates sent to ${emailInput.value} 🐾`);
            emailInput.value = '';
        } else {
            alert('Please enter a beautiful email address.');
        }
    });
}

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href === "#" || href === "") return;
        const target = document.querySelector(href);
        if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            if (navLinks.classList.contains('active')) navLinks.classList.remove('active');
        }
    });
});

document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
});