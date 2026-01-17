import { getStockData } from "./fakeStockAPI.js"
let lastPrice = null



setInterval(function() {
    const stockData = getStockData()
    renderStockTicker(stockData)
}, 1500)



function renderStockTicker(stockData) {
    const stockDisplayName = document.getElementById('name')
    const stockDisplaysymbol = document.getElementById('symbol')
    const stockDisplayPrice = document.getElementById('price')
    const stockDisplayPriceIcon = document.getElementById('price-icon')
    const stockDisplayTime = document.getElementById('time')

    const { name, sym, price, time } = stockData

    stockDisplayName.innerText = name
    stockDisplayPrice.innerText = sym
    stockDisplayPriceIcon.innerText = `$${price}`
    stockDisplayTime.innerText = time

    if (lastPrice !== null) {
        if (price > lastPrice) {
            stockDisplayPrice.style.color = 'green'
        } else if (price < lastPrice) {
            stockDisplayPrice.style.color = 'red'
        }
    }
    lastPrice =price
}