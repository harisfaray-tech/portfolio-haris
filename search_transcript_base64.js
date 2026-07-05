const fs = require('fs');
const transcriptPath = "C:/Users/PC/.gemini/antigravity/brain/ad13c4d7-99ae-41e7-962a-d7bf7c6d447d/.system_generated/logs/transcript_full.jsonl";

if (!fs.existsSync(transcriptPath)) {
    console.error("No transcript file!");
    process.exit(1);
}

const content = fs.readFileSync(transcriptPath, 'utf8');
console.log("Total transcript length:", content.length);

let idx = 0;
while (true) {
    idx = content.indexOf('data:image', idx);
    if (idx === -1) break;
    console.log(`Found data:image at index ${idx}, snippet: ${content.slice(idx, idx + 100)}`);
    idx += 10;
}
