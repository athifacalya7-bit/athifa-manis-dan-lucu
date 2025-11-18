// Event akan dijalankan setelah seluruh elemen HTML selesai dimuat
document.addEventListener('DOMContentLoaded', function() {
    
    // Mengambil elemen yang akan digunakan dari HTML
    const display = document.getElementById('display');
    const statusImage = document.getElementById('statusImage');
    const buttons = document.querySelectorAll('.btn-calc');

    // KODE UNTUK MENGHAPUS BAGIAN ATAS KALKULATOR (statusImage)
    // Jika elemen statusImage ditemukan di HTML, hapus elemen induknya (div)
    if (statusImage) {
        // statusImage.parentNode adalah div yang membungkus gambar status
        statusImage.parentNode.remove(); 
    }
    // AKHIR KODE PENGHAPUSAN

    // Menentukan gambar yang digunakan untuk status kalkulator 
    const imgNormal = 'https://placehold.co/400x100/FCE7F6/831843?text=kalkulator';
    // Success dan Error menggunakan warna cerah namun teks gelap
    const imgSuccess = 'https://placehold.co/400x100/A3E635/1F2937?text=Berhasil!';
    const imgError = 'https://placehold.co/400x100/FCA5A5/1F2937?text=Kesalahan!';

    // Fungsi untuk mengubah gambar status kalkulator sesuai kondisi
    function changeImage(state) {
        // Cek apakah statusImage masih ada sebelum mencoba mengubah src
        if (!statusImage) return;

        if (state === 'success') {
            statusImage.src = imgSuccess;
            statusImage.alt = "Perhitungan Sukses";
        } else if (state === 'error') {
            statusImage.src = imgError;
            statusImage.alt = "Error Perhitungan";
        } else {
            // Jika tidak ada status khusus, gambar kembali ke normal
            statusImage.src = imgNormal;
            statusImage.alt = "Status Kalkulator";
        }
    }

    // Menghapus seluruh angka di display dan mengembalikan status gambar ke normal
    function clearDisplay() {
        display.value = '';
        changeImage('normal');
    }

    // Menghapus satu karakter terakhir pada display
    function deleteLastChar() {
        display.value = display.value.slice(0, -1);
    }

    // Menambah angka atau simbol ke display
    function appendToDisplay(value) {
        display.value += value;
    }

    // Menghitung hasil perhitungan di display
    function calculateResult() {
        // Cek apakah display kosong
        if (display.value === '') {
            changeImage('error');
            display.value = 'Kosong!';
            setTimeout(clearDisplay, 1500); // Menghapus pesan setelah 1,5 detik
            return;
        }

        try {
            // Menggunakan eval untuk menghitung nilai, sekaligus mengubah % menjadi /100
            let result = eval(display.value.replace(/%/g, '/100'));

            // Cek apakah hasil valid
            if (isFinite(result)) {
                display.value = result;
                changeImage('success'); 
            } else {
                throw new Error("Hasil tidak valid");
            }

        } catch (error) {
            // Jika terjadi error, tampilkan pesan error
            console.error("Error kalkulasi:", error);
            display.value = 'Error';
            changeImage('error');
            setTimeout(clearDisplay, 1500);
        }
    }

    // Event ketika tombol kalkulator diklik
    buttons.forEach(button => {
        button.addEventListener('click', () => {
            const value = button.getAttribute('data-value');

            // Menentukan aksi berdasarkan value tombol
            switch(value) {
                case 'C':
                    clearDisplay();
                    break;
                case 'DEL':
                    deleteLastChar();
                    break;
                case '=':
                    calculateResult();
                    break;
                default:
                    // Jika sebelumnya status sukses/error, reset display dulu
                    if (statusImage && (statusImage.src === imgSuccess || statusImage.src === imgError)) {
                        clearDisplay();
                    }
                    appendToDisplay(value);
                    break;
            }
        });
    });

    // Event ketika pengguna menekan keyboard
    document.addEventListener('keydown', (e) => {
        const key = e.key;

        // Input angka dan operator dari keyboard
        if (key >= '0' && key <= '9' || key === '.' || key === '+' || key === '-' || key === '*' || key === '/' || key === '%') {
            if (statusImage && (statusImage.src === imgSuccess || statusImage.src === imgError)) {
                clearDisplay();
            }
            appendToDisplay(key);
            e.preventDefault();
        } 
        // Enter atau = untuk menghitung
        else if (key === 'Enter' || key === '=') {
            calculateResult();
            e.preventDefault();
        } 
        // Backspace untuk menghapus satu karakter
        else if (key === 'Backspace') {
            deleteLastChar();
            e.preventDefault();
        } 
        // ESC atau huruf C untuk clear
        else if (key === 'Escape' || key.toLowerCase() === 'c') {
            clearDisplay();
            e.preventDefault();
        }
    });

});