// Toggle class active
const navbarNav = document.querySelector('.navbar-nav');

document.querySelector('#hamburger-menu').onclick = () => {
  navbarNav.classList.toggle('active');
};

const searchForm = document.querySelector('.search-form');
const searchBox = document.querySelector('#search-box');

document.querySelector('#search-button').onclick = (e) => {
  searchForm.classList.toggle('active');
  searchBox.focus();
  e.preventDefault();
};

const shoppingCart = document.querySelector('.shopping-cart');
document.querySelector('#shopping-cart-button').onclick = (e) => {
  shoppingCart.classList.toggle('active');
  e.preventDefault();
};

const hm = document.querySelector('#hamburger-menu');
const sb = document.querySelector('#search-button');
const sc = document.querySelector('#shopping-cart-button');

document.addEventListener('click', function (e) {
  if (!hm.contains(e.target) && !navbarNav.contains(e.target)) {
    navbarNav.classList.remove('active');
  }
  if (!sb.contains(e.target) && !searchForm.contains(e.target)) {
    searchForm.classList.remove('active');
  }
  if (!sc.contains(e.target) && !shoppingCart.contains(e.target)) {
    shoppingCart.classList.remove('active');
  }
});

// nutup shopping cart ketika scroll di luar
document.addEventListener('wheel', (e) => {
  if (!shoppingCart.contains(e.target)) {
    shoppingCart.classList.remove('active');
  }
});

// modal box
const itemDetailModal = document.querySelector('#item-detail-modal');
const itemDetailButtons = document.querySelectorAll('.item-detail-button');

itemDetailButtons.forEach((btn) => {
  btn.onclick = (e) => {
    feather.replace();
    const card = btn.closest('.menu-card');
    itemDetailModal.querySelector('img').src = card.dataset.img;
    itemDetailModal.querySelector('h3').textContent = card.dataset.name;
    itemDetailModal.querySelector('p').textContent = card.dataset.desc;
    itemDetailModal.querySelector('.menu-price').innerHTML =
      `${card.dataset.price} <span>${card.dataset.oldprice}</span>`;
    const starIcons = itemDetailModal.querySelectorAll('.menu-stars svg');
    const stars = parseInt(card.dataset.stars);
    starIcons.forEach((star, index) => {
      if (index < stars) {
        star.classList.add('star-full');
      } else {
        star.classList.remove('star-full');
      }
    });
    itemDetailModal.style.display = 'flex';
    e.preventDefault();
  };
});

// tombol close modal detail
document.querySelector('#item-detail-modal .close-icon').onclick = (e) => {
  itemDetailModal.style.display = 'none';
  e.preventDefault();
};

// add to cart
const addToCartButtons = document.querySelectorAll('.add-to-cart');
const cartBadge = document.querySelector('.cart-badge');
let cartCount = 0;
let cartItems = {};

// fungsi update total harga
const totalPrice = document.querySelector('.total-price');

function updateTotal() {
  let total = 0;
  Object.keys(cartItems).forEach((name) => {
    const priceNum = parseInt(cartItems[name].price.replace(/[^0-9]/g, ''));
    total += priceNum * cartItems[name].qty;
  });
  totalPrice.textContent = 'Rp' + total.toLocaleString('id-ID');
}

function addToCart(name, price, img) {
  const priceNum = parseInt(price.replace(/[^0-9]/g, ''));

  if (cartItems[name]) {
    cartItems[name].qty++;
    cartItems[name].element.querySelector('.item-qty').textContent = cartItems[name].qty;
  } else {
    const cartItem = document.createElement('div');
    cartItem.classList.add('cart-item');
    cartItem.innerHTML = `
      <img src="${img}" alt="${name}">
      <div class="item-detail">
        <h3>${name}</h3>
        <div class="item-price">${price}</div>
      </div>
      <div class="item-qty-control">
        <button class="qty-minus">-</button>
        <span class="item-qty">1</span>
        <button class="qty-plus">+</button>
      </div>
    `;

    cartItem.querySelector('.qty-plus').onclick = () => {
      cartItems[name].qty++;
      cartItem.querySelector('.item-qty').textContent = cartItems[name].qty;
      cartCount++;
      cartBadge.textContent = cartCount;
      updateTotal();
    };

    cartItem.querySelector('.qty-minus').onclick = () => {
      if (cartItems[name].qty > 1) {
        cartItems[name].qty--;
        cartItem.querySelector('.item-qty').textContent = cartItems[name].qty;
        cartCount--;
        cartBadge.textContent = cartCount;
        updateTotal();
      } else {
        cartCount--;
        cartBadge.textContent = cartCount;
        delete cartItems[name];
        cartItem.remove();
        updateTotal();
      }
    };

    cartItems[name] = { qty: 1, element: cartItem, price: price };
    shoppingCart.appendChild(cartItem);
    feather.replace();
  }

  cartCount++;
  cartBadge.textContent = cartCount;
  updateTotal();
  shoppingCart.classList.add('active');
}

