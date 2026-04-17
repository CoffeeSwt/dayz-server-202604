const fs = require("fs");
const path = require("path");

const typesXmlPath = path.join(__dirname, "types.xml");

if (!fs.existsSync(typesXmlPath)) {
  console.error(`未找到 types.xml: ${typesXmlPath}`);
  process.exit(1);
}

const xml = fs.readFileSync(typesXmlPath, "utf8");

const typeBlockRegex = /<type\s+name="([^"]+)"[\s\S]*?<\/type>/gi;
let matchedCount = 0;
let changedCount = 0;

const updatedXml = xml.replace(typeBlockRegex, (block, typeName) => {
  if (!/^ammobox/i.test(typeName)) {
    return block;
  }

  matchedCount += 1;

  const updatedBlock = block
    .replace(/<nominal>\s*[^<]*\s*<\/nominal>/i, "<nominal>0</nominal>")
    .replace(/<min>\s*[^<]*\s*<\/min>/i, "<min>0</min>");

  if (updatedBlock !== block) {
    changedCount += 1;
  }

  return updatedBlock;
});

if (matchedCount === 0) {
  console.log("没有找到以 ammobox 开头的 type。");
  process.exit(0);
}

if (updatedXml === xml) {
  console.log(`共匹配 ${matchedCount} 个 ammobox type，文件无需修改。`);
  process.exit(0);
}

fs.writeFileSync(typesXmlPath, updatedXml, "utf8");
console.log(`处理完成：匹配 ${matchedCount} 个 ammobox type，更新 ${changedCount} 个 type。`);
