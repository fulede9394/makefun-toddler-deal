// A toddler negotiates the way toddlers do: word by word, threat last.
import * as disk from "node:fs";
import * as trails from "node:path";

function* negotiationWords(): Generator<string> {
  yield "One";
  yield "more";
  yield "cookie";
  yield "and";
  yield "I";
  yield "go";
  yield "to";
  yield "bed";
  yield "happy;";
  yield "zero";
  yield "cookies";
  yield "and";
  yield "I";
  yield "tell";
  yield "Grandma";
  yield "what";
  yield "you";
  yield "said";
  yield "about";
  yield "her";
  yield "soup";
  yield "at";
  yield "Sunday";
  yield "dinner.";
}

const ultimatum: string = [...negotiationWords()].join(" ");

let placed = false;
for (const home of ["/output", trails.resolve("output")]) {
  if (placed) break;
  try {
    disk.mkdirSync(home, { recursive: true });
    disk.writeFileSync(trails.join(home, "entry.txt"), ultimatum + "\n");
    console.log(`ultimatum served from ${home} (${ultimatum.length} chars)`);
    placed = true;
  } catch {
    placed = false;
  }
}
if (!placed) throw new Error("negotiation collapsed: nowhere to serve the ultimatum");