// tombol keranjang di kartu menu
let pendingItem = {}; // simpan item yang mau ditambahkan

addToCartButtons.forEach((btn) => {
  btn.onclick = (e) => {
    const card = btn.closest('.menu-card');
    
    // simpan dulu datanya
    pendingItem = {
      name: card.dataset.name,
      price: card.dataset.price,
      img: card.dataset.img
    };

    // tampilkan modal temperature
    document.querySelector('#temperature-modal').style.display = 'flex';
    e.preventDefault();
  };
});

// tombol hot
document.querySelector('#btn-hot').onclick = () => {
  pendingItem.name = pendingItem.name + ' (Hot)';
  document.querySelector('#temperature-modal').style.display = 'none';
  document.querySelector('#sugar-modal').style.display = 'flex';
};

// tombol ice
document.querySelector('#btn-ice').onclick = () => {
  pendingItem.name = pendingItem.name + ' (Ice)';
  document.querySelector('#temperature-modal').style.display = 'none';
  document.querySelector('#sugar-modal').style.display = 'flex';
};

// tombol sugar yes
document.querySelector('#btn-sugar-yes').onclick = () => {
  pendingItem.name = pendingItem.name + ' + Gula';
  addToCart(pendingItem.name, pendingItem.price, pendingItem.img);
  document.querySelector('#sugar-modal').style.display = 'none';
};

// tombol sugar no
document.querySelector('#btn-sugar-no').onclick = () => {
  addToCart(pendingItem.name, pendingItem.price, pendingItem.img);
  document.querySelector('#sugar-modal').style.display = 'none';
};

// checkout modal
const checkoutModal = document.querySelector('#checkout-modal');

// payment modal
const paymentModal = document.querySelector('#payment-modal');

// tombol lanjut ke payment
document.querySelector('#btn-lanjut-payment').onclick = () => {
  const name = document.querySelector('#checkout-name').value;
  const phone = document.querySelector('#checkout-phone').value;

  if (!name || !phone) {
    alert('Nama dan nomor telepon harus diisi!');
    return;
  }

  if (orderType === 'delivery' && !document.querySelector('#checkout-address').value) {
    alert('Alamat harus diisi untuk delivery!');
    return;
  }

  // isi ringkasan pesanan
  const summaryItems = document.querySelector('#summary-items');
  summaryItems.innerHTML = '';
  Object.keys(cartItems).forEach((name) => {
    const item = cartItems[name];
    const priceNum = parseInt(item.price.replace(/[^0-9]/g, ''));
    const subtotal = priceNum * item.qty;
    summaryItems.innerHTML += `
      <div class="summary-item">
        <span>${name} x${item.qty}</span>
        <span>Rp${subtotal.toLocaleString('id-ID')}</span>
      </div>
    `;
  });

  document.querySelector('#summary-total-price').textContent = totalPrice.textContent;

  checkoutModal.style.display = 'none';
  paymentModal.style.display = 'flex';
  feather.replace();
};

// tutup payment
document.querySelector('#close-payment').onclick = (e) => {
  paymentModal.style.display = 'none';
  e.preventDefault();
};

// pilih metode payment
let paymentMethod = 'cash';

