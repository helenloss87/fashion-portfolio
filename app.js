// ============================================
// Fashion Portfolio - Main Application
// ============================================

// Demo credentials
const DEMO_CREDENTIALS = {
    username: 'admin',
    password: 'password123'
};

// State Management
let currentUser = null;
let portfolioItems = [];
let zoomLevel = 1;
let panX = 0;
let panY = 0;
let isPanning = false;
let startX = 0;
let startY = 0;

// Initialize app on page load
document.addEventListener('DOMContentLoaded', () => {
    loadFromLocalStorage();
    showGallery();
    updateNavigation();
    setupEventListeners();
});

// ============================================
// Local Storage Management
// ============================================

function saveToLocalStorage() {
    localStorage.setItem('currentUser', JSON.stringify(currentUser));
    localStorage.setItem('portfolioItems', JSON.stringify(portfolioItems));
}

function loadFromLocalStorage() {
    const user = localStorage.getItem('currentUser');
    const items = localStorage.getItem('portfolioItems');
    
    if (user) {
        currentUser = JSON.parse(user);
    }
    
    if (items) {
        portfolioItems = JSON.parse(items);
    } else {
        // Add demo items
        portfolioItems = [
            {
                id: 1,
                title: 'Summer Collection - Evening Gown',
                description: 'An elegant evening gown featuring flowing silk fabric with intricate beading details. Perfect for formal occasions.',
                image: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="500"%3E%3Crect fill="%23d4a574" width="400" height="500"/%3E%3Ctext x="50%25" y="50%25" font-size="24" fill="%23fff" text-anchor="middle" dominant-baseline="middle"%3ESummer Gown%3C/text%3E%3C/svg%3E',
                owner: 'admin',
                date: new Date().toISOString()
            },
            {
                id: 2,
                title: 'Winter Coat Design',
                description: 'Modern winter coat with contemporary silhouette and premium wool blend fabric. Features minimalist design with functional pockets.',
                image: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="500"%3E%3Crect fill="%232c2c2c" width="400" height="500"/%3E%3Ctext x="50%25" y="50%25" font-size="24" fill="%23fff" text-anchor="middle" dominant-baseline="middle"%3EWinter Coat%3C/text%3E%3C/svg%3E',
                owner: 'admin',
                date: new Date().toISOString()
            }
        ];
        saveToLocalStorage();
    }
}

// ============================================
// Authentication
// ============================================

function handleLogin(event) {
    event.preventDefault();
    
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    
    if (username === DEMO_CREDENTIALS.username && password === DEMO_CREDENTIALS.password) {
        currentUser = {
            username: username,
            loginTime: new Date().toISOString()
        };
        saveToLocalStorage();
        updateNavigation();
        showGallery();
        showAlert('Login berhasil!', 'success');
        
        // Clear form
        document.getElementById('username').value = '';
        document.getElementById('password').value = '';
    } else {
        showAlert('Username atau password salah!', 'error');
    }
}

function logout() {
    currentUser = null;
    saveToLocalStorage();
    updateNavigation();
    showGallery();
    showAlert('Logout berhasil!', 'success');
}

// ============================================
// Navigation
// ============================================

function updateNavigation() {
    const loginLink = document.getElementById('loginLink');
    const logoutLink = document.getElementById('logoutLink');
    const dashboardLink = document.getElementById('dashboardLink');
    
    if (currentUser) {
        loginLink.style.display = 'none';
        logoutLink.style.display = 'block';
        dashboardLink.style.display = 'block';
    } else {
        loginLink.style.display = 'block';
        logoutLink.style.display = 'none';
        dashboardLink.style.display = 'none';
    }
}

function showPage(pageId) {
    // Hide all pages
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    
    // Show selected page
    document.getElementById(pageId).classList.add('active');
}

function showLogin() {
    showPage('loginPage');
}

function showGallery() {
    showPage('galleryPage');
    loadGallery();
}

function showDashboard() {
    if (!currentUser) {
        showAlert('Anda harus login terlebih dahulu!', 'error');
        showLogin();
        return;
    }
    showPage('dashboardPage');
    loadDashboard();
}

// ============================================
// Gallery
// ============================================

