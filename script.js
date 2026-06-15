/**
 * TechSecond Store - Interactive Frontend JavaScript
 * Author: Antigravity Code Assistant
 * ==========================================================================
 */

// --- Laptop Catalog Database ---
const LAPTOP_DATA = [
    {
        id: 1,
        brand: 'asus',
        name: 'ASUS ROG Zephyrus G14 Gaming Laptop',
        image: 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&w=800&q=80',
        badge: '🔥 Best Seller',
        badgeClass: 'badge-best-seller',
        price: 14800000,
        specs: {
            processor: 'AMD Ryzen 7 5800HS (8 Core, Up to 4.4 GHz)',
            ram: '16GB DDR4 Dual-Channel 3200MHz',
            storage: '512GB SSD NVMe PCIe Gen3 x4',
            screen: '14" WQHD (2560x1440) IPS 120Hz',
            condition: 'Sangat Mulus (97% Physical Condition)'
        },
        fullSpecs: {
            gpu: 'NVIDIA GeForce RTX 3050 Ti 4GB GDDR6',
            battery: 'Battery Health 89% (Cycle Count 145)',
            os: 'Windows 11 Home Original',
            color: 'Eclipse Gray',
            defects: 'Tidak ada dent parah, hanya lecet pemakaian halus di cover bawah',
            inclusions: 'Laptop, Charger Asus Original 180W, Dus/Box ROG, Sleeve Case ROG',
            warranty: 'Garansi Mesin & Hardware Toko 3 Bulan'
        }
    },
    {
        id: 2,
        brand: 'macbook',
        name: 'Apple MacBook Pro 13" M2 (2022)',
        image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=800&q=80',
        badge: '⭐ Like New',
        badgeClass: 'badge-like-new',
        price: 16200000,
        specs: {
            processor: 'Apple M2 Chip (8-Core CPU / 10-Core GPU)',
            ram: '8GB Unified Memory (LPDDR5 RAM)',
            storage: '256GB SSD PCIe Ultra Fast',
            screen: '13.3" Retina Display with True Tone',
            condition: 'Mulus Sempurna (99% Like New No Scratch)'
        },
        fullSpecs: {
            gpu: 'Apple M2 Integrated 10-Core Graphics',
            battery: 'Battery Health 94% (Cycle Count 112)',
            os: 'macOS Sonoma Official Version',
            color: 'Space Gray',
            defects: 'Mulus total tanpa minus fungsi maupun kosmetik',
            inclusions: 'Laptop MacBook Pro, Charger Apple 67W USB-C, Kabel Type-C, Box Original',
            warranty: 'Garansi Toko 3 Bulan (Garansi Apple Resmi Baru Selesai)'
        }
    },
    {
        id: 3,
        brand: 'lenovo',
        name: 'Lenovo ThinkPad X1 Carbon Gen 9 Business',
        image: 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&w=800&q=80',
        badge: '⭐ Like New',
        badgeClass: 'badge-like-new',
        price: 11500000,
        specs: {
            processor: 'Intel Core i7-1165G7 (4 Core, Up to 4.7 GHz)',
            ram: '16GB LPDDR4x 4266MHz On-board',
            storage: '512GB SSD NVMe PCIe Gen4 x4',
            screen: '14" WUXGA IPS Touchscreen Matte Display',
            condition: 'Sangat Mulus (98% Physical Condition)'
        },
        fullSpecs: {
            gpu: 'Intel Iris Xe Graphics eligible',
            battery: 'Battery Health 91% (Baterai Tahan 6-8 Jam)',
            os: 'Windows 10 Pro Original (Ready to Win 11)',
            color: 'Matte Black Carbon Fiber',
            defects: 'Bekas pemakaian wajar kantor saja, keyboard backlight aman empuk',
            inclusions: 'Laptop ThinkPad, Charger Lenovo Type-C 65W, Tas Backpack ThinkPad',
            warranty: 'Garansi Mesin & Hardware Toko 3 Bulan'
        }
    },
    {
        id: 4,
        brand: 'dell',
        name: 'Dell XPS 13 9315 Premium Ultrabook',
        image: 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=800&q=80',
        badge: '💰 Harga Hemat',
        badgeClass: 'badge-harga-hemat',
        price: 10200000,
        specs: {
            processor: 'Intel Core i5-1230U (10 Core, Up to 4.4 GHz)',
            ram: '8GB LPDDR5 Dual-Channel 5200MHz',
            storage: '512GB SSD NVMe PCIe Gen4 x4',
            screen: '13.4" FHD+ (1920x1200) InfinityEdge Display',
            condition: 'Mulus Terawat (95% Physical Condition)'
        },
        fullSpecs: {
            gpu: 'Intel Iris Xe Graphics eligible',
            battery: 'Battery Health 87% (Baterai Tahan 4-5 Jam)',
            os: 'Windows 11 Home Original',
            color: 'Sky Blue Silver Tint',
            defects: 'Ada lecet halus tipis sekali di bagian luar (sudut atas) tidak mengganggu visual',
            inclusions: 'Laptop Dell XPS, Charger Dell Type-C 45W, Dus Box Coklat, Adapter USB-C to USB-A',
            warranty: 'Garansi Mesin & Hardware Toko 3 Bulan'
        }
    },
    {
        id: 5,
        brand: 'hp',
        name: 'HP Spectre x360 Convertible 14 OLED',
        image: 'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?auto=format&fit=crop&w=800&q=80',
        badge: '🔥 Best Seller',
        badgeClass: 'badge-best-seller',
        price: 12400000,
        specs: {
            processor: 'Intel Core i7-1165G7 (4 Core, Up to 4.7 GHz)',
            ram: '16GB LPDDR4x On-board 3733MHz',
            storage: '1TB (1000GB) SSD NVMe PCIe Gen3',
            screen: '13.5" WUXGA+ (3000x2000) OLED Touchscreen',
            condition: 'Mulus Mewah (97% Physical Condition)'
        },
        fullSpecs: {
            gpu: 'Intel Iris Xe Graphics eligible',
            battery: 'Battery Health 90% (Baterai Tahan 5-6 Jam)',
            os: 'Windows 11 Home Original',
            color: 'Nightfall Black with Copper Accents',
            defects: 'Hanya scratch mikro tidak terlihat di bezel bawah, touchscreen sangat sensitif',
            inclusions: 'Laptop HP Spectre, HP Tilt Pen Stylus, Charger Type-C 65W Original Leather Wrap, Exclusive HP Sleeve Case',
            warranty: 'Garansi Mesin & Hardware Toko 3 Bulan'
        }
    },
    {
        id: 6,
        brand: 'acer',
        name: 'Acer Predator Helios 300 Gaming Beast',
        image: 'https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?auto=format&fit=crop&w=800&q=80',
        badge: '🔥 Best Seller',
        badgeClass: 'badge-best-seller',
        price: 11900000,
        specs: {
            processor: 'Intel Core i7-10750H (6 Core, Up to 5.0 GHz)',
            ram: '16GB DDR4 Dual-Channel 2933MHz',
            storage: '512GB SSD NVMe PCIe + 1TB HDD SATA',
            screen: '15.6" FHD IPS 144Hz Refresh Rate',
            condition: 'Mulus Istimewa (94% Physical Condition)'
        },
        fullSpecs: {
            gpu: 'NVIDIA GeForce RTX 2060 6GB GDDR6',
            battery: 'Battery Health 83% (Wajar laptop gaming, tahan 2-3 jam)',
            os: 'Windows 10 Home Original (Ready to Win 11)',
            color: 'Abyssal Black Metal Body',
            defects: 'Sedikit cat mengelupas di tombol WASD, performa pendingin repasted thermal grizzly',
            inclusions: 'Laptop Acer Predator, Charger Predator Original 230W, Dus Predator Box, BackPack Predator',
            warranty: 'Garansi Mesin & Hardware Toko 3 Bulan'
        }
    },
    {
        id: 7,
        brand: 'asus',
        name: 'ASUS Zenbook 14 OLED UX3402 Sleek',
        image: 'https://images.unsplash.com/photo-1496181130204-7552cc14ac1a?auto=format&fit=crop&w=800&q=80',
        badge: '💰 Harga Hemat',
        badgeClass: 'badge-harga-hemat',
        price: 9500000,
        specs: {
            processor: 'Intel Core i5-1240P (12 Core, Up to 4.4 GHz)',
            ram: '8GB LPDDR5 On-board 4800MHz',
            storage: '512GB SSD NVMe PCIe Gen4 x4',
            screen: '14" 2.8K (2880x1800) OLED 90Hz 16:10',
            condition: 'Mulus Rapih (96% Physical Condition)'
        },
        fullSpecs: {
            gpu: 'Intel Iris Xe Graphics eligible',
            battery: 'Battery Health 88% (Baterai Tahan 5-7 Jam)',
            os: 'Windows 11 Home Original',
            color: 'Ponder Blue',
            defects: 'Baret tipis halus di bagian sudut sisi luar body aluminium laptop',
            inclusions: 'Laptop ASUS Zenbook, Charger ASUS Type-C 65W, Box Zenbook Original, Sleeve Case ASUS',
            warranty: 'Garansi Mesin & Hardware Toko 3 Bulan'
        }
    },
    {
        id: 8,
        brand: 'lenovo',
        name: 'Lenovo Legion 5 Pro 16 WQXGA Gaming',
        image: 'https://images.unsplash.com/photo-1531297484001-80022131f5a1?auto=format&fit=crop&w=800&q=80',
        badge: '⭐ Like New',
        badgeClass: 'badge-like-new',
        price: 13900000,
        specs: {
            processor: 'AMD Ryzen 7 5800H (8 Core, Up to 4.4 GHz)',
            ram: '16GB DDR4 Dual-Channel 3200MHz',
            storage: '1TB (1000GB) SSD NVMe Gen3 x4',
            screen: '16" WQXGA (2560x1600) IPS 165Hz G-Sync',
            condition: 'Mulus Terawat (98% Physical Condition)'
        },
        fullSpecs: {
            gpu: 'NVIDIA GeForce RTX 3060 6GB GDDR6 (TGP 130W)',
            battery: 'Battery Health 90% (Cycle Count 180)',
            os: 'Windows 11 Home Original',
            color: 'Storm Grey Aluminum Case',
            defects: 'Sangat terawat, no dent no dead pixel, keyboard 4-Zone RGB normal jaya',
            inclusions: 'Laptop Lenovo Legion, Charger Legion Original 300W, Dus Legion Box, Mouse Gaming Legion M300 RGB',
            warranty: 'Garansi Mesin & Hardware Toko 3 Bulan'
        }
    }
];

