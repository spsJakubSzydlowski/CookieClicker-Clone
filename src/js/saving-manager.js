const default_game_state = {
	bits: 0,
	bps: 0,
	buildings_amount: {
		txt: 0,
		bin: 0,
		jpg: 0,
		png: 0,
		mp3: 0,
		pdf: 0,
		mp4: 0,
		iso: 0,
		zip: 0,
		sql: 0,
	},
}

var saveInterval = window.setInterval(saveGame, 30000)

var game_state = loadGame()

function saveGame() {
	var encoded_data = btoa(JSON.stringify(game_state))

	localStorage.setItem('game_data', encoded_data)
}

function loadGame() {
	var encoded_data = localStorage.getItem('game_data')

    if (!encoded_data) {
        return default_game_state
    }

    try {
        return JSON.parse(atob(encoded_data))
    } catch (error) {
        return default_game_state
    }
}