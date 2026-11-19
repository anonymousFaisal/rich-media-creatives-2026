/**
 * Bata Children Shoe Size Calculator
 * Sourced directly from official Bata Children Sizing Matrix
 */

const BATA_CHILDREN_CHART = [
  { bataSize: "CH 2", age: "0.2 to 2 years", inches: 4.21, cm: 10.7, europe: "18", uk: "2" },
  { bataSize: "CH 3", age: "0.2 to 2 years", inches: 4.53, cm: 11.5, europe: "19", uk: "3" },
  { bataSize: "CH 4", age: "0.2 to 2 years", inches: 4.84, cm: 12.3, europe: "20.5", uk: "4" },
  { bataSize: "CH 5", age: "0.2 to 2 years", inches: 5.19, cm: 13.2, europe: "21.5", uk: "5" },
  { bataSize: "CH 6", age: "2 to 5 years", inches: 5.51, cm: 14.0, europe: "23", uk: "6" },
  { bataSize: "CH 7", age: "2 to 5 years", inches: 5.86, cm: 14.9, europe: "24", uk: "7" },
  { bataSize: "CH 8", age: "2 to 5 years", inches: 6.18, cm: 15.7, europe: "25.5", uk: "8" },
  { bataSize: "CH 9", age: "2 to 5 years", inches: 6.53, cm: 16.6, europe: "27", uk: "9" },
  { bataSize: "CH 10", age: "6 to 8 years", inches: 6.85, cm: 17.4, europe: "28", uk: "10" },
  { bataSize: "CH 11", age: "6 to 8 years", inches: 7.20, cm: 18.3, europe: "29", uk: "11" },
  { bataSize: "CH 12", age: "6 to 8 years", inches: 7.52, cm: 19.1, europe: "30.5", uk: "12" },
  { bataSize: "CH 13", age: "9 to 11 years", inches: 7.87, cm: 20.0, europe: "31.5", uk: "13" },
  { bataSize: "Size 1", age: "9 to 11 years", inches: 8.19, cm: 20.8, europe: "33", uk: "1" },
  { bataSize: "Size 2", age: "9 to 11 years", inches: 8.54, cm: 21.7, europe: "34", uk: "2" },
  { bataSize: "Size 3", age: "12 to 14 years", inches: 8.86, cm: 22.5, europe: "35.5", uk: "3" },
  { bataSize: "Size 4", age: "12 to 14 years", inches: 9.21, cm: 23.4, europe: "37", uk: "4" },
  { bataSize: "Size 5", age: "12 to 14 years", inches: 9.53, cm: 24.2, europe: "38", uk: "5" },
];

/**
 * Calculates exact shoe size based on foot length.
 * @param {number} footLength Input value
 * @param {'cm'|'inch'} unit Measurement unit ('cm' or 'inch')
 */
function calculateBataSize(footLength, unit = "cm") {
  const num = parseFloat(footLength);
  if (!Number.isFinite(num) || num <= 0) {
    return null;
  }

  // Normalize foot length to CM for matching
  const footCm = unit === "inch" ? num * 2.54 : num;
  const footInches = unit === "cm" ? num / 2.54 : num;

  // Find the smallest size where the insole comfortably fits the foot length
  // In pediatric footwear, 0.4cm - 1.0cm buffer ensures proper toe room and natural growth
  let selected = BATA_CHILDREN_CHART[0];
  for (let i = 0; i < BATA_CHILDREN_CHART.length; i++) {
    const entry = BATA_CHILDREN_CHART[i];
    if (entry.cm >= footCm) {
      selected = entry;
      break;
    }
    // If foot is longer than chart entry, default to largest
    if (i === BATA_CHILDREN_CHART.length - 1) {
      selected = entry;
    }
  }

  const insoleCm = selected.cm;
  const insoleInches = selected.inches;
  const wiggleRoomCm = Math.max(0, Math.round((insoleCm - footCm) * 10) / 10);
  const wiggleRoomInches = Math.max(0, Math.round((insoleInches - footInches) * 100) / 100);

  let fitStatus = "Ideal Fit";
  let fitNote = `Includes ~${wiggleRoomCm} cm comfort and growth allowance for developing feet.`;
  if (wiggleRoomCm < 0.3 && selected !== BATA_CHILDREN_CHART[BATA_CHILDREN_CHART.length - 1]) {
    fitStatus = "Snug Fit";
    fitNote = "Snug fit. Consider sizing up if child is in a rapid growth phase.";
  } else if (wiggleRoomCm > 1.2) {
    fitStatus = "Generous Room";
    fitNote = "Ample room for thicker socks and extended wear.";
  }

  return {
    bataSize: selected.bataSize,
    europe: selected.europe,
    uk: selected.uk,
    age: selected.age,
    insoleCm: selected.cm,
    insoleInches: selected.inches,
    footCm: Math.round(footCm * 10) / 10,
    footInches: Math.round(footInches * 100) / 100,
    wiggleRoomCm,
    wiggleRoomInches,
    fitStatus,
    fitNote,
  };
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = { BATA_CHILDREN_CHART, calculateBataSize };
}
