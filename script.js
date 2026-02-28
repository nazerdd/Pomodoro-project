// 1. En başa ses dosyasını tanımlıyoruz
const tikSesi = new Audio('tik1.mp3.mp3'); 

let kalanSure = 60 * 25 ;
let zamanlayici;
let molaModu = false; 
let turSayisi = 0;

const zamanGostergesi = document.getElementById("zaman");
const durumYazisi = document.getElementById("durum");
const turGostergesi = document.getElementById("tur");

function ekraniGuncelle() {
    let dakika = Math.floor(kalanSure / 60);
    let saniye = kalanSure % 60;
    if (saniye < 10) saniye = "0" + saniye;
    zamanGostergesi.innerText = dakika + ":" + saniye;
}

// BAŞLAT BUTONU (GÜNCELLENDİ)
document.getElementById("baslatBtn").onclick = function() {
    tikSesi.play(); // Butona basınca tık sesi çalacak
    if (zamanlayici) return; 

    zamanlayici = setInterval(function() {
        kalanSure--;
        ekraniGuncelle();

        if (kalanSure < 0) {
            clearInterval(zamanlayici);
            zamanlayici = null;

            if (!molaModu) {
                confetti({
                    particleCount: 150,
                    spread: 70,
                    origin: { y: 0.6 }
                });
                
                molaModu = true;
                kalanSure = 5 * 60; 
                durumYazisi.innerText = "Mola Başladı! Dinlen ☕";
                durumYazisi.style.color = "#d3409d"; 
                turSayisi++;
                turGostergesi.innerText = "Tamamlanan Tur: " + turSayisi;
                alert("Çalışma bitti, mola zamanı!");
                document.body.style.backgroundColor = "#27ae60";
            } else {
                molaModu = false;
                kalanSure = 25 * 60;
                durumYazisi.innerText = "Çalışma Zamanı! Odaklan Naz 💻";
                durumYazisi.style.color = "#e74c3c"; 
                alert("Mola bitti, hadi tekrar başlayalım!");
                document.body.style.backgroundColor = "#2c3e50"; // Çalışmaya dönünce renk değişsin
            }
            ekraniGuncelle();
        }
    }, 1000);
};

// DURDUR BUTONU (GÜNCELLENDİ)
document.getElementById("durdurBtn").onclick = function() {
    tikSesi.play(); // Durdurunca da tık sesi çalacak
    clearInterval(zamanlayici);
    zamanlayici = null;
};

// --- TO-DO LİSTESİ KODLARIN ---
const todoInput = document.getElementById("todoInput");
const ekleBtn = document.getElementById("ekleBtn");
const todoList = document.getElementById("todoList");

ekleBtn.onclick = function() {
    const gorevMetni = todoInput.value;
    if (gorevMetni === "") return; 

    const li = document.createElement("li");
    li.className = "todo-item";
    
    li.innerHTML = `
        <input type="checkbox" class="check">
        <span>${gorevMetni}</span>
    `;

    todoList.appendChild(li);
    todoInput.value = ""; 

    const checkbox = li.querySelector(".check");
    checkbox.onchange = function() {
        if (this.checked) {
            li.classList.add("completed");
            // Görev tamamlanınca da konfeti patlasın istersen buraya ekleyebiliriz
        } else {
            li.classList.remove("completed");
        }
    };
};

document.getElementById("sifirlaBtn").onclick = function() {
    tikSesi.play(); // Buton sesi duyulsun
    
    // 1. Sayacı tamamen durdur (artık saniyeler düşmez)
    clearInterval(zamanlayici);
    zamanlayici = null;
    
    // 2. Süreyi tekrar 25 dakikaya ayarla
    kalanSure = 25 * 60; 
    molaModu = false; 
    
    // 3. Ekrandaki yazıları ve arka plan rengini düzelt
    durumYazisi.innerText = "Odaklanma Zamanı! 💻";
    durumYazisi.style.color = "#e74c3c";
    document.body.style.backgroundColor = "#2c3e50"; 
    
    // 4. Ekranda tekrar "25:00" yazmasını sağla
    ekraniGuncelle(); 
};

