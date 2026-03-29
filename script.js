const noBtn = document.getElementById('no-btn');
const yesBtn = document.getElementById('yes-btn');
const mainContainer = document.getElementById('main-container');
const successMessage = document.getElementById('success-message');

const mainTitle = document.getElementById('main-title');
const mainDesc = document.getElementById('main-desc');
const emoji = document.getElementById('emoji');

let noCount = 0;
let yesBtnFontSize = 16;
let yesBtnPaddingVertical = 15;
let yesBtnPaddingHorizontal = 25;
let noScale = 1;

// "Hayır" butonuna tıklama mantığı
noBtn.addEventListener('click', () => {
    noCount++;

    if (noCount === 1) {
        emoji.innerHTML = '🥺';
        mainTitle.innerHTML = 'Emin misin güzelim?';
        mainDesc.innerHTML = 'Belki bir şans daha verirsin?';
        yesBtn.innerHTML = 'Kıyamadım, affediyorum 🌸';
        noBtn.innerHTML = 'Eminim 💔';
    }
    else if (noCount === 2) {
        emoji.innerHTML = '🥲';
        mainTitle.innerHTML = 'Hadi ama cidden mi? 🥺';
        mainDesc.innerHTML = 'Hadi barışalım artık lütfen.';
        yesBtn.innerHTML = 'Tamam, affettim 🌸';
        noBtn.innerHTML = 'Affetmiyorum! 😠';
    }
    else if (noCount === 3) {
        emoji.innerHTML = '😭';
        mainTitle.innerHTML = 'Ama cidden çok üzgünüm. ';
        mainDesc.innerHTML = 'Lütfen beni affet.';
        yesBtn.innerHTML = 'İyi ya tamam affediyorum 🙄';
        noBtn.innerHTML = 'Beni ilgilendirmez 🧊';
    }
    else if (noCount >= 4) {
        yesBtnFontSize += 10;
        yesBtnPaddingVertical += 5;
        yesBtnPaddingHorizontal += 10;
        yesBtn.style.fontSize = `${yesBtnFontSize}px`;
        yesBtn.style.padding = `${yesBtnPaddingVertical}px ${yesBtnPaddingHorizontal}px`;
        
        noScale -= 0.3;
        noBtn.style.transform = `scale(${noScale})`;
        
        if (noCount >= 6) {
            noBtn.style.display = 'none';
        }
    }
});


// "Evet" butonuna tıklama
yesBtn.addEventListener('click', () => {
    mainContainer.style.display = 'none';
    successMessage.style.display = 'block';

    createHearts();
});

function createHearts() {
    const heartsCount = 100;

    for (let i = 0; i < heartsCount; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.classList.add('heart');
            const flowers = ['🌸', '🌻', '🌹', '🌼', '🌷', '🌺', '🪷'];
            heart.innerHTML = flowers[Math.floor(Math.random() * flowers.length)];

            // Rastgele başlangıç pozisyonu ve boyut
            heart.style.left = Math.random() * 100 + 'vw';
            heart.style.fontSize = (Math.random() * 20 + 10) + 'px';

            // Rastgele düşme süresi (2-5 saniye)
            const duration = Math.random() * 3 + 2;
            heart.style.animationDuration = duration + 's';

            document.body.appendChild(heart);

            // Animasyon bitince elementi sil
            setTimeout(() => {
                heart.remove();
            }, duration * 1000);

        }, i * 50); // 50ms aralıklarla çiçekler çıksın
    }
}
