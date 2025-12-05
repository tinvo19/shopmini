// Dữ liệu sản phẩm mẫu 
const products = [
    { 
        id: 1, 
        name: 'Áo Thun Trơn Cổ Tròn', 
        price: 95000, 
        image: 'images/aothun.jpg',
        gallery: [
            'images/aothun_cam.jpg',
            'images/aothun_den.jpg', 
            'images/aothun_trang.jpg',
            'images/aothun_xanh.jpg'
        ],
        video: 'videos/aothun_demo.mp4', 
        description: 'Chất liệu Cotton 100% cao cấp, thoáng mát, thấm hút mồ hôi tốt. Kiểu dáng Basic dễ phối đồ, phù hợp mặc hàng ngày hoặc tập luyện nhẹ.',
        colors: ['Trắng', 'Đen', 'Xanh', 'Cam'],
        sizes: ['S', 'M', 'L', 'XL'] 
    },
    { 
        id: 2, 
        name: 'Quần Short Kaki', 
        price: 150000, 
        image: 'images/quanshort1.jpg',
        gallery: [
            'images/quanshort_den.jpg',
            'images/quanshort_kem.jpg',
            'images/quanshort_xam.jpg',
            'images/quanshort_xanh.jpg'
        ],
        video: null, 
        description: 'Quần short Kaki pha Spandex giúp co giãn tối đa, thoải mái vận động. Thiết kế túi sâu tiện lợi, màu sắc trung tính, không phai màu sau nhiều lần giặt.',
        colors: ['Kem', 'Đen', 'Xám', 'Xanh Rêu'],
        sizes: ['29', '30', '31', '32', '34'] 
    },
    { id: 3, name: 'Tất Cotton Cổ Cao',
      price: 38000,
      image: 'images/tat.jpg',
      video: null,
      gallery: [
            'images/tat1.jpg',
            'images/tat2.jpg'
        ],
      description: 'Tất cổ cao chất liệu Cotton mềm mại, giúp giữ ấm và thấm hút ẩm hiệu quả. Bộ 5 đôi đa dạng màu sắc.',
      colors: ['Trắng', 'Đen'],
      sizes: []
     },
    { id: 4, name: 'Mũ Lưỡi Trai Phong Cách Basic',
        price: 75000,
        image: 'images/non.jpg',
        video: null,
         gallery: [
            'images/non.jpg',
            'images/non1.jpg',
            'images/non2.jpg'
        ],
        description: 'Thiết kế đơn giản, màu đen basic dễ đội, chất liệu thoáng khí. Phù hợp cho cả nam và nữ.',
        colors: ['Đen', 'Trắng', 'Xanh'],
        sizes: [] 
    },
    { id: 5, name: 'Áo Ba Lỗ Thể Thao', 
        price: 80000, 
        image: 'images/aobalo.jpg', 
        video: null,
        gallery: [
            'images/aobalo.jpg',
            'images/aobalo1.jpg',
            'images/aobalo2.jpg'
        ],
        description: 'Áo ba lỗ chuyên dụng cho thể thao, chất liệu Polyester thoát nhiệt nhanh. Cắt may thoải mái, không gây cọ xát.', 
        colors: ['Đen', 'Xám', 'Trắng'],
        sizes: ['M', 'L', 'XL'] 
    },
    { 
        id: 6, 
        name: 'Thắt Lưng Da', 
        price: 199000, 
        image: 'images/thatlung.jpg', 
        video: 'videos/thatlung_demo.mp4',
        gallery: [
            'images/thatlung_den.jpg',
            'images/thatlung_nau.jpg'
        ],
        description: 'Thắt lưng làm từ da tổng hợp cao cấp, mặt khóa kim loại không gỉ. Thiết kế thanh lịch, phù hợp cho môi trường công sở và dạo phố.',
        colors: ['Đen', 'Nâu Đậm'], 
        sizes: [] // Không có size
    },
    { 
        id: 7, name: 'Khăn Choàng Len',
        price: 120000, 
        image: 'images/khanchoang.jpg',
        video: null,
        gallery: [
            'images/khanchoang.jpg',
            'images/khanchoang1.jpg',
            'images/khanchoang2.jpg'
        ],
        description: 'Khăn choàng được đan bằng len, thích hợp để giữ ấm  hoặc làm phụ kiện thời trang.',
        colors: ['Đen', 'Kem', 'Đỏ'], 
        sizes: [] 
    },
    { 
        id: 8, name: 'Quần Đùi Nữ',
        price: 135000,
        image: 'images/quannu.jpg', 
        video: null,
        gallery: [
            'images/quannu.jpg',
            'images/quannu1.jpg',
            'images/quannu2.jpg'
        ],
        description: 'Quần đùi nữ chất liệu thun mềm mại, cạp chun co giãn. Thiết kế thoải mái cho việc mặc ở nhà hoặc đi ngủ.',
        colors: ['Xám', 'Đen', 'Trắng'], 
        sizes: ['S', 'M', 'L'] 
    },
    {
        id: 9, name: 'Áo Polo Cổ Bẻ Dáng Suông',
        price: 180000, 
        image: 'images/aoco.jpg', 
        video: null,
        gallery: [
            'images/aoco1.jpg',
            'images/aoco2.jpg',
            'images/aoco3.jpg'
        ],
        description: 'Áo Polo dáng suông, giữ form tốt. Phù hợp cho phong cách lịch sự, năng động.', 
        colors: ['Nâu', 'Trắng', 'Đen'], 
        sizes: ['M', 'L', 'XL'] },
    {
         id: 10, name: 'Chân Váy Chữ A Ngắn', 
         price: 165000,
         image: 'images/vaynu.jpg',
         video: null,
         gallery: [
            'images/vaynu1.jpg',
            'images/vaynu2.jpg'
        ],
         description: 'Chân váy chữ A ngắn, cạp cao, giúp tôn dáng. Chất liệu dày dặn, có lót trong.',
         colors: ['Đen', 'Trắng'],
         sizes: ['S', 'M', 'L'] 
    },
    {
         id: 11, name: 'Áo Len Mỏng Tay Dài',
         price: 210000, 
         image: 'images/aolen.jpg', 
         video:'videos/aolen_demo.mp4',
         gallery: [
            'images/aolen1.jpg',
            'images/aolen2.jpg'
        ],
         description: 'Áo len mỏng dệt kim, giữ ấm vừa phải, thích hợp mặc vào mùa thu hoặc đầu đông.', 
         colors: ['Be', 'Xám', 'Hồng'], 
         sizes: ['Freesize'] 
    },
    { 
        id: 12, name: 'Găng Tay Lưới Đen ',
        price: 59000, 
        image: 'images/baotay.jpg', 
        video: null,
        description: 'Găng tay lưới thời trang, phụ kiện cá tính cho các buổi tiệc hoặc chụp ảnh.', 
        colors: ['Đen'], 
        sizes: [] 
    },
    { 
        id: 13, name: 'Dép Quai Ngang',
        price: 110000, 
        image: 'images/dep.jpg', 
        video: null,
        gallery: [
            'images/dep1.jpg',
            'images/dep2.jpg'
        ],
        description: 'Dép quai ngang đế đúc, chống trơn trượt. Thiết kế đơn giản, bền bỉ.', 
        colors: ['Đen'], 
        sizes: ['36', '37', '38', '39'] 
    },
    { 
        id: 14, name: 'Vòng Tay Bạc Cơ Bản',
        price: 49000,
        image: 'images/vongtay.jpg', 
        video: null,
        gallery: [
            'images/vongtay1.jpg',
            'images/vongtay2.jpg',
            'images/vongtay3.jpg'
        ],
        description: 'Vòng tay kim loại nhỏ gọn, phong cách tối giản. Dễ dàng điều chỉnh kích cỡ.', 
        colors: ['Bạc'], 
        sizes: ['16cm', '17cm', '18cm', '19cm', '20cm'] 
    },
    {
         id: 15, name: 'Quần Legging Đen Co Giãn', 
         price: 140000, 
         image: 'images/quandennu.jpg', 
         video: null,
         gallery: [
            'images/quandennu1.jpg',
            'images/quandennu2.jpg'
        ],
         description: 'Quần Legging co giãn 4 chiều, chất vải dày dặn, không lộ. Lựa chọn hoàn hảo cho yoga và phòng gym.', 
         colors: ['Đen'], 
         sizes: ['M', 'L', 'XL'] },
    {
         id: 16, name: 'Ví Da Mini Đựng Thẻ', 
         price: 105000, 
         image: 'images/vida.jpg',
         video: 'videos/vida_demo.mp4',
         gallery: [
            'images/vida1.jpg',
            'images/vida2.jpg'
        ],
         description: 'Ví da mini nhỏ gọn, chuyên dụng đựng thẻ và tiền mặt gấp gọn. Tiện lợi khi mang theo.', 
         colors: ['Đen'], 
         sizes: [] },
    {
         id: 17, name: 'Áo Khoác Nỉ Có Mũ', 
         price: 120000, 
         image: 'images/aokhoac.jpg',
         video: null,
         gallery: [
            'images/aokhoac.jpg',
            'images/aokhoac1.jpg',
            'images/aokhoac2.jpg'
        ],
         description: 'Áo khoác nỉ dày dặn, có mũ và khóa kéo. Giữ ấm tốt, phù hợp cho thời tiết lạnh.', 
         colors: ['Xám', 'Đen', 'Trắng'], 
         sizes: ['M', 'L', 'XL'] 
    },
    {
         id: 18, name: 'Quần Jeans Skinny Xanh', 
         price: 285000, 
         image: 'images/quanjean.jpg', 
         video: null,
          gallery: [
            'images/quanjean.jpg',
            'images/quanjean1.jpg',
            'images/quanjean2.jpg'
        ],
         description: 'Quần Jeans Skinny ôm sát, co giãn nhẹ. Màu xanh đậm dễ mặc, tạo cảm giác thon gọn.', 
         colors: ['Xanh Đậm'], 
         sizes: ['27', '28', '29', '30'] 
    },
    { 
        id: 19, name: 'Kính Mát Gọng Tròn', 
        price: 119000, 
        image: 'images/kinhmat.jpg', 
        video: null,
        gallery: [
            'images/kinhmat1.jpg',
            'images/kinhmat2.jpg'
        ],
        description: 'Kính mát gọng tròn phong cách retro. Tròng kính chống tia UV.', 
        colors: ['Đen', 'Vàng'], 
        sizes: [] },
    {
        id: 20, name: 'Đồng Hồ Thời Trang', 
        price: 170000, 
        image: 'images/dongho.jpg', 
        video: null,
        gallery: [
            'images/dongho1.jpg',
            'images/dongho2.jpg',
            'images/dongho3.jpg'
        ],
        description: 'Đồng hồ điện tử mặt vuông, dây da tổng hợp. Phụ kiện thời trang năng động.', 
        colors: ['Dây Đỏ', 'Dây Đen', 'Dây Trắng'], 
        sizes: [] }
];