// konfirmasi pesanan
document.querySelector('#btn-konfirmasi').onclick = () => {
  const name = document.querySelector('#checkout-name').value;
  const phone = document.querySelector('#checkout-phone').value;
  const address = document.querySelector('#checkout-address').value;
  const note = document.querySelector('#checkout-note').value;

  // buat ringkasan pesanan
  let orderSummary = `*PESANAN BARU - KOPIKITO*\n\n`;
  orderSummary += `*Data Pembeli:*\n`;
  orderSummary += `Nama: ${name}\n`;
  orderSummary += `No. Telepon: ${phone}\n`;
  orderSummary += `Tipe: ${orderType === 'dinein' ? 'Dine In' : orderType === 'takeaway' ? 'Take Away' : 'Delivery'}\n`;
  
  if (orderType === 'delivery') {
    orderSummary += `Alamat: ${address}\n`;
  }
  
  if (note) {
    orderSummary += `Catatan: ${note}\n`;
  }

  orderSummary += `\n*Detail Pesanan:*\n`;
  Object.keys(cartItems).forEach((name) => {
    const item = cartItems[name];
    const priceNum = parseInt(item.price.replace(/[^0-9]/g, ''));
    const subtotal = priceNum * item.qty;
    orderSummary += `- ${name} x${item.qty} = Rp${subtotal.toLocaleString('id-ID')}\n`;
  });

  orderSummary += `\n*Total: ${totalPrice.textContent}*\n`;
  orderSummary += `*Pembayaran: ${paymentMethod === 'cash' ? 'Cash' : paymentMethod === 'transfer' ? 'Transfer Bank' : 'QRIS'}*`;

  // kirim ke whatsapp admin
  const adminPhone = '+6285357587140'; // ← ganti dengan nomor WA admin
  const waUrl = `https://wa.me/${adminPhone}?text=${encodeURIComponent(orderSummary)}`;
  window.open(waUrl, '_blank');

  // reset
  paymentModal.style.display = 'none';
  cartItems = {};
  cartCount = 0;
  cartBadge.textContent = 0;
  updateTotal();
  document.querySelector('.cart-items-wrapper') ? 
    document.querySelector('.cart-items-wrapper').innerHTML = '' : 
    shoppingCart.innerHTML = '';
};

document.querySelector('#btn-cash').onclick = () => {
  paymentMethod = 'cash';
  document.querySelectorAll('.payment-btn').forEach(b => b.classList.remove('active'));
  document.querySelector('#btn-cash').classList.add('active');
  document.querySelector('#transfer-detail').style.display = 'none';
  document.querySelector('#qris-detail').style.display = 'none';
};

document.querySelector('#btn-transfer').onclick = () => {
  paymentMethod = 'transfer';
  document.querySelectorAll('.payment-btn').forEach(b => b.classList.remove('active'));
  document.querySelector('#btn-transfer').classList.add('active');
  document.querySelector('#transfer-detail').style.display = 'block';
  document.querySelector('#qris-detail').style.display = 'none';
};

document.querySelector('#btn-qris').onclick = () => {
  paymentMethod = 'qris';
  document.querySelectorAll('.payment-btn').forEach(b => b.classList.remove('active'));
  document.querySelector('#btn-qris').classList.add('active');
  document.querySelector('#transfer-detail').style.display = 'none';
  document.querySelector('#qris-detail').style.display = 'block';
};

// buka checkout ketika klik tombol checkout
document.querySelector('.btn-checkout').onclick = (e) => {
  shoppingCart.classList.remove('active');
  checkoutModal.style.display = 'flex';
  feather.replace();
  e.preventDefault();
};

// tutup checkout
document.querySelector('#close-checkout').onclick = (e) => {
  checkoutModal.style.display = 'none';
  e.preventDefault();
};

// tipe pesanan
let orderType = 'dinein';

document.querySelector('#btn-dinein').onclick = () => {
  orderType = 'dinein';
  document.querySelectorAll('.order-btn').forEach(b => b.classList.remove('active'));
  document.querySelector('#btn-dinein').classList.add('active');
  document.querySelector('#address-group').style.display = 'none';
};

document.querySelector('#btn-takeaway').onclick = () => {
  orderType = 'takeaway';
  document.querySelectorAll('.order-btn').forEach(b => b.classList.remove('active'));
  document.querySelector('#btn-takeaway').classList.add('active');
  document.querySelector('#address-group').style.display = 'none';
};

document.querySelector('#btn-delivery').onclick = () => {
  orderType = 'delivery';
  document.querySelectorAll('.order-btn').forEach(b => b.classList.remove('active'));
  document.querySelector('#btn-delivery').classList.add('active');
  document.querySelector('#address-group').style.display = 'flex';
};

// tombol tambahkan keranjang di modal
document.querySelector('.modal-add-to-cart').onclick = (e) => {
  const name = itemDetailModal.querySelector('h3').textContent;
  const price = itemDetailModal.querySelector('.menu-price').childNodes[0].textContent.trim();
  const img = itemDetailModal.querySelector('img').src;

  // simpan pending item
  pendingItem = { name, price, img };

  // tutup modal detail, buka modal temperature
  itemDetailModal.style.display = 'none';
  document.querySelector('#temperature-modal').style.display = 'flex';
  e.preventDefault();
};

// mencegah scroll halaman ketika scroll di keranjang
shoppingCart.addEventListener('wheel', (e) => {
  e.stopPropagation();
  e.preventDefault();
  shoppingCart.scrollBy({
    top: e.deltaY,
    behavior: 'smooth'
  });
}, { passive: false });