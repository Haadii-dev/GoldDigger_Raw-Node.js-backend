import { getCurrentPrice } from "../utils/priceEngine.js"
import { sendResponse } from "../utils/sendResponse.js"

export function priceHandler(res) {
    try {
        const payload = JSON.stringify({
            currentPrice: getCurrentPrice(),
            status: "online",
            updatedAt: new Date().toISOString()
        })

        sendResponse(res, 200, "application/json", payload)
    } catch (err) {
        sendResponse(
            res,
            500,
            "application/json",
            JSON.stringify({ message: "Failed to get price data" })
        )
    }
}