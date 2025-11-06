document.addEventListener('DOMContentLoaded', function() {
    const items = document.querySelectorAll('.ebook-item');
    const displayTitle = document.getElementById('ebook-display-title');
    let currentIndex = 0;

    // Fungsi untuk memperbarui tampilan
    function updateEbookDisplay() {
        // Hapus class 'active' dari semua item
        items.forEach(item => item.classList.remove('active'));

        // Tambahkan class 'active' ke item saat ini
        items[currentIndex].classList.add('active');

        // Perbarui Judul di bawah cover
        const currentTitle = items[currentIndex].getAttribute('data-title');
        displayTitle.textContent = currentTitle;
    }

    // Fungsi untuk mengubah eBook (arah: 1 untuk kanan, -1 untuk kiri)
    window.changeEbook = function(direction) {
        currentIndex += direction;

        // Logika looping (kembali ke awal jika sudah di akhir, atau ke akhir jika di awal)
        if (currentIndex >= items.length) {
            currentIndex = 0; // Kembali ke item pertama
        } else if (currentIndex < 0) {
            currentIndex = items.length - 1; // Kembali ke item terakhir
        }

        updateEbookDisplay();
    };

    // Inisialisasi tampilan awal
    updateEbookDisplay();
});