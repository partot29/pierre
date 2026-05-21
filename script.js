// Data Kontak Brand (Simulasi Database)
const brandData = {
    "Samsung": {
        wa: "+62 811-1234-567",
        call: "0800-1-401-555",
        hours: "08:00 - 20:00 WIB"
    },
    "Apple": {
        wa: "+62 812-9999-888",
        call: "1500-345",
        hours: "09:00 - 18:00 WIB"
    },
    "Xiaomi": {
        wa: "+62 813-0000-111",
        call: "0800-1-401-999",
        hours: "09:00 - 21:00 WIB"
    },
    "Oppo": {
        wa: "+62 815-2222-333",
        call: "021-2907-6776",
        hours: "08:00 - 17:00 WIB"
    }
};

// 1. Smooth Scrolling untuk Navigasi
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// 2. Filter Produk Sederhana (Logika Tampilan)
const navItems = document.querySelectorAll('.nav-item[data-filter]');
navItems.forEach(item => {
    item.addEventListener('click', () => {
        const filter = item.getAttribute('data-filter');
        console.log(`Filtering for: ${filter}`);
        // Di sini Anda bisa menambahkan logika menyembunyikan/menampilkan kartu produk
        // Untuk demo, kita beri efek visual pada navbar
        navItems.forEach(i => i.style.color = '');
        item.style.color = '#007AFF';
    });
});

// 3. Modal Pop-up Logic
const modal = document.getElementById("contactModal");
const contactBtns = document.querySelectorAll(".contact-btn");
const closeBtn = document.querySelector(".close-modal");

contactBtns.forEach(btn => {
    btn.addEventListener("click", () => {
        const brandName = btn.parentElement.getAttribute("data-brand");
        const data = brandData[brandName];
        
        document.getElementById("modalBrandTitle").innerText = `${brandName} Support`;
        document.getElementById("modalDetails").innerHTML = `
            <p><strong>WhatsApp:</strong> ${data.wa}</p>
            <p><strong>Call Center:</strong> ${data.call}</p>
            <p><strong>Jam Operasional:</strong> ${data.hours}</p>
            <br>
            <button class="btn-primary" style="width:100%">Chat Sekarang</button>
        `;
        
        modal.style.display = "block";
    });
});

closeBtn.onclick = () => modal.style.display = "none";
window.onclick = (event) => { if (event.target == modal) modal.style.display = "none"; };

// 4. Scroll Reveal Effect
function reveal() {
    const reveals = document.querySelectorAll(".reveal");
    reveals.forEach(el => {
        const windowHeight = window.innerHeight;
        const elementTop = el.getBoundingClientRect().top;
        const elementVisible = 150;
        
        if (elementTop < windowHeight - elementVisible) {
            el.classList.add("active");
        }
    });
}

window.addEventListener("scroll", reveal);

// Trigger sekali saat load
reveal();