function loadGallery() {
    const galleryGrid = document.getElementById('galleryGrid');
    const emptyGallery = document.getElementById('emptyGallery');
    
    galleryGrid.innerHTML = '';
    
    if (portfolioItems.length === 0) {
        emptyGallery.style.display = 'block';
        return;
    }
    
    emptyGallery.style.display = 'none';
    
    portfolioItems.forEach(item => {
        const galleryItem = document.createElement('div');
        galleryItem.className = 'gallery-item';
        galleryItem.onclick = () => openLightbox(item);
        
        galleryItem.innerHTML = `
            <img src="${item.image}" alt="${item.title}" class="gallery-item-image">
            <div class="gallery-item-info">
                <div class="gallery-item-title">${item.title}</div>
                <div class="gallery-item-description">${item.description}</div>
            </div>
        `;
        
        galleryGrid.appendChild(galleryItem);
    });
}

// ============================================
// Dashboard
// ============================================

function loadDashboard() {
    const portfolioList = document.getElementById('portfolioItems');
    const emptyPortfolio = document.getElementById('emptyPortfolio');
    const itemCount = document.getElementById('itemCount');
    
    // Filter items by current user
    const userItems = portfolioItems.filter(item => item.owner === currentUser.username);
    
    itemCount.textContent = userItems.length;
    portfolioList.innerHTML = '';
    
    if (userItems.length === 0) {
        emptyPortfolio.style.display = 'block';
        return;
    }
    
    emptyPortfolio.style.display = 'none';
    
    userItems.forEach(item => {
        const portfolioItem = document.createElement('div');
        portfolioItem.className = 'portfolio-item';
        
        const date = new Date(item.date).toLocaleDateString('id-ID');
        
        portfolioItem.innerHTML = `
            <img src="${item.image}" alt="${item.title}" class="portfolio-item-image">
            <div class="portfolio-item-content">
                <div class="portfolio-item-title">${item.title}</div>
                <div class="portfolio-item-description">${item.description}</div>
                <div class="portfolio-item-date">Uploaded: ${date}</div>
            </div>
            <div class="portfolio-item-actions">
                <button class="btn btn-secondary" onclick="openLightbox(${item.id})">View</button>
                <button class="btn btn-danger" onclick="deleteItem(${item.id})">Delete</button>
            </div>
        `;
        
        portfolioList.appendChild(portfolioItem);
    });
}

function handleUpload(event) {
    event.preventDefault();
    
    if (!currentUser) {
        showAlert('Anda harus login terlebih dahulu!', 'error');
        return;
    }
    
    const title = document.getElementById('designTitle').value;
    const description = document.getElementById('designDescription').value;
    const imageInput = document.getElementById('designImage');
    
    if (!title.trim()) {
        showAlert('Title harus diisi!', 'error');
        return;
    }
    
    if (!description.trim()) {
        showAlert('Description harus diisi!', 'error');
        return;
    }
    
    if (!imageInput.files.length) {
        showAlert('Pilih gambar terlebih dahulu!', 'error');
        return;
    }
    
    const file = imageInput.files[0];
    
    // Check file size (max 10MB)
    if (file.size > 10 * 1024 * 1024) {
        showAlert('Ukuran file terlalu besar! Max 10MB', 'error');
        return;
    }
    
    // Read file as data URL
    const reader = new FileReader();
    reader.onload = (e) => {
        const newItem = {
            id: Date.now(),
            title: title,
            description: description,
            image: e.target.result,
            owner: currentUser.username,
            date: new Date().toISOString()
        };
        
        portfolioItems.push(newItem);
        saveToLocalStorage();
        
        // Reset form
        event.target.reset();
        document.getElementById('charCount').textContent = '0/2000 characters';
        
        showAlert('Design berhasil diupload!', 'success');
        loadDashboard();
    };
    
    reader.readAsDataURL(file);
}

function deleteItem(itemId) {
    if (!confirm('Apakah Anda yakin ingin menghapus design ini?')) {
        return;
    }
    
    const itemIndex = portfolioItems.findIndex(item => item.id === itemId);
    
    if (itemIndex !== -1) {
        const item = portfolioItems[itemIndex];
        
        // Check ownership
        if (item.owner !== currentUser.username) {
            showAlert('Anda hanya bisa menghapus design Anda sendiri!', 'error');
            return;
        }
        
        portfolioItems.splice(itemIndex, 1);
        saveToLocalStorage();
        showAlert('Design berhasil dihapus!', 'success');
        loadDashboard();
        loadGallery();
    }
}

// ============================================
// Lightbox
// ============================================