// Lấy giỏ hàng từ localStorage hoặc khởi tạo mảng trống
let cart = JSON.parse(localStorage.getItem('miniShopCart')) || [];

const productListElement = document.getElementById('product-list');
const cartItemsElement = document.getElementById('cart-items');
const cartTotalElement = document.getElementById('cart-total');
const cartCountElement = document.getElementById('cart-count');
const emptyCartMessage = document.getElementById('empty-cart-message');
const searchInputElement = document.getElementById('search-input');
const searchButtonElement = document.getElementById('search-button');
const sortSelectElement = document.getElementById('sort-select');

// Biến cho Giỏ hàng Modal và Nút Thanh toán
const cartContainerElement = document.getElementById('cart-container');
const cartIconElement = document.querySelector('.cart-icon');
const closeCartButton = document.getElementById('close-cart-btn');
const checkoutButton = document.getElementById('checkout-btn'); 

// Biến cho Form Ràng buộc
const checkoutNameInput = document.getElementById('checkout-name');
const checkoutPhoneInput = document.getElementById('checkout-phone');
const checkoutAddressInput = document.getElementById('checkout-address');

// Biến cho Modal Chi tiết Sản phẩm 
const detailModal = document.getElementById('product-detail-modal');
const closeDetailBtn = document.getElementById('close-detail-btn');
const detailContainer = document.getElementById('detail-container');


