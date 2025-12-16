// GALERI.JS - VERSI PERBAIKAN
const initGaleri = () => {
    console.log('=== Galeri Script Dimulai ===');
    
    // PERBAIKAN SELECTOR: Gunakan selector yang tepat
    const cards = document.querySelectorAll('.galeri .naturware-card.card');
    
    console.log('Jumlah card ditemukan:', cards.length);
    
    if (cards.length === 0) {
        console.warn('Tidak ada card ditemukan!');
        // Coba selector alternatif
        const altCards = document.querySelectorAll('.naturware-card');
        console.log('Mencoba selector alternatif:', altCards.length);
        return;
    }
    
    cards.forEach((card, index) => {
        const img = card.querySelector('img');
        const caption = card.querySelector('.caption-text') || card.querySelector('p');
        
        if (!img || !caption) {
            console.warn(`Card ${index + 1} tidak memiliki img atau caption`);
            return;
        }
        
        console.log(`Mengatur card ${index + 1}:`, caption.textContent);
        
        // Sembunyikan caption di awal
        caption.style.display = 'none';
        caption.style.opacity = '0';
        caption.style.transition = 'all 0.3s ease';
        
        // Hover effect
        img.addEventListener('mouseenter', () => {
            img.classList.add('hover-aktif');
            img.style.cursor = 'pointer';
        });
        
        img.addEventListener('mouseleave', () => {
            img.classList.remove('hover-aktif');
        });
        
        // Click untuk menampilkan/sembunyikan caption
        img.addEventListener('click', (e) => {
            e.stopPropagation();
            
            if (caption.style.display === 'none' || caption.style.display === '') {
                // Tampilkan caption
                caption.style.display = 'block';
                setTimeout(() => {
                    caption.style.opacity = '1';
                }, 10);
                caption.style.fontWeight = 'bold';
                caption.style.color = '#8B4513'; // brown
                caption.style.backgroundColor = 'rgba(255, 255, 255, 0.9)';
                caption.style.padding = '8px';
                caption.style.borderRadius = '5px';
                caption.style.marginTop = '10px';
                
                // Tambah efek pada gambar
                img.style.filter = 'brightness(0.9)';
            } else {
                // Sembunyikan caption
                caption.style.opacity = '0';
                setTimeout(() => {
                    caption.style.display = 'none';
                }, 300);
                img.style.filter = 'brightness(1)';
            }
        });
        
        // Tambah tooltip
        img.title = "Klik untuk menampilkan/sembunyikan deskripsi";
    });
    
    console.log('=== Galeri Siap Digunakan ===');
};

// Export untuk penggunaan module
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { initGaleri };
}