const priceDisplay = document.getElementById("price-display")
const status = document.getElementById("connection-status")

async function loadPrice() {
    try {
        const res = await fetch('/api/price')

        if (!res.ok) throw new Error('Request failed')

        const data = await res.json()
            
        priceDisplay.textContent = `${data.currentPrice}`
        status.textContent = `Live Price 🟢`

    } catch (err) {
        console.log(err)
        priceDisplay.textContent = `----.--`
        status.textContent = `Offline 🔴`
    }
}

loadPrice()
setInterval(loadPrice, 5000)