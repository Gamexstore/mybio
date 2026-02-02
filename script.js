const targetUrl = 'https://gamexstore.github.io/my-game-store/';
const copyBtn = document.getElementById('copyBtn');
const btnText = document.getElementById('btnText');
const copyIcon = document.getElementById('copyIcon');
const safariBtn = document.getElementById('safariBtn');
const chromeBtn = document.getElementById('chromeBtn');

if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
        try {
            await navigator.clipboard.writeText(targetUrl);
            showCopiedState();
        } catch (err) {
            // Fallback for older browsers
            const textArea = document.createElement('textarea');
            textArea.value = targetUrl;
            document.body.appendChild(textArea);
            textArea.select();

            try {
                document.execCommand('copy');
                showCopiedState();
            } catch (err) {
                console.error('Failed to copy', err);
                btnText.textContent = "Manual Copy Needed";
            }

            document.body.removeChild(textArea);
        }
    });
}

if (chromeBtn) {
    chromeBtn.addEventListener('click', () => {
        // Android Intent for Chrome
        const intentUrl = `intent://gamexstore.github.io/my-game-store/#Intent;scheme=https;package=com.android.chrome;end`;
        window.location.href = intentUrl;

        // Fallback for non-Android
        setTimeout(() => {
            window.location.href = targetUrl;
        }, 500);
    });
}

if (safariBtn) {
    safariBtn.addEventListener('click', () => {
        // Safari deep link is not natively supported like Chrome's intent, 
        // but opening the standard URL in a new window often prompts or helps.
        // The most reliable way for iOS is still Copy Link, but we provide this:
        window.location.href = targetUrl;
    });
}

function showCopiedState() {
    copyBtn.classList.add('copied');
    const originalText = btnText.innerHTML;
    const originalIcon = copyIcon.innerHTML;

    // Change text
    btnText.textContent = 'Link Copied!';

    // Change icon to checkmark
    copyIcon.innerHTML = `
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="20 6 9 17 4 12"></polyline>
        </svg>
    `;

    // Reset after 3 seconds
    setTimeout(() => {
        copyBtn.classList.remove('copied');
        btnText.innerHTML = originalText;
        copyIcon.innerHTML = originalIcon;
    }, 3000);
}

// Particle animation setup
function createParticles() {
    const container = document.querySelector('.particles');
    if (!container) return;

    for (let i = 0; i < 20; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');

        const size = Math.random() * 20 + 5;
        const left = Math.random() * 100;
        const delay = Math.random() * 10;
        const duration = Math.random() * 10 + 10;

        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        particle.style.left = `${left}%`;
        particle.style.bottom = '-50px';
        particle.style.animationDelay = `${delay}s`;
        particle.style.animationDuration = `${duration}s`;

        container.appendChild(particle);
    }
}

document.addEventListener('DOMContentLoaded', createParticles);
