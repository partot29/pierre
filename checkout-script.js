document.getElementById('purchaseForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const btn = document.querySelector('.btn-pay');
    btn.innerText = "Memproses...";
    btn.disabled = true;

    // Simulasi loading proses pembayaran
    setTimeout(() => {
        alert("Terima kasih! Pesanan Anda telah diterima dan sedang kami proses.");
        window.location.href = "index.html"; // Kembali ke home setelah sukses
    }, 2000);
});

// Efek sederhana: Update harga jika metode pembayaran berubah (opsional)
document.getElementById('paymentMethod').addEventListener('change', function() {
    console.log("Metode pembayaran diubah ke: " + this.value);
});