const input = document.getElementById("urun-input");
const ekleBtn = document.getElementById("ekle-btn");
const listeUl = document.getElementById("liste");
const temizleBtn = document.getElementById("temizle-btn");
const temaBtn = document.getElementById("tema-btn");
const dilSecici = document.getElementById("dil-secici");
const baslik = document.getElementById("baslik");

// 4 Dilli Sözlük
const diller = {
    tr: {
        baslik: "Alışveriş Listesi",
        inputPlaceholder: "Ne alacaksın?",
        ekleBtn: "Ekle",
        temizleBtn: "Listeyi Temizle",
        uyari: "Lütfen bir ürün girin!",
        onay: "Tüm listeyi silmek istediğine emin misin?"
    },
    en: {
        baslik: "Shopping List",
        inputPlaceholder: "What to buy?",
        ekleBtn: "Add",
        temizleBtn: "Clear List",
        uyari: "Please enter an item!",
        onay: "Are you sure you want to clear the entire list?"
    },
    de: {
        baslik: "Einkaufsliste",
        inputPlaceholder: "Was kaufen?",
        ekleBtn: "Hinzufügen",
        temizleBtn: "Liste leeren",
        uyari: "Bitte geben Sie ein Produkt ein!",
        onay: "Sind Sie sicher, dass Sie die Liste leeren wollen?"
    },
    ar: {
        baslik: "قائمة التسوق",
        inputPlaceholder: "ماذا ستشتري؟",
        ekleBtn: "إضافة",
        temizleBtn: "مسح القائمة",
        uyari: "يرجى إدخال منتج!",
        onay: "هل أنت متأكد أنك تريد مسح القائمة بأكملها؟"
    }
};

let urunler = JSON.parse(localStorage.getItem("alisverisListesi")) || [];
let mevcutTema = localStorage.getItem("tema") || "isik";
let mevcutDil = localStorage.getItem("dil") || "tr";

function baslat() {
    if (mevcutTema === "karanlik") document.body.classList.add("dark-mode");
    dilSecici.value = mevcutDil;
    dilGuncelle();
    listeYukle();
}

function dilGuncelle() {
    const secilenDil = dilSecici.value;
    localStorage.setItem("dil", secilenDil);
    
    // Arapça seçilirse sağdan sola (RTL) modunu aç
    if (secilenDil === "ar") {
        document.body.classList.add("rtl");
    } else {
        document.body.classList.remove("rtl");
    }

    // Metinleri Güncelle
    const sozluk = diller[secilenDil];
    baslik.innerHTML = `<i class="fa-solid fa-basket-shopping"></i> ${sozluk.baslik}`;
    input.placeholder = sozluk.inputPlaceholder;
    ekleBtn.innerText = sozluk.ekleBtn;
    temizleBtn.innerText = sozluk.temizleBtn;
}

function listeYukle() {
    listeUl.innerHTML = "";
    urunler.forEach((urun, indeks) => {
        const li = document.createElement("li");
        li.innerHTML = `
            <span>${urun}</span>
            <i onclick="urunSil(${indeks})" class="fa-solid fa-trash" style="color:#e74c3c; cursor:pointer"></i>
        `;
        listeUl.appendChild(li);
    });
}

function urunEkle() {
    if (input.value.trim() !== "") {
        urunler.push(input.value);
        localStorage.setItem("alisverisListesi", JSON.stringify(urunler));
        listeYukle();
        input.value = "";
    } else {
        alert(diller[dilSecici.value].uyari);
    }
}

window.urunSil = function(indeks) {
    urunler.splice(indeks, 1);
    localStorage.setItem("alisverisListesi", JSON.stringify(urunler));
    listeYukle();
}

temaBtn.onclick = () => {
    document.body.classList.toggle("dark-mode");
    localStorage.setItem("tema", document.body.classList.contains("dark-mode") ? "karanlik" : "isik");
};

dilSecici.onchange = dilGuncelle;
ekleBtn.onclick = urunEkle;
temizleBtn.onclick = () => {
    if(confirm(diller[dilSecici.value].onay)) {
        urunler = [];
        localStorage.removeItem("alisverisListesi");
        listeYukle();
    }
};

// Enter tuşu desteği
input.onkeydown = (e) => { if(e.key === "Enter") urunEkle(); };

baslat();