// --- Payment Details Database ---
const PAYMENT_ACCOUNTS = {
    BCA: { bank: 'Bank BCA', number: '8012-3456-7890', holder: 'PT TECHSECOND MEDIA UTAMA' },
    BRI: { bank: 'Bank BRI', number: '0021-01-001234-56-7', holder: 'PT TECHSECOND MEDIA UTAMA' },
    Mandiri: { bank: 'Bank Mandiri', number: '137-00-1234567-8', holder: 'PT TECHSECOND MEDIA UTAMA' },
    BNI: { bank: 'Bank BNI', number: '023-4567-890', holder: 'PT TECHSECOND MEDIA UTAMA' },
    Dana: { bank: 'DANA E-Wallet', number: '0812-3456-7890', holder: 'PT TECHSECOND MEDIA UTAMA' },
    OVO: { bank: 'OVO E-Wallet', number: '0812-3456-7890', holder: 'PT TECHSECOND MEDIA UTAMA' },
    GoPay: { bank: 'GoPay E-Wallet', number: '0812-3456-7890', holder: 'PT TECHSECOND MEDIA UTAMA' },
    ShopeePay: { bank: 'ShopeePay', number: '0812-3456-7890', holder: 'PT TECHSECOND MEDIA UTAMA' }
};

// --- App State ---
let currentSelectedLaptop = null;
let currentCheckoutQuantity = 1;
let currentPaymentMethod = '';

