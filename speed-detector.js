// Speed Detector
// By Isaac Kyuma, 2025/09/16

const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function ask(question) {
  return new Promise(resolve => rl.question(question, answer => resolve(answer)));
}

let speed = parseFloat(prompt("Enter the car speed (km/h): "));

if (isNaN(speed) || speed < 0) {
  console.log(" Invalid input. Please enter a valid number.");
} else {
  const speedLimit = 70;
  if (speed <= speedLimit) {
    console.log(" Ok");
  } else {
    const demeritPoints = Math.floor((speed - speedLimit) / 5);
    if (demeritPoints > 12) {
      console.log(` Points: ${demeritPoints} → License suspended`);
    } else {
      console.log(` Points: ${demeritPoints}`);
    }
  }
}
