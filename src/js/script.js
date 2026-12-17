const clickButton = document.querySelector('.bit-button')
const bits_text = document.querySelector('.bits-text')
const bps_text = document.querySelector('.bps-text')

const upgrades_section = document.querySelector('.upgrades-section')

const tickValue = 50
var getBitsInterval = window.setInterval(getBitsPerSecond, tickValue)

var buildings = [
	{
		id: 'txt',
		base_price: 15,
		base_bps: 0.1,
	},
	{
		id: 'bin',
		base_price: 100,
		base_bps: 1,
	},
	{
		id: 'jpg',
		base_price: 1250,
		base_bps: 8,
	},
	{
		id: 'png',
		base_price: 14000,
		base_bps: 46,
	},
	{
		id: 'mp3',
		base_price: 70000,
		base_bps: 272,
	},
	{
		id: 'pdf',
		base_price: 420000,
		base_bps: 1600,
	},
	{
		id: 'mp4',
		base_price: 3200000,
		base_bps: 9800,
	},
	{
		id: 'iso',
		base_price: 24000000,
		base_bps: 59000,
	},
	{
		id: 'zip',
		base_price: 180000000,
		base_bps: 360000,
	},
	{
		id: 'sql',
		base_price: 1100000000,
		base_bps: 2100000,
	},
]

clickButton.addEventListener('click', (e) => {
	changeBitCount(1)
})

function changeBitCount(amount) {
	game_state.bits += amount

	updateBitsTexts()
	updateShop()
}

function updateBitsTexts() {
	bits_text.textContent = formatNumber(game_state.bits) + ' bits'
	bps_text.textContent = formatNumber(game_state.bps) + ' bits per second'
}

function getBitsPerSecond() {
	var amount = 0
	buildings.forEach((building) => {
		amount += building.base_bps * game_state.buildings_amount[building.id]
	})

	game_state.bps = amount

	changeBitCount(amount / (1000 / tickValue))
}

function calculateBuildingPrice(building) {
	const count = game_state.buildings_amount[building.id]
	return Math.floor(building.base_price * Math.pow(1.15, count))
}

function buyBuilding(building, price) {
	changeBitCount(-price)
	game_state.buildings_amount[building.id] += 1
}

function updateShop() {
	buildings.forEach((building) => {
		const button = document.getElementById(building.id)
		if (!button) return

		const price = calculateBuildingPrice(building)
		const available = game_state.bits >= price

		button.disabled = !available
		button.innerHTML = `
		<span>${formatNumber(game_state.buildings_amount[building.id])}</span>
		<span>${building.id}</span>
		<span>${formatNumber(price)}</span>
		`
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
			if (game_state.bits >= currentPrice)
				buyBuilding(building, currentPrice)
		})

		buildings_div.appendChild(button)
	})

	updateShop()
}

function formatNumber(value, locale = 'en-EN') {
	if (value > 1e3) {
		return new Intl.NumberFormat(locale, {
			minimumFractionDigits: 0,
			maximumFractionDigits: 0,
		}).format(value)
	} else {
		return new Intl.NumberFormat(locale, {
			minimumFractionDigits: 0,
			maximumFractionDigits: 1,
		}).format(value)
	}
}

initShop()
