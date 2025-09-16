// Net Salary Calculator (Kenya)
// By Isaac Kyuma, 2025/09/16

const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function ask(question) {
  return new Promise(resolve => rl.question(question, answer => resolve(answer)));
}


// === Constants (Kenya 2025 payroll rules) ===
// PAYE tax bands (monthly, KES)
const PAYE_BANDS = [
  { limit: 24000, rate: 0.10 },
  { limit: 8333, rate: 0.25 },
  { limit: 467667, rate: 0.30 },
  { limit: 300000, rate: 0.325 },
  { limit: Infinity, rate: 0.35 },
];
const PERSONAL_RELIEF = 2400;

// NSSF
const NSSF_RATE = 0.06;
const NSSF_MIN = 480;
const NSSF_MAX = 4320;

// SHIF (replacing NHIF)
const SHIF_RATE = 0.0275;
const SHIF_MIN = 300;

// === Functions ===
function computePAYE(taxable) {
  let remaining = taxable;
  let tax = 0;
  for (let band of PAYE_BANDS) {
    const bandAmount = Math.min(remaining, band.limit);
    tax += bandAmount * band.rate;
    remaining -= bandAmount;
    if (remaining <= 0) break;
  }
  tax = Math.max(0, tax - PERSONAL_RELIEF); 
  return round2(tax);
}

function computeNSSF(gross) {
  const raw = gross * NSSF_RATE;
  return round2(Math.min(NSSF_MAX, Math.max(NSSF_MIN, raw)));
}

function computeSHIF(gross) {
  const raw = gross * SHIF_RATE;
  return round2(Math.max(SHIF_MIN, raw));
}

function round2(x) {
  return Math.round(x * 100) / 100;
}

// === Main Program ===
let basic = parseFloat(prompt("Enter basic salary (KES): "));
let benefits = parseFloat(prompt("Enter benefits (KES): "));

if (isNaN(basic) || isNaN(benefits) || basic < 0 || benefits < 0) {
  console.log(" Invalid input. Please enter non-negative numbers.");
} else {
  const gross = round2(basic + benefits);
  const nssf = computeNSSF(gross);
  const shif = computeSHIF(gross);
  const taxableIncome = gross - nssf;
  const paye = computePAYE(taxableIncome);
  const net = round2(gross - (paye + nssf + shif));

  console.log("\n=== Salary Breakdown ===");
  console.log(`Gross Salary: KES ${gross.toLocaleString()}`);
  console.log(`PAYE (after relief): KES ${paye.toLocaleString()}`);
  console.log(`NSSF: KES ${nssf.toLocaleString()}`);
  console.log(`SHIF: KES ${shif.toLocaleString()}`);
  console.log(` Net Salary: KES ${net.toLocaleString()}`);
}