// --- DOM ELEMENTS ---
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger-menu');
const navMenu = document.getElementById('nav-menu');
const navLinks = document.querySelectorAll('.nav-link');
const laptopGrid = document.getElementById('laptop-grid');
const filterBtns = document.querySelectorAll('.filter-btn');

// Modals
const productDetailModal = document.getElementById('product-detail-modal');
const closeDetailModalBtn = document.getElementById('close-detail-modal');
const detailModalContent = document.getElementById('detail-modal-content');

const checkoutModal = document.getElementById('checkout-modal');
const closeCheckoutModalBtn = document.getElementById('close-checkout-modal');
const checkoutForm = document.getElementById('checkout-form');

const successModal = document.getElementById('success-modal');
const successCloseBtn = document.getElementById('success-close-btn');

// Checkout dynamic parts
const checkoutProductImg = document.getElementById('checkout-product-img');
const checkoutProductName = document.getElementById('checkout-product-name');
const checkoutProductSpecs = document.getElementById('checkout-product-specs');
const checkoutProductPrice = document.getElementById('checkout-product-price');
const checkoutQtyInput = document.getElementById('checkout-quantity');
const qtyMinusBtn = document.getElementById('qty-minus');
const qtyPlusBtn = document.getElementById('qty-plus');

const paymentMethodCards = document.querySelectorAll('.payment-method-card');
const paymentDetailsInfo = document.getElementById('payment-details-info');
const selectedBankName = document.getElementById('selected-bank-name');
const selectedBankNumber = document.getElementById('selected-bank-number');
const copyBankNumBtn = document.getElementById('copy-bank-num');