// Hàm sắp xếp sản phẩm (giữ nguyên)
function sortProducts(sortType) {
    let sortedProducts = [...products]; 

    switch (sortType) {
        case 'price-asc':
            sortedProducts.sort((a, b) => a.price - b.price);
            break;
        case 'price-desc':
            sortedProducts.sort((a, b) => b.price - a.price);
            break;
        case 'name-asc':
            sortedProducts.sort((a, b) => a.name.localeCompare(b.name, 'vi'));
            break;
        case 'default':
        default:
            sortedProducts.sort((a, b) => a.id - b.id);
            break;
    }

    renderProducts(sortedProducts);
}

// Hàm hiển thị danh sách sản phẩm (giữ nguyên)
function renderProducts(filteredProducts = products) {
    productListElement.innerHTML = '<h2>Sản Phẩm Nổi Bật</h2>'; 
    
    if (filteredProducts.length === 0) {
        productListElement.innerHTML += '<p style="text-align: center; padding: 20px;">Không tìm thấy sản phẩm nào phù hợp.</p>';
        return;
    }

    const productGrid = document.createElement('div');
    productGrid.className = 'product-grid';

    filteredProducts.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        
        // THAY ĐỔI: Thêm data-id để xác định sản phẩm khi click
        productCard.dataset.id = product.id; 
        
        productCard.innerHTML = `
            <img src="${product.image}" alt="${product.name}" class="product-img">
            <h3>${product.name}</h3>
            <p>${product.price.toLocaleString('vi-VN')}₫</p>
            <button class="add-to-cart" data-id="${product.id}">Thêm vào Giỏ</button>
        `;
        productGrid.appendChild(productCard);

        // THAY ĐỔI: Gán sự kiện click vào toàn bộ thẻ sản phẩm để mở Modal Chi tiết
        productCard.addEventListener('click', (e) => {
            // Chỉ mở modal chi tiết nếu không click trực tiếp vào nút "Thêm vào Giỏ"
            if (!e.target.classList.contains('add-to-cart')) {
                const productId = parseInt(productCard.dataset.id);
                showProductDetail(productId);
            }
        });
    });
    
    productListElement.appendChild(productGrid);


    // Thêm sự kiện cho nút "Thêm vào Giỏ" (trong danh sách sản phẩm)
    document.querySelectorAll('.product-card .add-to-cart').forEach(button => {
        button.addEventListener('click', (e) => {
            const productId = parseInt(e.target.dataset.id);
            addToCart(productId);
        });
    });
}

