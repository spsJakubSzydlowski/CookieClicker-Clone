var clickButton = document.querySelector('.cookie-button')
var cookies_text = document.querySelector('.cookies-text')

var cookies = 0

clickButton.addEventListener('click', function (e) {
	changeCookieCount(1)
	cookies_text.textContent = cookies + ' cookies'
})

function changeCookieCount(amount) {
	cookies += amount
}