const priceUnitDisplay = document.getElementById('price-unit-display');
const priceQtyDisplay = document.getElementById('price-qty-display');
const priceTotalDisplay = document.getElementById('price-total-display');

// Checkout Inputs & Errors
const buyerNameInput = document.getElementById('buyer-name');
const buyerWhatsappInput = document.getElementById('buyer-whatsapp');
const buyerAddressInput = document.getElementById('buyer-address');

const nameError = document.getElementById('name-error');
const whatsappError = document.getElementById('whatsapp-error');
const addressError = document.getElementById('address-error');
const paymentError = document.getElementById('payment-error');

// Success Details Summary
const successInvoiceNum = document.getElementById('success-invoice-num');
const successProductName = document.getElementById('success-product-name');
const successTotalPrice = document.getElementById('success-total-price');
const successPaymentMethod = document.getElementById('success-payment-method');

// --- FORMAT CURRENCY INDONESIA (Rupiah) ---
function formatRupiah(number) {
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        maximumFractionDigits: 0
    }).format(number);
}

// --- INITIALIZE & RENDER CATALOG ---
function renderCatalog(filterBrand = 'all') {
    laptopGrid.innerHTML = '';
    
    const filteredLaptops = filterBrand === 'all' 
        ? LAPTOP_DATA 
        : LAPTOP_DATA.filter(laptop => laptop.brand === filterBrand);

    if (filteredLaptops.length === 0) {
        laptopGrid.innerHTML = `<div style="grid-column: 1/-1; text-align: center; padding: 40px; color: var(--text-secondary);">Tidak ada unit laptop tersedia untuk merek ini.</div>`;
        return;
    }

    filteredLaptops.forEach((laptop, index) => {
        const card = document.createElement('div');
        card.className = 'laptop-card scroll-reveal';
        // Add a slight delay staggering effect in CSS using style attribute
        card.style.transitionDelay = `${(index % 4) * 0.1}s`;
        
        card.innerHTML = `
            <div class="card-img-wrapper">
                <span class="card-badge ${laptop.badgeClass}">${laptop.badge}</span>
                <img src="${laptop.image}" alt="${laptop.name}" loading="lazy">
            </div>
            <div class="card-body">
                <span class="card-brand">${laptop.brand.toUpperCase()}</span>
                <h3 class="card-title">${laptop.name}</h3>
                
                <div class="card-specs">
                    <div class="spec-item"><i class="fa-solid fa-microchip"></i> <span>${laptop.specs.processor}</span></div>
                    <div class="spec-item"><i class="fa-solid fa-memory"></i> <span>${laptop.specs.ram}</span></div>
                    <div class="spec-item"><i class="fa-solid fa-hard-drive"></i> <span>${laptop.specs.storage}</span></div>
                    <div class="spec-item"><i class="fa-solid fa-laptop"></i> <span>${laptop.specs.screen}</span></div>
                    <div class="spec-item"><i class="fa-solid fa-circle-check"></i> <span>${laptop.specs.condition}</span></div>
                </div>
                
                <div class="card-price-wrapper">
                    <span class="price-label">Harga Spesial:</span>
                    <div class="card-price">${formatRupiah(laptop.price)}</div>
                </div>
                
                <div class="card-actions">
                    <button class="btn btn-secondary btn-detail" data-id="${laptop.id}">Lihat Detail</button>
                    <button class="btn btn-primary btn-buy" data-id="${laptop.id}">Beli Sekarang</button>
                </div>
            </div>
        `;
        laptopGrid.appendChild(card);
    });

    // Re-bind click event to buttons inside cards
    document.querySelectorAll('.btn-detail').forEach(btn => {
        btn.addEventListener('click', () => openDetailModal(parseInt(btn.getAttribute('data-id'))));
    });

    document.querySelectorAll('.btn-buy').forEach(btn => {
        btn.addEventListener('click', () => openCheckoutModal(parseInt(btn.getAttribute('data-id'))));
    });

    // Re-observe scroll elements as new cards have been added to the DOM
    initScrollReveal();
}

