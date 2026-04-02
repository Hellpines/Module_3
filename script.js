let imagesArray = [];

for (let i = 1; i <= 24; i++) {
    imagesArray.push({
        id: i,
        name: "Image " + i,
        url: `https://loremflickr.com/1024/768/nature?lock=${i * 3}`
    });
}

let currentIndex = 0;
let activeId = null;

const imagesList = document.getElementById('images-list');
const previewDisplay = document.getElementById('preview-display');
const closeX = document.getElementById('close-x');
const gallerySide = document.getElementById('gallery-side');
const coordsDisplay = document.getElementById('mouse-coords');

function renderNextPortion(amount = 6) {
    if (currentIndex >= imagesArray.length) return;

    const limit = (amount === imagesArray.length) ? imagesArray.length : currentIndex + amount;
    
    for (let i = currentIndex; i < limit && i < imagesArray.length; i++) {
        imagesList.appendChild(createCard(imagesArray[i]));
    }

    currentIndex = (amount === imagesArray.length) ? imagesArray.length : limit;
}

const scrollObserver = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) renderNextPortion(6);
}, { threshold: 0.1 });

scrollObserver.observe(document.getElementById('scroll-anchor'));

function createCard(data) {
    const card = document.createElement('div');
    const img = document.createElement('img');
    const p = document.createElement('p');

    img.src = data.url;
    p.textContent = data.name;

    card.className = 'card';
    card.dataset.id = data.id;
    card.append(img, p);

    card.onclick = () => showInPreview(data.id);
    card.draggable = true;

    card.ondragstart = (e) => {
        e.dataTransfer.setData('text/plain', data.id);
        coordsDisplay.style.display = 'block';
    };

    card.ondrag = (e) => {
        if (e.pageX > 0) coordsDisplay.textContent = `X: ${e.pageX}, Y: ${e.pageY}`;
    };

    card.ondragend = () => coordsDisplay.style.display = 'none';

    return card;
}

function showInPreview(id) {
    activeId = parseInt(id);
    const item = imagesArray.find(img => img.id === activeId);
    const index = imagesArray.findIndex(img => img.id === activeId);

    if (!item) return;

    document.querySelectorAll('.card').forEach(c => c.classList.remove('active'));
    const targetCards = document.querySelectorAll(`.card[data-id="${activeId}"]`);

    if (targetCards.length > 0) {
        targetCards[0].classList.add('active');
    }

    closeX.classList.remove('hidden');

    previewDisplay.innerHTML = `
        <img src="${item.url}">
        <h3>${item.name}</h3>
        <div class="nav-buttons">
            <button id="prev-btn" ${index === 0 ? 'disabled' : ''}>←</button>
            <button id="next-btn" ${index === imagesArray.length - 1 ? 'disabled' : ''}>→</button>
        </div>
    `;

    document.getElementById('prev-btn').onclick = () => changeImage(-1);
    document.getElementById('next-btn').onclick = () => changeImage(1);
}

function changeImage(step) {
    const index = imagesArray.findIndex(img => img.id === activeId);
    if (imagesArray[index + step]) showInPreview(imagesArray[index + step].id);
}

closeX.onclick = () => {
    previewDisplay.innerHTML = '';
    closeX.classList.add('hidden');
    activeId = null;
    document.querySelectorAll('.card').forEach(c => c.classList.remove('active'));
};

const previewSide = document.getElementById('preview-side');
previewSide.ondragover = (e) => e.preventDefault();

previewSide.ondrop = (e) => {
    showInPreview(e.dataTransfer.getData('text/plain'));
};

document.getElementById('upload-form').onsubmit = function(e) {
    e.preventDefault();
    const name = document.getElementById('img-name').value || `New Image ${currentIndex + 1}`;
    const file = document.getElementById('img-file').files[0];
    
    if (file) {
        const url = URL.createObjectURL(file);
        const newImg = { id: Date.now(), name: name, url: url };
        imagesArray.unshift(newImg); 
        imagesList.prepend(createCard(newImg)); 
        currentIndex++;
        this.reset();
    }
};

window.onmousemove = (e) => {
    coordsDisplay.textContent = `X: ${e.pageX}, Y: ${e.pageY}`;

    if (isResizing) {
        let layoutWidth = document.getElementById('main-layout').offsetWidth;
        let value = (e.clientX / layoutWidth) * 100;

        if (value >= 30 && value <= 80) {
            gallerySide.style.width = value + "%";
            previewSide.style.width = (100 - value) + "%";
        }

    }
};

let isResizing = false;
document.getElementById('resize-bar').onmousedown = () => isResizing = true;
window.onmouseup = () => isResizing = false;

gallerySide.onscroll = function() {
    const btn = document.getElementById('back-to-top');
    const isAtBottom = gallerySide.scrollTop + gallerySide.clientHeight >= gallerySide.scrollHeight - 5;
    
    if (isAtBottom) {
        btn.style.display = 'block';
    } else if (gallerySide.scrollTop < 100) {
        btn.style.display = 'none';
    }
};

document.getElementById('back-to-top').onclick = () => {
    gallerySide.scrollTo({ top: 0, behavior: 'smooth' });
};

window.addEventListener('keydown', (e) => {
    if (activeId === null) return;

    switch (e.key) {
        case 'ArrowLeft':
            changeImage(-1);
            break;

        case 'ArrowRight':
            changeImage(1);
            break;

        case 'Escape':
            closeX.click();
            break;
    }
});

renderNextPortion(12);