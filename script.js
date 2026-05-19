const button = document.getElementById("btn") // IDが "btn" の要素をHTMLから取得し、button という変数に入れる
const message = document.getElementById("message") // IDが "message" の要素をHTMLから取得し、message という変数に入れる
 
button.addEventListener("click", () => { // button をクリックしたときに、() => { ... } の中の処理を実行する
  message.textContent = "クリックされました！" // message の内容を "クリックされました！" に変える
})
let count = 0
const countDisplay = document.getElementById("count")
const incrementDisplay = document.getElementById("increment")
const resetDisplay = document.getElementById("reset")
incrementDisplay.addEventListener("click", () => {
  count +=1
  countDisplay.textContent = count
}

)
resetDisplay.addEventListener("click", () => {
  count = 0
  countDisplay.textContent = count
}

)
 
// +1ボタンを押したら count を増やして countDisplay に反映する
// リセットボタンを押したら count を 0 に戻して countDisplay に反映する
// .env を読み込むために dotenv パッケージを使う
require('dotenv').config()
 
console.log(process.env.MY_NAME)    // → とんペディア
console.log(process.env.MY_SECRET)  // → super-secret-value