// Hàm hiển thị Chi tiết Sản phẩm (ĐÃ CẬP NHẬT VIDEO)
function showProductDetail(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    // Lấy danh sách ảnh, nếu không có gallery thì mặc định dùng ảnh chính
    const imageGallery = product.gallery || [product.image];
    // Lấy mô tả, nếu không có thì dùng mô tả mặc định
    const productDescription = product.description || 'Sản phẩm độc quyền của Shop Nhà Tí. Vui lòng liên hệ để biết thêm chi tiết.';
    
    // --- BẮT ĐẦU LOGIC TÙY CHỌN MÀU & SIZE ---
    
    // 1. Tạo HTML cho tùy chọn MÀU SẮC
    const availableColors = product.colors && product.colors.length > 0 ? product.colors : ['Mặc định'];
    const colorsHtml = availableColors.map(color => 
        `<option value="${color}">${color}</option>`
    ).join('');

    const colorOptionGroup = `
        <div class="detail-option-group">
            <label for="detail-color-select">Màu sắc:</label>
            <select id="detail-color-select">${colorsHtml}</select>
        </div>
    `;

    // 2. Tạo HTML cho tùy chọn KÍCH CỠ (Chỉ hiển thị nếu có size)
    let sizesHtml = '';
    if (product.sizes && product.sizes.length > 0) {
        const sizeOptionsHtml = product.sizes.map(size => 
            `<option value="${size}">${size}</option>`
        ).join('');
        
        sizesHtml = `
            <div class="detail-option-group">
                <label for="detail-size-select">Kích cỡ:</label>
                <select id="detail-size-select">${sizeOptionsHtml}</select>
            </div>
        `;
    }
    
    // 3. Kết hợp các tùy chọn
    const optionsBlock = `
        <div class="detail-options">
            ${colorOptionGroup}
            ${sizesHtml}
        </div>
    `;
    
    // --- KẾT THÚC LOGIC TÙY CHỌN MÀU & SIZE ---


    // 4. Tạo HTML cho các ảnh nhỏ (thumbnails)
    const thumbnailsHtml = imageGallery.map((imgUrl, index) => `
        <img src="${imgUrl}" 
             alt="Thumbnail ${index + 1}" 
             class="detail-thumb-img ${index === 0 ? 'active-thumb' : ''}" 
             data-full-src="${imgUrl}"
             data-type="image">
    `).join('');
    
    // 5. Thêm nút Video nếu có (PHẦN MỚI)
    let videoButtonHtml = '';
    let hasVideo = product.video && product.video.trim() !== '';
    if (hasVideo) {
         videoButtonHtml = `
            <button class="detail-video-btn" data-full-src="${product.video}" data-type="video">
                 ▶️ Video 
            </button>
         `;
    }

    // Dựng nội dung chi tiết theo layout 2 cột
    detailContainer.innerHTML = `
        <div id="product-detail-${product.id}" class="product-detail-layout">
            <div class="detail-media">
                <div class="detail-main-media" id="main-product-media">
                     <img src="${product.image}" alt="${product.name}" class="detail-main-img active-media" id="main-product-image">
                     <iframe class="detail-main-video" id="main-product-video" style="display: none;" frameborder="0" allow="autoplay; encrypted-media" allowfullscreen></iframe>
                </div>

                <div class="detail-thumbnails">
                    ${thumbnailsHtml}
                    ${videoButtonHtml} 
                </div>
            </div>
            <div class="detail-info">
                <h2 class="detail-title">${product.name}</h2>
                <div class="detail-rating">★★★★★ (${Math.floor(Math.random() * 500 + 50)} Đánh Giá)</div>
                <p class="detail-price">${product.price.toLocaleString('vi-VN')}₫</p>
                
                ${optionsBlock} 

                <div class="detail-description">
                    <h3>Mô tả sản phẩm</h3>
                    <p>${productDescription}</p> 
                </div>

                <button id="add-detail-to-cart" class="add-to-cart" data-id="${product.id}">
                    🛒 Thêm vào Giỏ Hàng
                </button>
            </div>
        </div>
    `;

    // 6. Logic xử lý sự kiện click vào ảnh nhỏ (Thumbnail) và Video Button (PHẦN MỚI)
    const mainImage = document.getElementById('main-product-image');
    const mainVideo = document.getElementById('main-product-video');
    
    // Thu thập cả ảnh thumbnail và nút video
    const mediaButtons = document.querySelectorAll('.detail-thumb-img, .detail-video-btn');

    mediaButtons.forEach(button => {
        button.addEventListener('click', () => {
            const mediaType = button.dataset.type;
            const mediaSrc = button.dataset.fullSrc;
            
            // Xóa trạng thái active khỏi tất cả các nút
            mediaButtons.forEach(t => t.classList.remove('active-thumb'));
            button.classList.add('active-thumb');

            if (mediaType === 'image') {
                // Hiển thị ảnh, ẩn video
                mainImage.src = mediaSrc;
                mainImage.style.display = 'block';
                mainVideo.style.display = 'none';
                mainVideo.src = ''; // Dừng video đang chạy (bằng cách xóa src)
                
            } else if (mediaType === 'video') {
                // Hiển thị video, ẩn ảnh
                mainVideo.src = mediaSrc;
                mainImage.style.display = 'none';
                mainVideo.style.display = 'block';
            }
        });
    });


    // Gán lại sự kiện cho nút Thêm vào Giỏ trong Modal chi tiết (Giữ nguyên)
    document.getElementById('add-detail-to-cart').addEventListener('click', (e) => {
        const id = parseInt(e.target.dataset.id);
        
        // TODO: (Nâng cao) Tại đây, bạn có thể lấy giá trị size và màu sắc người dùng chọn
        
        addToCart(id);
        detailModal.classList.remove('visible'); 
    });
    
    // Hiển thị Modal
    detailModal.classList.add('visible');
}

