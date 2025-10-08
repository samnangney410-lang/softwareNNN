// Data for product details
const allProducts = [
    {
        id: 'macbook-air-m2',
        title: 'MacBook Air M2',
        description: '13.6-inch Liquid Retina display, 8-core CPU, 8GB unified memory, 256GB SSD storage. The new MacBook Air is more portable than ever and features the blazing-fast M2 chip.',
        image: 'air2.png',
        price: '1099',
        oldPrice: '1199',
        reviews: '120',
        specs: ['8-core CPU', '10-core GPU', '8GB unified memory', '256GB SSD', '13.6-inch Liquid Retina display']
    },
    {
        id: 'macbook-pro-m3',
        title: 'MacBook Pro 14-inch M3',
        description: '14.2-inch Liquid Retina XDR display, M3 Pro chip. The MacBook Pro with M3 is a pro-level machine, offering extraordinary performance and longer battery life.',
        image: 'pm314.jpg',
        price: '1449',
        oldPrice: '1599',
        reviews: '85',
        specs: ['11-core CPU', '14-core GPU', '18GB unified memory', '512GB SSD', '14.2-inch Liquid Retina XDR display']
    },
    {
        id: 'imac-m3',
        title: 'iMac M3',
        description: '24-inch 4.5K Retina display, 8-core CPU, 8GB unified memory, 256GB SSD storage. The beautiful all-in-one desktop that looks great in any space, powered by Apple M3.',
        image: 'im324.png',
        price: '1199',
        oldPrice: '1299',
        reviews: '60',
        specs: ['8-core CPU', '10-core GPU', '8GB unified memory', '256GB SSD', '24-inch 4.5K Retina display']
    },
    {
        id: 'mac-mini-m2',
        title: 'Mac Mini M2',
        description: '8-core CPU, 10-core GPU, 8GB unified memory, 256GB SSD storage. The desktop that does it all, now with Apple M2 and an even smaller footprint.',
        image: 'mim2.jpg',
        price: '549',
        oldPrice: '599',
        reviews: '45',
        specs: ['8-core CPU', '10-core GPU', '8GB unified memory', '256GB SSD']
    },
    {
        id: 'mac-studio-m2-max',
        title: 'Mac Studio M2 Max',
        description: '12-core CPU, 30-core GPU, 32GB unified memory, 512GB SSD storage. Unprecedented performance and extensive connectivity for professional workflows.',
        image: 'mim2.jpg',
        price: '1799',
        oldPrice: '1999',
        reviews: '30',
        specs: ['12-core CPU', '30-core GPU', '32GB unified memory', '512GB SSD']
    },
    {
        id: 'macbook-air-m1',
        title: 'MacBook Air M1',
        description: '13.3-inch Retina display, 8-core CPU, 7-core GPU, 8GB unified memory, 256GB SSD storage. The iconic Air design, now with the powerful and efficient M1 chip.',
        image: 'am1.jpg',
        price: '899',
        oldPrice: '999',
        reviews: '200',
        specs: ['8-core CPU', '7-core GPU', '8GB unified memory', '256GB SSD', '13.3-inch Retina display']
    },
    {
        id: 'macbook-pro-16',
        title: 'MacBook Pro 16-inch',
        description: '16.2-inch Liquid Retina XDR display, M3 Pro chip. A powerhouse for creative pros, with an expansive display and incredible performance.',
        image: 'pm316.jpg',
        price: '2299',
        oldPrice: '2499',
        reviews: '75',
        specs: ['12-core CPU', '18-core GPU', '18GB unified memory', '512GB SSD', '16.2-inch Liquid Retina XDR display']
    },
    {
        id: 'mac-pro-m2-ultra',
        title: 'Mac Pro M2 Ultra',
        description: '24-core CPU, 76-core GPU, 128GB unified memory, 1TB SSD storage. The ultimate Mac for demanding professionals, offering massive performance and PCIe expansion.',
        image: 'm2ultra.jpg',
        price: '6499',
        oldPrice: '6999',
        reviews: '15',
        specs: ['24-core CPU', '76-core GPU', '128GB unified memory', '1TB SSD']
    },
    // Adding 10 more placeholder products to demonstrate pagination
    {
        id: 'product-9',
        title: 'Gaming PC',
        description: 'High-performance gaming PC with RTX 4080 and 32GB RAM.',
        image: 'gp.jpg',
        price: '2599',
        oldPrice: '2899',
        reviews: '50',
        specs: ['Intel Core i9', 'RTX 4080', '32GB RAM', '1TB NVMe SSD']
    },
    {
        id: 'product-10',
        title: 'Office Laptop',
        description: 'Lightweight and powerful laptop for everyday office tasks.',
        image: 'ol.jpg',
        price: '799',
        oldPrice: '899',
        reviews: '150',
        specs: ['Intel Core i5', '8GB RAM', '256GB SSD', '14-inch display']
    },
    {
        id: 'product-11',
        title: '4K Monitor',
        description: '27-inch 4K UHD monitor with HDR support.',
        image: '4k.jpg',
        price: '349',
        oldPrice: '399',
        reviews: '90',
        specs: ['27-inch', '4K UHD', 'HDR10', 'IPS Panel']
    },
    {
        id: 'product-12',
        title: 'Mechanical Keyboard',
        description: 'RGB mechanical keyboard with cherry MX switches.',
        image: 'mk.jpg',
        price: '119',
        oldPrice: '149',
        reviews: '210',
        specs: ['Cherry MX Blue', 'RGB Backlit', 'Aluminum Body']
    },
    {
        id: 'product-13',
        title: 'Wireless Mouse',
        description: 'Ergonomic wireless mouse with high precision sensor.',
        image: 'wm.jpg',
        price: '69',
        oldPrice: '79',
        reviews: '180',
        specs: ['16000 DPI', '6 Programmable Buttons', '100g weight']
    },
    {
        id: 'product-14',
        title: 'Webcam',
        description: 'Full HD 1080p webcam with built-in microphone.',
        image: 'wc.jpg',
        price: '49',
        oldPrice: '59',
        reviews: '65',
        specs: ['1080p at 30fps', 'Omni-directional Mic', 'USB-A connection']
    },
    {
        id: 'product-15',
        title: 'USB-C Hub',
        description: 'Multi-port USB-C hub with HDMI, USB-A and card reader.',
        image: 'usb.jpg',
        price: '39',
        oldPrice: '45',
                reviews: '110',
        specs: ['4K HDMI', '2x USB 3.0', 'SD/MicroSD Card Slots']
    },
    {
        id: 'product-16',
        title: 'External SSD',
        description: 'Portable external SSD with blazing fast transfer speeds.',
        image: 'exssd.jpg',
        price: '99',
        oldPrice: '129',
        reviews: '140',
        specs: ['1TB storage', 'USB 3.2 Gen 2', 'Read speed up to 1000MB/s']
    },
    {
        id: 'product-17',
        title: 'Graphics Tablet',
        description: 'Professional graphics tablet for artists and designers.',
        image: 'gb.jpg',
        price: '299',
        oldPrice: '349',
        reviews: '70',
        specs: ['16-inch display', '8192 levels of pressure sensitivity', 'Tilt support']
    },
    {
        id: 'product-18',
        title: 'Gaming Headset',
        description: 'Immersive gaming headset with 7.1 surround sound.',
        image: 'gh.jpg',
        price: '89',
        oldPrice: '109',
        reviews: '95',
        specs: ['7.1 surround sound', 'Noise-canceling mic', 'RGB lighting']
    }
];

