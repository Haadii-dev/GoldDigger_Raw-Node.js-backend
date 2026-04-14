let currentPrice = 2300

setInterval(() => {
    const change = Math.floor(Math.random() * 10) - 4
    currentPrice += change

    if (currentPrice < 0) {
        currentPrice = 0
    }
}, 5000)

export function getCurrentPrice() {
    return currentPrice
}