import * as fs from "node:fs";

// Seven-Day Desk-Break Plan: one short routine a day, five minutes or less,
// no equipment. Each day targets one real desk pain point; day 7 is a full
// reset that revisits the best move from each earlier day. Neck work uses
// half-circles only, never a full neck circle.
const entry = [
  "Seven-Day Desk-Break Plan \u2014 5 min a day, no equipment.",
  "Every day: gaze far away 20s, slow breaths x4. Move gently; stop any move that hurts.",
  "D1 Neck 3 min: ear to shoulder 15s each side; slow half-circles chin-to-shoulder 3 per side; gaze far away 30s. Never a full circle.",
  "D2 Wrists 3 min: palms together 20s; backs together 20s; wrist circles 10 each way; spread fingers 10 times.",
  "D3 Upper back 4 min: seated twist 30s each side; shoulder rolls 10 each way; squeeze shoulder blades 5s x10.",
  "D4 Chest 3 min: hands clasped behind back, lift 20s x3; arms wide, open chest 20s x2; chin tucks 5s x6.",
  "D5 Hips 3 min: figure-four, hold 30s each side; ankle circles 10 each way; stand, soft knees, hip circles 30s.",
  "D6 Jaw 2 min: lips closed, teeth apart, tongue on roof 30s; fingertip jaw circles 30s; slow breaths x4.",
  "D7 Full reset 4 min: ear to shoulder 15s each side; palms together 20s; twist 20s each side; figure-four 20s a side; jaw relax 30s; gaze far away 30s; slow breaths x4.",
].join("\n");

if (entry.length > 1000) {
  console.error("entry exceeds the 1000-character limit: " + entry.length);
  process.exit(1);
}

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", entry, "utf8");
fs.chmodSync("/output/entry.txt", 0o644);

const back = fs.readFileSync("/output/entry.txt", "utf8");
if (back !== entry) {
  console.error("entry mismatch after write");
  process.exit(1);
}
const mode = fs.statSync("/output/entry.txt").mode & 0o777;
if (mode !== 0o644) {
  console.error("entry mode is not 0644: " + mode.toString(8));
  process.exit(1);
}
console.log("entry written and verified (" + entry.length + " chars)");