function openLightbox(item) {
    const lightbox = document.getElementById('lightbox');
    const lightboxImage = document.getElementById('lightboxImage');
    const lightboxTitle = document.getElementById('lightboxTitle');
    const lightboxDescription = document.getElementById('lightboxDescription');
    
    // Handle both item object and item ID
    const itemData = typeof item === 'object' ? item : portfolioItems.find(i => i.id === item);
    
    if (!itemData) return;
    
    lightboxImage.src = itemData.image;
    lightboxTitle.textContent = itemData.title;
    lightboxDescription.textContent = itemData.description;
    
    lightbox.classList.add('active');
    
    // Reset zoom
    zoomLevel = 1;
    panX = 0;
    panY = 0;
    updateImageTransform();
    updateZoomLevel();
    
    // Setup pan and zoom listeners
    setupLightboxControls();
}

function closeLightbox() {
    const lightbox = document.getElementById('lightbox');
    lightbox.classList.remove('active');
    
    // Remove event listeners
    const lightboxImage = document.getElementById('lightboxImage');
    lightboxImage.removeEventListener('mousedown', startPan);
    lightboxImage.removeEventListener('mousemove', pan);
    lightboxImage.removeEventListener('mouseup', stopPan);
    lightboxImage.removeEventListener('mouseleave', stopPan);
    lightboxImage.removeEventListener('wheel', handleZoom);
}

function setupLightboxControls() {
    const lightboxImage = document.getElementById('lightboxImage');
    
    lightboxImage.addEventListener('mousedown', startPan);
    lightboxImage.addEventListener('mousemove', pan);
    lightboxImage.addEventListener('mouseup', stopPan);
    lightboxImage.addEventListener('mouseleave', stopPan);
    lightboxImage.addEventListener('wheel', handleZoom, { passive: false });
}

function startPan(e) {
    if (zoomLevel <= 1) return;
    
    isPanning = true;
    startX = e.clientX - panX;
    startY = e.clientY - panY;
}

function pan(e) {
    if (!isPanning) return;
    
    panX = e.clientX - startX;
    panY = e.clientY - startY;
    updateImageTransform();
}

function stopPan() {
    isPanning = false;
}

function handleZoom(e) {
    e.preventDefault();
    
    const delta = e.deltaY > 0 ? -0.1 : 0.1;
    const newZoom = Math.max(1, Math.min(4, zoomLevel + delta));
    
    if (newZoom !== zoomLevel) {
        zoomLevel = newZoom;
        
        // Reset pan when zooming out to 1x
        if (zoomLevel === 1) {
            panX = 0;
            panY = 0;
        }
        
        updateImageTransform();
        updateZoomLevel();
    }
}

function zoomIn() {
    zoomLevel = Math.min(4, zoomLevel + 0.5);
    updateImageTransform();
    updateZoomLevel();
}

function zoomOut() {
    zoomLevel = Math.max(1, zoomLevel - 0.5);
    
    if (zoomLevel === 1) {
        panX = 0;
        panY = 0;
    }
    
    updateImageTransform();
    updateZoomLevel();
}

function resetZoom() {
    zoomLevel = 1;
    panX = 0;
    panY = 0;
    updateImageTransform();
    updateZoomLevel();
}

function updateImageTransform() {
    const lightboxImage = document.getElementById('lightboxImage');
    lightboxImage.style.transform = `scale(${zoomLevel}) translate(${panX}px, ${panY}px)`;
}

function updateZoomLevel() {
    document.getElementById('zoomLevel').textContent = Math.round(zoomLevel * 100) + '%';
}

// ============================================
// Utilities
// ============================================

function showAlert(message, type = 'info') {
    const alertDiv = document.createElement('div');
    alertDiv.className = `alert alert-${type}`;
    alertDiv.textContent = message;
    
    // Add to body
    document.body.insertBefore(alertDiv, document.body.firstChild);
    
    // Remove after 3 seconds
    setTimeout(() => {
        alertDiv.remove();
    }, 3000);
}

function setupEventListeners() {
    // Character counter for description
    const descriptionInput = document.getElementById('designDescription');
    if (descriptionInput) {
        descriptionInput.addEventListener('input', (e) => {
            const charCount = e.target.value.length;
            document.getElementById('charCount').textContent = `${charCount}/2000 characters`;
        });
    }
    
    // Close lightbox with ESC key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeLightbox();
        }
    });
}