const productsPerPage = 8;
let currentPage = 1;

const pages = ['product-list-page', 'product-detail-page', 'about-us-page', 'contact-us-page', 'faq-page', 'shipping-returns-page'];

function hideAllPages() {
    pages.forEach(pageId => {
        document.getElementById(pageId).classList.add('hidden');
    });
}

function showPage(pageId) {
    hideAllPages();
    document.getElementById(pageId).classList.remove('hidden');
}

function showProductDetail(productId) {
    const product = allProducts.find(p => p.id === productId);
    if (!product) {
        console.error("Product not found:", productId);
        return;
    }

    // Populate the detail page with product data
    document.getElementById('product-image').src = product.image;
    document.getElementById('product-image').alt = product.title;
    document.getElementById('product-title').innerText = product.title;
    document.getElementById('product-description').innerText = product.description;
    document.getElementById('product-price').innerText = `$${product.price}`;
    document.getElementById('product-old-price').innerText = `$${product.oldPrice}`;
    document.getElementById('product-reviews').innerText = `(${product.reviews}) Reviews`;
    document.getElementById('product-discount').innerText = `Save $${parseInt(product.oldPrice) - parseInt(product.price)}`;

    const specsList = document.getElementById('product-specs');
    specsList.innerHTML = '';
    product.specs.forEach(spec => {
        const li = document.createElement('li');
        li.innerText = spec;
        specsList.appendChild(li);
    });
    showPage('product-detail-page');
}

