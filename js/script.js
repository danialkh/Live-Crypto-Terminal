document.addEventListener('DOMContentLoaded', () => {
    const symbols = ['BTCUSDT', 'ETHUSDT', 'SOLUSDT', 'XRPUSDT', 'ADAUSDT', 'DOTUSDT'];
    const priceMap = {};

    // Live Clock
    setInterval(() => {
        document.getElementById('live-clock').innerText = new Date().toLocaleTimeString();
    }, 1000);

    // Fetch Binance Data
    const fetchPrices = async () => {
        try {
            const response = await fetch('https://api.binance.com/api/v3/ticker/price');
            const data = await response.json();
            
            data.filter(item => symbols.includes(item.symbol)).forEach(item => {
                const el = document.getElementById(item.symbol);
                if (!el) return;
                
                const valEl = el.querySelector('.val');
                const newPrice = parseFloat(item.price).toFixed(2);
                const oldPrice = priceMap[item.symbol];

                if (oldPrice && newPrice !== oldPrice) {
                    el.classList.remove('flash-green', 'flash-red');
                    void el.offsetWidth; // Trigger reflow
                    el.classList.add(newPrice > oldPrice ? 'flash-green' : 'flash-red');
                }

                valEl.innerText = `$${newPrice}`;
                priceMap[item.symbol] = newPrice;
            });
        } catch (e) { console.error("Error fetching Binance data", e); }
    };

    fetchPrices();
    setInterval(fetchPrices, 5000);

    // Connect Wallet
    const walletBtn = document.getElementById('connectWallet');
    walletBtn.addEventListener('click', () => {
        walletBtn.innerText = 'Connecting...';
        setTimeout(() => {
            walletBtn.innerText = '0x71C...A29';
            walletBtn.style.borderColor = '#0ecb81';
        }, 1500);
    });
});
