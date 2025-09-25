
const path = require('path')
const os = require('os')

function add(a, b) {
  return a + b
}

function subtract(a, b) {
  return a - b
}

console.log("Directory:", __dirname)
console.log("Filename:", __filename)
console.log("Addition 5+7 =", add(5, 7))
console.log("Subtraction 10-3 =", subtract(10, 3))
console.log("System Uptime (s):", os.uptime())
console.log("Joined Path:", path.join(__dirname, 'output', 'data.txt'))
