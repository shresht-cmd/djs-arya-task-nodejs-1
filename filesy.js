
const fs = require('fs')
const path = require('path')

const filePath = path.join(__dirname, 'telemetry.json')


const telemetry1 = { temperature: 24, voltage: 3.7 }

if (!fs.existsSync(filePath)) {
  fs.writeFileSync(filePath, JSON.stringify([telemetry1], null, 2))
  console.log("Initial telemetry saved.")
}


let data = fs.readFileSync(filePath, 'utf8')
let telemetryArray = JSON.parse(data)
console.log("Current Telemetry:", telemetryArray)


const telemetry2 = { temperature: 26, voltage: 3.6 }
telemetryArray.push(telemetry2)
fs.writeFileSync(filePath, JSON.stringify(telemetryArray, null, 2))
console.log("New telemetry appended.")
