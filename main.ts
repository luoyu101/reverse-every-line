const fs = require("fs"), dir = process.env.MAKEFUN_INPUT_DIR || "/input",
  out = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const name = fs.readdirSync(dir)[0],
  lines = fs.readFileSync(dir + "/" + name, "utf8").split("\n");
if (!lines.at(-1)) lines.pop();
fs.writeFileSync(out + "/" + name.replace(".in", ".out"),
  lines.map(line => [...line].reverse().join("") + "\n").join(""));
