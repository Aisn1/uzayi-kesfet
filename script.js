// NOVA sitesi için etkileşimli JavaScript özellikleri.
document.addEventListener("DOMContentLoaded", function () {
    // 1. Özellik: Açık/koyu tema geçişi.
    const themeButton = document.getElementById("theme-toggle");
    themeButton.addEventListener("click", function () {
        document.body.classList.toggle("light-theme");
        const lightIsActive = document.body.classList.contains("light-theme");
        themeButton.textContent = lightIsActive ? "Koyu Tema" : "Açık Tema";
        themeButton.setAttribute("aria-pressed", String(lightIsActive));
    });

    // 2. Özellik: SSS sorularını açıp kapatan akordeon.
    document.querySelectorAll(".faq-question").forEach(function (question) {
        question.addEventListener("click", function () {
            const answer = question.nextElementSibling;
            const isOpen = question.getAttribute("aria-expanded") === "true";
            question.setAttribute("aria-expanded", String(!isOpen));
            answer.hidden = isOpen;
        });
    });

    // Formu sunucuya göndermeden önce boş alan ve e-posta kontrolü.
    const form = document.getElementById("contact-form");
    const errorBox = document.getElementById("form-errors");
    form.addEventListener("submit", function (event) {
        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const topic = document.getElementById("topic").value.trim();
        const message = document.getElementById("message").value.trim();
        const errors = [];
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

        if (!name || !email || !topic || !message) {
            errors.push("Lütfen tüm alanları doldur.");
        }
        if (email && !emailPattern.test(email)) {
            errors.push("Lütfen geçerli bir e-posta adresi gir.");
        }

        if (errors.length > 0) {
            event.preventDefault(); // Hata varsa sayfanın yenilenmesini ve POST isteğini engeller.
            errorBox.innerHTML = errors.map(function (error) {
                return "<p>• " + error + "</p>";
            }).join("");
        } else {
            errorBox.textContent = "";
            // Hata yoksa varsayılan form gönderimi POST ile islem.php dosyasına gider.
        }
    });

    // 3. Özellik: Yıldız seçilince rastgele bir gerçek deniz gemisi gösterilir.
    const starMap = document.getElementById("star-map");
    const shipEmpty = document.getElementById("ship-empty");
    const shipResult = document.getElementById("ship-result");
    const shipDetail = document.getElementById("ship-detail");

    // Gemilerin görselleri mevcut assets klasöründeki dosyalardan alınır.
    const ships = [
        {
            name: "Kuzey Işığı",
            type: "Konteyner gemisi",
            image: "assets/container-ship.jpg",
            alt: "Açık denizde ilerleyen konteyner gemisi",
            description: "Konteyner gemileri, ürünleri standart metal konteynerler içinde limanlar arasında taşır. Büyük yükleri uzun mesafelerde ulaştırmak için kullanılır.",
            purpose: "Uluslararası yük taşımacılığı",
            specs: ["Yük gemisi", "Uzun mesafe", "Konteyner taşımacılığı"]
        },
        {
            name: "Mavi Ufuk",
            type: "Yelkenli tekne",
            image: "assets/sailboat.jpg",
            alt: "Denizde yelken açan yelkenli tekne",
            description: "Yelkenli tekneler, hareket etmek için rüzgârın gücünden yararlanır. Gezi, spor ve uzun deniz yolculuklarında kullanılabilir.",
            purpose: "Gezi ve yelken seyri",
            specs: ["Yelkenli", "Rüzgâr gücü", "Deniz gezisi"]
        },
        {
            name: "Mavi Hat",
            type: "Yolcu feribotu",
            image: "assets/ferry.jpg",
            alt: "Denizde yol alan yolcu feribotu",
            description: "Feribotlar yolcuları, bazı seferlerde otomobil ve diğer araçları, iki kıyı veya liman arasında taşır.",
            purpose: "Yolcu ve araç taşımacılığı",
            specs: ["Yolcu gemisi", "Kısa ve orta mesafe", "Düzenli sefer"]
        }
    ];

    // Haritada farklı konumlara 18 tıklanabilir yıldız yerleştirir.
    const starPositions = [
        [13, 24], [28, 18], [43, 30], [60, 19], [79, 25], [89, 43],
        [18, 48], [35, 52], [52, 43], [70, 52], [82, 69], [61, 78],
        [42, 73], [24, 82], [9, 68], [91, 83], [49, 12], [73, 35]
    ];

    if (starMap) {
        starPositions.forEach(function (position, index) {
            const star = document.createElement("button");
            star.type = "button";
            star.className = "map-star";
            star.style.setProperty("--x", position[0] + "%");
            star.style.setProperty("--y", position[1] + "%");
            star.style.setProperty("--star-size", (index % 4 === 0 ? 8 : 5) + "px");
            star.setAttribute("aria-label", (index + 1) + ". yıldız noktasını keşfet");
            star.innerHTML = "<span aria-hidden='true'></span>";

            star.addEventListener("click", function () {
                // Önceki yıldızın seçili görünümünü kaldırır.
                starMap.querySelectorAll(".map-star").forEach(function (item) {
                    item.classList.remove("is-selected");
                    item.setAttribute("aria-pressed", "false");
                });
                star.classList.add("is-selected");
                star.setAttribute("aria-pressed", "true");

                // Her yıldız tıklamasında gemiler arasından rastgele birini seçer.
                const randomIndex = Math.floor(Math.random() * ships.length);
                const selectedShip = ships[randomIndex];
                showShip(selectedShip);
            });

            starMap.appendChild(star);
        });
    }

    function showShip(ship) {
        shipEmpty.hidden = true;
        shipDetail.hidden = true;
        shipResult.hidden = false;

        // Kartın tamamı butondur; tıklanınca geminin kısa bilgileri açılır.
        shipResult.innerHTML = `
            <button type="button" class="ship-result-card" aria-label="${ship.name} gemisinin bilgilerini göster">
                <img src="${ship.image}" alt="${ship.alt}" onerror="this.style.display='none'">
                <div class="ship-card-copy">
                    <span class="ship-card-kicker">${ship.type}</span>
                    <h3>${ship.name}</h3>
                    <p>Bu gemiyi daha yakından tanımak için karta tıkla.</p>
                    <span class="ship-card-hint">GEMİ BİLGİLERİNİ GÖR ↗</span>
                </div>
            </button>
        `;

        shipResult.querySelector(".ship-result-card").addEventListener("click", function () {
            shipDetail.innerHTML = `
                <h3>${ship.name} · ${ship.type}</h3>
                <p>${ship.description}</p>
                <p><strong>Kullanım alanı:</strong> ${ship.purpose}</p>
                <div class="ship-specs">${ship.specs.map(function (spec) { return `<span>${spec}</span>`; }).join("")}</div>
            `;
            shipDetail.hidden = false;
        });
    }

});