function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'bg-white rounded-lg shadow-lg overflow-hidden transform hover:scale-105 transition-transform duration-300 cursor-pointer';
    card.setAttribute('onclick', `showProductDetail('${product.id}')`);

    const discount = parseInt(product.oldPrice) - parseInt(product.price);

    card.innerHTML = `
        <div class="relative">
            <img src="${product.image}" alt="${product.title}" class="w-full h-40 object-cover">
            <div class="absolute top-2 right-2 bg-blue-600 text-white text-sm px-2 py-1 rounded-full">- $${discount.toFixed(2)}</div>
        </div>
        <div class="p-4">
            <h4 class="font-semibold text-sm truncate">${product.title}</h4>
            <p class="text-xs text-gray-500 mt-1">${product.description.split('.')[0] + '.'}</p>
            <div class="flex items-center text-yellow-400 text-xs mt-2">
                ${'<i class="fa-solid fa-star"></i>'.repeat(4)}
                <i class="fa-solid fa-star-half-stroke"></i>
                <span class="text-gray-500 ml-1">(${product.reviews})</span>
            </div>
            <div class="flex items-center mt-2">
                <span class="text-lg font-bold text-red-600">$${product.price}</span>
                <span class="text-xs text-gray-400 line-through ml-2">$${product.oldPrice}</span>
            </div>
        </div>
    `;
    return card;
}

function renderProducts(page) {
    const productGrid = document.getElementById('product-grid');
    productGrid.innerHTML = '';

    currentPage = page;
    const startIndex = (page - 1) * productsPerPage;
    const endIndex = startIndex + productsPerPage;
    const productsToRender = allProducts.slice(startIndex, endIndex);

    productsToRender.forEach(product => {
        productGrid.appendChild(createProductCard(product));
    });

    renderPagination();
}

function renderPagination() {
    const paginationContainer = document.getElementById('pagination-links');
    paginationContainer.innerHTML = '';
    const totalPages = Math.ceil(allProducts.length / productsPerPage);

    for (let i = 1; i <= totalPages; i++) {
        const link = document.createElement('a');
        link.href = '#';
        link.innerText = i;
        link.className = `px-4 py-2 rounded-lg font-semibold transition-colors duration-200`;
        if (i === currentPage) {
            link.classList.add('bg-blue-600', 'text-white');
            link.classList.remove('bg-white', 'text-gray-700', 'hover:bg-gray-200');
        } else {
            link.classList.add('bg-white', 'text-gray-700', 'hover:bg-gray-200');
            link.classList.remove('bg-blue-600', 'text-white');
        }
        link.setAttribute('onclick', `renderProducts(${i})`);
        paginationContainer.appendChild(link);
    }
}

function showProductList() {
    renderProducts(1);
    showPage('product-list-page');
}

function showAboutUs() {
    showPage('about-us-page');
}

function showContactUs() {
    showPage('contact-us-page');
}

function showFAQ() {
    showPage('faq-page');
}

function showShippingReturns() {
    showPage('shipping-returns-page');
}

window.onload = function() {
    showProductList();
};