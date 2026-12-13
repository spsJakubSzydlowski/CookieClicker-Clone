const clickButton = document.querySelector('.cookie-button')
const cookies_text = document.querySelector('.cookies-text')
const cps_text = document.querySelector('.cps-text')

const upgrades_section = document.querySelector('.upgrades-section')

var getCookiesInterval = window.setInterval(getCookiesPerSecond, 50)

var buildings = [
	{
		id: 'cursor',
		base_price: 15,
		base_cps: 0.1,
	},
	{
		id: 'grandma',
		base_price: 100,
		base_cps: 1,
	},
]

var game_state = {
	cookies: 0,
	cps: 0,
	buildings_amount: {
		cursor: 0,
		grandma: 0,
	},
}

clickButton.addEventListener('click', (e) => {
	changeCookieCount(1)
})

function changeCookieCount(amount) {
	game_state.cookies += amount

	updateCookiesTexts()
	updateShop()
}

function updateCookiesTexts() {
	cookies_text.textContent = game_state.cookies.toFixed(0) + ' cookies'
	cps_text.textContent = game_state.cps.toPrecision(1) + ' cookies per second'
}

function getCookiesPerSecond() {
	var amount = 0
	buildings.forEach((building) => {
		amount += building.base_cps * game_state.buildings_amount[building.id]
	})

	game_state.cps = amount

	changeCookieCount(amount / 20)
}

function calculateBuildingPrice(building) {
	const count = game_state.buildings_amount[building.id]
	return Math.floor(building.base_price * Math.pow(1.15, count))
}

function buyBuilding(building, price) {
	changeCookieCount(-price)
	game_state.buildings_amount[building.id] += 1
}

function updateShop() {
	buildings.forEach((building) => {
		const button = document.getElementById(building.id)
		if (!button) return

		const price = calculateBuildingPrice(building)
		const available = game_state.cookies - price >= 0

		button.disabled = !available
		button.innerHTML = `<p>${game_state.buildings_amount[building.id]}</p><p>${building.id}</p><p>${price}</p>`
	})
}

function initShop() {
	const buildings_div = document.querySelector('.buildings')
	if (!buildings_div) return

	buildings_div.innerHTML = ''

	buildings.forEach((building) => {
		const button = document.createElement('button')
		button.className = 'building'
		button.id = building.id
		button.innerHTML = `<p>0</p><p>${building.id}</p><p>0</p>`

		button.addEventListener('click', (e) => {
			const currentPrice = calculateBuildingPrice(building)
			console.log(currentPrice)
			if (game_state.cookies >= currentPrice) 
				buyBuilding(building, currentPrice)
		})

		buildings_div.appendChild(button)
	})

	updateShop()
}

initShop()