// Hàm thêm sản phẩm vào giỏ hàng (giữ nguyên)
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const cartItem = cart.find(item => item.id === productId);

    if (cartItem) {
        cartItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    saveCart();
    renderCart();
    cartContainerElement.classList.add('visible'); 
}

// Hàm cập nhật số lượng (giữ nguyên)
function updateQuantity(productId, change) {
    const cartItem = cart.find(item => item.id === productId);
    if (cartItem) {
        cartItem.quantity += change;
        if (cartItem.quantity <= 0) {
            removeFromCart(productId);
        } else {
            saveCart();
            renderCart();
        }
    }
}

// Hàm xóa sản phẩm khỏi giỏ hàng (giữ nguyên)
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    renderCart();
}

// Hàm lưu giỏ hàng vào localStorage (giữ nguyên)
function saveCart() {
    localStorage.setItem('miniShopCart', JSON.stringify(cart));
}

// Hàm hiển thị giỏ hàng (ĐÃ CÓ HÌNH ẢNH)
function renderCart() {
    cartItemsElement.innerHTML = '';
    let total = 0;
    let itemCount = 0;

    if (cart.length === 0) {
        emptyCartMessage.style.display = 'block';
        checkoutButton.style.display = 'none'; 
    } else {
        emptyCartMessage.style.display = 'none';
        checkoutButton.style.display = 'block'; 
        
        cart.forEach(item => {
            const itemTotal = item.price * item.quantity;
            total += itemTotal;
            itemCount += item.quantity;

            const cartItemDiv = document.createElement('div');
            cartItemDiv.className = 'cart-item';
            
            // Cấu trúc mới: Ảnh | Tên/Giá | Controls/Xóa | Tổng
            cartItemDiv.innerHTML = `
                <img src="${item.image}" alt="${item.name}" class="cart-item-img">
                <div class="cart-item-info">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-price">(${item.price.toLocaleString('vi-VN')}₫)</div>
                </div>
                <div class="cart-item-controls-wrapper">
                    <div class="quantity-controls">
                        <button data-id="${item.id}" data-change="-1">-</button>
                        <span>${item.quantity}</span>
                        <button data-id="${item.id}" data-change="1">+</button>
                    </div>
                    <button class="remove-btn" data-id="${item.id}">Xóa</button>
                </div>
                <div class="cart-item-total">${itemTotal.toLocaleString('vi-VN')}₫</div>
            `;
            cartItemsElement.appendChild(cartItemDiv);
        });
    }

    cartTotalElement.textContent = total.toLocaleString('vi-VN') + '₫';
    cartCountElement.textContent = itemCount;
    
    // Thêm sự kiện cho các nút trong giỏ hàng
    document.querySelectorAll('.quantity-controls button').forEach(button => {
        button.addEventListener('click', (e) => {
            const productId = parseInt(e.target.dataset.id);
            const change = parseInt(e.target.dataset.change);
            if (change) {
                updateQuantity(productId, change);
            }
        });
    });

    document.querySelectorAll('.remove-btn').forEach(button => {
        button.addEventListener('click', (e) => {
            const productId = parseInt(e.target.dataset.id);
            removeFromCart(productId);
        });
    });
}

