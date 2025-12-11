const puppies = [
    {
        name: "Bolita",
        category: "tiny",
        image: "https://images.unsplash.com/photo-1546527868-ccb7ee7dfa6a?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        desc: "Un pequeño pomerania"
    },
    {
        name: "Rocky",
        category: "playful",
        image: "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        desc: "Siempre listo para jugar"
    },
    {
        name: "Luna",
        category: "sleepy",
        image: "https://images.unsplash.com/photo-1548247416-ec66f4900b2e?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        desc: "Soñando con galletas"
    },
    {
        name: "Coco",
        category: "tiny",
        image: "https://images.unsplash.com/photo-1601979031925-424e5db62e5b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        desc: "El rey de la casa"
    },
    {
        name: "Nala",
        category: "playful",
        image: "https://images.unsplash.com/photo-1587300003388-59208cc962cb?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        desc: "Experta en travesuras"
    },
    {
        name: "Oso",
        category: "sleepy",
        image: "https://images.unsplash.com/photo-1529429612779-c8e40df2b54c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        desc: "5 minutos más..."
    },
    {
        name: "Bella",
        category: "tiny",
        image: "https://images.unsplash.com/photo-1517849845537-4d257902454a?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        desc: "Pequeña y valiente"
    },
    {
        name: "Toby",
        category: "playful",
        image: "https://images.unsplash.com/photo-1537151608828-ea2b11777ee8?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        desc: "Tu mejor amigo"
    }
];

const galleryGrid = document.getElementById('galleryGrid');
const filterBtns = document.querySelectorAll('.filter-btn');
const likeBtn = document.getElementById('likeBtn');

// Render Gallery
function renderGallery(filter = 'all') {
    galleryGrid.innerHTML = '';

    const filteredPuppies = filter === 'all'
        ? puppies
        : puppies.filter(p => p.category === filter);

    filteredPuppies.forEach(puppy => {
        const item = document.createElement('div');
        item.className = 'gallery-item';
        item.innerHTML = `
            <img src="${puppy.image}" alt="${puppy.name}">
            <div class="gallery-overlay">
                <h3>${puppy.name}</h3>
                <p>${puppy.desc}</p>
            </div>
        `;
        galleryGrid.appendChild(item);
    });
}

// Filter Logic
filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Update active button
        document.querySelector('.filter-btn.active').classList.remove('active');
        btn.classList.add('active');

        // Filter gallery
        const filterValue = btn.getAttribute('data-filter');
        renderGallery(filterValue);
    });
});

// Like Button Logic
likeBtn.addEventListener('click', () => {
    likeBtn.classList.toggle('liked');
    const icon = likeBtn.querySelector('i');
    const text = likeBtn.querySelector('span');

    if (likeBtn.classList.contains('liked')) {
        icon.classList.remove('far');
        icon.classList.add('fas');
        text.textContent = '¡Gracias!';

        // Simple confetti effect (console log for now)
        console.log('❤️ Amor enviado!');
    } else {
        icon.classList.remove('fas');
        icon.classList.add('far');
        text.textContent = 'Dar Amor';
    }
});

// Scroll Function
function scrollToGallery() {
    document.getElementById('gallery').scrollIntoView({ behavior: 'smooth' });
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    renderGallery();
});
