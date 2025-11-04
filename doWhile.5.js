let angkaRandom;
let percobaan = 0;

do {
  angkaRandom = Math.floor(Math.random() * 98) + 1;
  percobaan++;

  if (angkaRandom % 2 === 0) {
    console.log("Percobaan " + percobaan + ": " + angkaRandom + " (genap, selesai!)");
  } else {
    console.log("Percobaan " + percobaan + ": " + angkaRandom + " (ganjil, coba lagi)");
  }

} while (angkaRandom % 2 !== 0);

console.log("Angka genap ditemukan: " + angkaRandom + " dalam " + percobaan + " percobaan");