// Hàm xử lý tìm kiếm (giữ nguyên)
function handleSearch() {
    const searchTerm = searchInputElement.value.toLowerCase().trim();
    
    const filteredProducts = products.filter(product => 
        product.name.toLowerCase().includes(searchTerm)
    );
    
    renderProducts(filteredProducts);
}

// Khởi tạo trang web (giữ nguyên)
document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
    renderCart();

    // Gắn sự kiện cho nút Tìm Kiếm và Sắp xếp
    searchButtonElement.addEventListener('click', handleSearch);
    searchInputElement.addEventListener('keyup', (event) => {
        if (event.key === 'Enter') {
            handleSearch();
        } else if (searchInputElement.value.trim() === '') {
            sortProducts(sortSelectElement.value);
        }
    });
    sortSelectElement.addEventListener('change', (e) => {
        const selectedSortType = e.target.value;
        sortProducts(selectedSortType);
    });

    // Gắn sự kiện Mở/Đóng Giỏ hàng Modal
    cartIconElement.addEventListener('click', () => {
        cartContainerElement.classList.add('visible');
    });
    closeCartButton.addEventListener('click', () => {
        cartContainerElement.classList.remove('visible');
    });

    // Gắn sự kiện Đóng Modal Chi tiết
    closeDetailBtn.addEventListener('click', () => {
        // Đảm bảo dừng video khi đóng modal
        const mainVideo = document.getElementById('main-product-video');
        if (mainVideo) {
            mainVideo.src = ''; 
        }
        detailModal.classList.remove('visible');
    });
    
    // Gắn sự kiện click cho nút Thanh toán (có ràng buộc)
    checkoutButton.addEventListener('click', () => {
        // 1. Kiểm tra giỏ hàng có trống không
        if (cart.length === 0) {
            alert("Giỏ hàng của bạn đang trống! Hãy thêm sản phẩm trước khi thanh toán.");
            return;
        }

        // 2. Kiểm tra tính hợp lệ của Form (ràng buộc)
        const isNameValid = checkoutNameInput.value.trim() !== '';
        const isPhoneValid = checkoutPhoneInput.value.trim() !== '';
        const isAddressValid = checkoutAddressInput.value.trim() !== '';

        if (!isNameValid || !isPhoneValid || !isAddressValid) {
            alert("Vui lòng nhập đầy đủ Họ tên, Số điện thoại và Địa chỉ giao hàng.");
            
            // Kích hoạt validation message mặc định của trình duyệt
            const form = document.getElementById('checkout-form');
            form.reportValidity(); 
            
            return;
        }

        // 3. Nếu hợp lệ, thông báo thành công và xóa giỏ hàng
        const customerName = checkoutNameInput.value.trim();
        alert(`Chào ${customerName}! Đơn hàng của bạn đã được tiếp nhận thành công. Shop sẽ liên hệ với bạn qua SĐT ${checkoutPhoneInput.value} để xác nhận!`);

        // Xóa giỏ hàng và làm mới form
        cart = []; 
        saveCart(); 
        renderCart();
        
        // Đóng modal và reset input
        document.getElementById('checkout-form').reset();
        cartContainerElement.classList.remove('visible');
    });
});