// --- CATALOG BRAND FILTER CONTROLLER ---
filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Switch active buttons style
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        const filterVal = btn.getAttribute('data-filter');
        
        // Add fade out animation effect, render, then fade in
        laptopGrid.style.opacity = '0';
        laptopGrid.style.transform = 'translateY(10px)';
        laptopGrid.style.transition = 'opacity 0.25s ease, transform 0.25s ease';
        
        setTimeout(() => {
            renderCatalog(filterVal);
            laptopGrid.style.opacity = '1';
            laptopGrid.style.transform = 'translateY(0)';
        }, 250);
    });
});

// --- STICKY NAVIGATION BAR & NAV LINK ACTIVE STATE ---
window.addEventListener('scroll', () => {
    // Sticky Class toggle
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

    // Dynamic Navigation link highlighter by position
    const scrollPosition = window.scrollY + 100;
    const sections = ['catalog', 'about', 'alamat'];
    
    sections.forEach(secId => {
        const secEl = document.getElementById(secId);
        if (secEl) {
            const secTop = secEl.offsetTop;
            const secHeight = secEl.offsetHeight;
            
            if (scrollPosition >= secTop && scrollPosition < secTop + secHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${secId}`) {
                        link.classList.add('active');
                    }
                });
            }
        }
    });

    // If we scroll way up to the top, highlight none or reset active
    if (window.scrollY < 200) {
        navLinks.forEach(link => link.classList.remove('active'));
    }
});

// Hamburger mobile menu toggler
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile drawer navbar on link click
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// --- MODAL HANDLING FUNCTION (Open/Close helper) ---
function toggleModal(modalEl, show = true) {
    if (show) {
        modalEl.classList.add('open');
        document.body.style.overflow = 'hidden'; // Lock background scrolling
    } else {
        modalEl.classList.remove('open');
        document.body.style.overflow = ''; // Unlock scrolling
    }
}

// Close modals when clicking backdrop overlay
[productDetailModal, checkoutModal, successModal].forEach(modal => {
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            toggleModal(modal, false);
        }
    });
});

// Close modals when clicking Esc key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        toggleModal(productDetailModal, false);
        toggleModal(checkoutModal, false);
        toggleModal(successModal, false);
    }
});

// --- 1. PRODUCT DETAIL POPUP MODAL ---
function openDetailModal(id) {
    const laptop = LAPTOP_DATA.find(item => item.id === id);
    if (!laptop) return;

    currentSelectedLaptop = laptop;

    // Populate Details Modal template markup
    detailModalContent.innerHTML = `
        <div class="product-detail-layout">
            <!-- Kiri: Preview Image -->
            <div class="detail-img-box">
                <img src="${laptop.image}" alt="${laptop.name}">
            </div>
            
            <!-- Kanan: Specs & Buy -->
            <div class="detail-info-box">
                <span class="badge-tag ${laptop.badgeClass}">${laptop.badge}</span>
                <h3>${laptop.name}</h3>
                
                <div class="detail-price-box">
                    <span>Harga Jual Nett:</span>
                    <h4>${formatRupiah(laptop.price)}</h4>
                </div>

                <h4 style="font-family:var(--font-secondary); font-size:14px; margin-bottom:10px;"><i class="fa-solid fa-list-check blue-text"></i> Spesifikasi Teknis</h4>
                <table class="detail-specs-table">
                    <tr><td>Processor</td><td>${laptop.specs.processor}</td></tr>
                    <tr><td>RAM</td><td>${laptop.specs.ram}</td></tr>
                    <tr><td>Penyimpanan</td><td>${laptop.specs.storage}</td></tr>
                    <tr><td>Kartu Grafis</td><td>${laptop.fullSpecs.gpu}</td></tr>
                    <tr><td>Layar</td><td>${laptop.specs.screen}</td></tr>
                    <tr><td>Kondisi Baterai</td><td>${laptop.fullSpecs.battery}</td></tr>
                    <tr><td>Sistem Operasi</td><td>${laptop.fullSpecs.os}</td></tr>
                    <tr><td>Warna Unit</td><td>${laptop.fullSpecs.color}</td></tr>
                </table>

                <div class="extra-info-list">
                    <div class="extra-info-item"><i class="fa-solid fa-circle-check"></i> <strong>Kondisi Fisik:</strong> ${laptop.specs.condition}</div>
                    <div class="extra-info-item"><i class="fa-solid fa-circle-info"></i> <strong>Detail Minus:</strong> ${laptop.fullSpecs.defects}</div>
                    <div class="extra-info-item"><i class="fa-solid fa-box-open"></i> <strong>Kelengkapan:</strong> ${laptop.fullSpecs.inclusions}</div>
                    <div class="extra-info-item"><i class="fa-solid fa-shield-halved"></i> <strong>Garansi Unit:</strong> ${laptop.fullSpecs.warranty}</div>
                </div>

                <div class="detail-actions">
                    <button class="btn btn-primary" id="btn-buy-from-detail"><i class="fa-solid fa-bag-shopping"></i> Beli Sekarang</button>
                </div>
            </div>
        </div>
    `;

    toggleModal(productDetailModal, true);

    // Bind checkout action button from detail modal
    document.getElementById('btn-buy-from-detail').addEventListener('click', () => {
        toggleModal(productDetailModal, false);
        // Add a micro timeout for smoother overlay crossfade transitions
        setTimeout(() => {
            openCheckoutModal(laptop.id);
        }, 300);
    });
}

closeDetailModalBtn.addEventListener('click', () => toggleModal(productDetailModal, false));

// --- 2. CHECKOUT SYSTEM POPUP MODAL ---
function openCheckoutModal(id) {
    const laptop = LAPTOP_DATA.find(item => item.id === id);
    if (!laptop) return;

    currentSelectedLaptop = laptop;
    currentCheckoutQuantity = 1;
    currentPaymentMethod = '';

    // Clear previous checkout validation styles & warnings
    [buyerNameInput, buyerWhatsappInput, buyerAddressInput].forEach(inp => {
        inp.classList.remove('error');
    });
    [nameError, whatsappError, addressError, paymentError].forEach(err => {
        err.classList.remove('active');
    });

    // Reset payment cards highlight
    paymentMethodCards.forEach(card => card.classList.remove('active'));
    paymentDetailsInfo.style.display = 'none';

    // Reset inputs
    buyerNameInput.value = '';
    buyerWhatsappInput.value = '';
    buyerAddressInput.value = '';

    // Populate checkout item summary
    checkoutProductImg.src = laptop.image;
    checkoutProductImg.alt = laptop.name;
    checkoutProductName.textContent = laptop.name;
    checkoutProductSpecs.textContent = `${laptop.specs.processor} | ${laptop.specs.ram}`;
    checkoutProductPrice.textContent = formatRupiah(laptop.price);
    
    checkoutQtyInput.value = currentCheckoutQuantity;

    // Run pricing calculations
    updateCheckoutPricing();

    toggleModal(checkoutModal, true);
}

closeCheckoutModalBtn.addEventListener('click', () => toggleModal(checkoutModal, false));

// Handle quantity increase/decrease buttons
qtyMinusBtn.addEventListener('click', () => {
    if (currentCheckoutQuantity > 1) {
        currentCheckoutQuantity--;
        checkoutQtyInput.value = currentCheckoutQuantity;
        updateCheckoutPricing();
    }
});

qtyPlusBtn.addEventListener('click', () => {
    if (currentCheckoutQuantity < 5) {
        currentCheckoutQuantity++;
        checkoutQtyInput.value = currentCheckoutQuantity;
        updateCheckoutPricing();
    }
});

function updateCheckoutPricing() {
    if (!currentSelectedLaptop) return;

    const unitPrice = currentSelectedLaptop.price;
    const totalAmount = unitPrice * currentCheckoutQuantity;

    priceUnitDisplay.textContent = formatRupiah(unitPrice);
    priceQtyDisplay.textContent = `${currentCheckoutQuantity} Unit`;
    priceTotalDisplay.textContent = formatRupiah(totalAmount);
}

// Payment method card selections
paymentMethodCards.forEach(card => {
    card.addEventListener('click', () => {
        paymentMethodCards.forEach(c => c.classList.remove('active'));
        card.classList.add('active');
        paymentError.classList.remove('active');

        currentPaymentMethod = card.getAttribute('data-method');
        
        // Show bank details if bank transfer is selected
        const accounts = ['BCA', 'BRI', 'Mandiri', 'BNI', 'Dana', 'OVO', 'GoPay', 'ShopeePay'];
        if (accounts.includes(currentPaymentMethod)) {
            const acctInfo = PAYMENT_ACCOUNTS[currentPaymentMethod];
            selectedBankName.textContent = acctInfo.bank;
            selectedBankNumber.textContent = acctInfo.number;
            
            // Format labels for E-Wallets
            if (['Dana', 'OVO', 'GoPay', 'ShopeePay'].includes(currentPaymentMethod)) {
                paymentDetailsInfo.querySelector('.payment-info-text').textContent = 'Silakan transfer pembayaran ke Akun E-Wallet berikut:';
                paymentDetailsInfo.querySelector('.bank-holder').innerHTML = 'Nama Penerima: <strong>' + acctInfo.holder + '</strong>';
            } else {
                paymentDetailsInfo.querySelector('.payment-info-text').textContent = 'Silakan transfer pembayaran ke rekening bank berikut:';
                paymentDetailsInfo.querySelector('.bank-holder').innerHTML = 'Atas Nama: <strong>' + acctInfo.holder + '</strong>';
            }

            paymentDetailsInfo.style.display = 'block';
        } else {
            // COD selected, hide account details
            paymentDetailsInfo.style.display = 'none';
        }
    });
});

// Copy account details button
copyBankNumBtn.addEventListener('click', () => {
    const num = selectedBankNumber.textContent;
    navigator.clipboard.writeText(num.replace(/-/g, '')).then(() => {
        const originalText = copyBankNumBtn.innerHTML;
        copyBankNumBtn.innerHTML = '<i class="fa-solid fa-circle-check"></i> Tersalin';
        copyBankNumBtn.style.color = 'var(--success)';
        copyBankNumBtn.style.borderColor = 'var(--success)';
        
        setTimeout(() => {
            copyBankNumBtn.innerHTML = originalText;
            copyBankNumBtn.style.color = '';
            copyBankNumBtn.style.borderColor = '';
        }, 1500);
    }).catch(err => {
        console.error('Gagal menyalin nomor rekening: ', err);
    });
});

// Real-time error removal when values are entered
buyerNameInput.addEventListener('input', () => {
    if (buyerNameInput.value.trim().length >= 3) {
        buyerNameInput.classList.remove('error');
        nameError.classList.remove('active');
    }
});

buyerWhatsappInput.addEventListener('input', () => {
    const waRegex = /^[0-9]{10,14}$/;
    if (waRegex.test(buyerWhatsappInput.value.trim())) {
        buyerWhatsappInput.classList.remove('error');
        whatsappError.classList.remove('active');
    }
});

buyerAddressInput.addEventListener('input', () => {
    if (buyerAddressInput.value.trim().length >= 10) {
        buyerAddressInput.classList.remove('error');
        addressError.classList.remove('active');
    }
});

// Checkout Form Submission and Validation logic
checkoutForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    let isValid = true;
    const nameVal = buyerNameInput.value.trim();
    const waVal = buyerWhatsappInput.value.trim();
    const addrVal = buyerAddressInput.value.trim();

    // 1. Name Check
    if (nameVal.length < 3) {
        buyerNameInput.classList.add('error');
        nameError.classList.add('active');
        isValid = false;
    } else {
        buyerNameInput.classList.remove('error');
        nameError.classList.remove('active');
    }

    // 2. WhatsApp Number Check (Indonesian numeric digit validation)
    const waRegex = /^[0-9]{10,14}$/;
    if (!waRegex.test(waVal)) {
        buyerWhatsappInput.classList.add('error');
        whatsappError.classList.add('active');
        isValid = false;
    } else {
        buyerWhatsappInput.classList.remove('error');
        whatsappError.classList.remove('active');
    }

    // 3. Address Check
    if (addrVal.length < 10) {
        buyerAddressInput.classList.add('error');
        addressError.classList.add('active');
        isValid = false;
    } else {
        buyerAddressInput.classList.remove('error');
        addressError.classList.remove('active');
    }

    // 4. Payment method check
    if (!currentPaymentMethod) {
        paymentError.classList.add('active');
        isValid = false;
    } else {
        paymentError.classList.remove('active');
    }

    // If any validation fails, stop execution
    if (!isValid) return;

    // Success simulation!
    toggleModal(checkoutModal, false);
    
    // Generate Invoice ID
    const today = new Date();
    const dateStr = today.getFullYear() + String(today.getMonth() + 1).padStart(2, '0') + String(today.getDate()).padStart(2, '0');
    const randomNum = Math.floor(100 + Math.random() * 900);
    const invoiceNum = `#TS-${dateStr}-${randomNum}`;

    const totalCheckoutPrice = currentSelectedLaptop.price * currentCheckoutQuantity;

    // Populate Success Modal information
    successInvoiceNum.textContent = invoiceNum;
    successProductName.textContent = `${currentSelectedLaptop.name} (${currentCheckoutQuantity}x)`;
    successTotalPrice.textContent = formatRupiah(totalCheckoutPrice);
    
    let pmLabel = currentPaymentMethod;
    if (PAYMENT_ACCOUNTS[currentPaymentMethod]) {
        pmLabel = PAYMENT_ACCOUNTS[currentPaymentMethod].bank;
    } else if (currentPaymentMethod === 'COD') {
        pmLabel = 'Bayar di Tempat (COD)';
    }
    successPaymentMethod.textContent = pmLabel;

    setTimeout(() => {
        toggleModal(successModal, true);
    }, 400);
});

// Close success modal button action
successCloseBtn.addEventListener('click', () => {
    toggleModal(successModal, false);
});

// --- 3. SCROLL REVEAL ANIMATIONS (Intersection Observer) ---
function initScrollReveal() {
    const revealElements = document.querySelectorAll('.scroll-reveal');
    
    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal-visible');
                // Unobserve once revealed to keep layout performant
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    });

    revealElements.forEach(el => observer.observe(el));
}

// --- 4. ABOUT SECTION COUNTER ANIMATION ---
function initStatsCounter() {
    const statsSection = document.getElementById('stats-counter-section');
    const counterElements = document.querySelectorAll('.stat-number');
    let hasAnimated = false;

    if (!statsSection || counterElements.length === 0) return;

    const animateCounters = () => {
        counterElements.forEach(counter => {
            const target = parseInt(counter.getAttribute('data-target'));
            const duration = 2000; // Animation duration in milliseconds
            const startTime = performance.now();

            const updateNumber = (currentTime) => {
                const elapsed = currentTime - startTime;
                const progress = Math.min(elapsed / duration, 1);
                
                // Ease out cubic function for smoother speed drop
                const easeProgress = 1 - Math.pow(1 - progress, 3);
                const currentVal = Math.floor(easeProgress * target);
                
                counter.textContent = currentVal;

                if (progress < 1) {
                    requestAnimationFrame(updateNumber);
                } else {
                    counter.textContent = target; // Ensure exact target is written at completion
                }
            };

            requestAnimationFrame(updateNumber);
        });
    };

    // Use intersection observer to detect stats section scroll visibility
    const statsObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !hasAnimated) {
                animateCounters();
                hasAnimated = true;
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.2
    });

    statsObserver.observe(statsSection);
}

// --- DOM CONTENT LOADED TRIGGER ---
document.addEventListener('DOMContentLoaded', () => {
    // Render the products catalog
    renderCatalog();
    
    // Bind statistics counters
    initStatsCounter();
    
    // Smooth scrolling navigation handler for desktop/mobile clicks
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetEl = document.querySelector(targetId);
            if (targetEl) {
                targetEl.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
});
