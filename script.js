// Data Produk
const products = [
    { id: 1, name: "Kopi Gula Aren Digital", price: 18000, image: "https://images.unsplash.com/photo-1541167760496-162955ed8a9f?w=400" },
    { id: 2, name: "Burger SEO Spesial", price: 35000, image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400" },
    { id: 3, name: "Dimsum Cloud Mentai", price: 25000, image: "https://images.unsplash.com/photo-1496116218417-1a781b1c416c?w=400" },
    { id: 4, name: "Donat Desain UI/UX", price: 12000, image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=400" }
];

let cart = [];

// Menampilkan Produk
function displayProducts() {
    const productList = document.getElementById('product-list');
    products.forEach(product => {
        productList.innerHTML += `
            <div class="card">
                <img src="${product.image}" alt="${product.name}">
                <h3>${product.name}</h3>
                <p class="price">Rp ${product.price.toLocaleString('id-ID')}</p>
                <button class="btn-add" onclick="addToCart(${product.id})">Tambah ke Keranjang</button>
            </div>
        `;
    });
}

// Tambah ke Keranjang
function addToCart(id) {
    const item = products.find(p => p.id === id);
    cart.push(item);
    updateCart();
}

function updateCart() {
    document.getElementById('cart-count').innerText = cart.length;
    const cartItems = document.getElementById('cart-items');
    const totalPrice = document.getElementById('total-price');
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<p>Keranjang kosong.</p>';
        totalPrice.innerText = '0';
        return;
    }

    cartItems.innerHTML = cart.map((item, index) => `
        <div style="display:flex; justify-content:space-between; margin-bottom:10px; border-bottom:1px solid #ddd; padding-bottom:5px;">
            <span>${item.name}</span>
            <span>Rp ${item.price.toLocaleString('id-ID')}</span>
        </div>
    `).join('');

    const total = cart.reduce((acc, item) => acc + item.price, 0);
    totalPrice.innerText = total.toLocaleString('id-ID');
}

// Toggle Modal
function toggleCart() {
    const modal = document.getElementById('cart-modal');
    modal.style.display = modal.style.display === 'block' ? 'none' : 'block';
}

// Simpan/Checkout via WA
function checkout() {
    if (cart.length === 0) return alert("Pilih menu dulu!");
    
    let text = "Halo DigiBites, saya mau pesan:%0A";
    cart.forEach(item => text += `- ${item.name}%0A`);
    
    const total = cart.reduce((acc, item) => acc + item.price, 0);
    text += `%0ATotal: Rp ${total.toLocaleString('id-ID')}`;
    
    window.open(`https://wa.me/628123456789?text=${text}`, '_blank');
}

displayProducts();
