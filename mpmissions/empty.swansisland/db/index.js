const fs = require("fs");
const path = require("path");

const defaultFilePath = path.join(__dirname, "types.xml");
const multiplierArg = process.argv[2];
const filePath = process.argv[3] ? path.resolve(process.argv[3]) : defaultFilePath;

function pad2(value) {
  return String(value).padStart(2, "0");
}

function getBackupFilePath(sourceFilePath) {
  const now = new Date();
  const timestamp = [
    now.getFullYear(),
    pad2(now.getMonth() + 1),
    pad2(now.getDate()),
  ].join("") + "-" + [pad2(now.getHours()), pad2(now.getMinutes())].join("");

  return `${sourceFilePath}.${timestamp}.bak`;
}

if (!multiplierArg) {
  console.error("用法: node index.js <倍率> [types.xml路径]");
  console.error("示例: node index.js 1.5");
  process.exit(1);
}

const multiplier = Number(multiplierArg);

if (!Number.isFinite(multiplier) || multiplier < 0) {
  console.error("倍率必须是大于等于 0 的数字，例如: 0.8、1.2、1.5");
  process.exit(1);
}

let xmlContent;

try {
  xmlContent = fs.readFileSync(filePath, "utf8");
} catch (error) {
  console.error(`读取文件失败: ${filePath}`);
  console.error(error.message);
  process.exit(1);
}

let typeCount = 0;
let changedTagCount = 0;

const updatedXml = xmlContent.replace(/<type\b[^>]*>[\s\S]*?<\/type>/g, (typeBlock) => {
  let blockChanged = false;

  const updatedBlock = typeBlock
    .replace(/(<nominal>)(-?\d+)(<\/nominal>)/, (_, openTag, value, closeTag) => {
      const original = Number(value);
      const scaled = Math.round(original * multiplier);
      if (scaled !== original) {
        changedTagCount += 1;
        blockChanged = true;
      }
      return `${openTag}${scaled}${closeTag}`;
    })
    .replace(/(<min>)(-?\d+)(<\/min>)/, (_, openTag, value, closeTag) => {
      const original = Number(value);
      const scaled = Math.round(original * multiplier);
      if (scaled !== original) {
        changedTagCount += 1;
        blockChanged = true;
      }
      return `${openTag}${scaled}${closeTag}`;
    })
    .replace(
      /(<nominal>)(-?\d+)(<\/nominal>)([\s\S]*?)(<min>)(-?\d+)(<\/min>)/,
      (_, nominalOpen, nominalValue, nominalClose, middle, minOpen, minValue, minClose) => {
        const nominal = Number(nominalValue);
        const min = Number(minValue);
        const normalizedMin = min > nominal ? nominal : min;

        return `${nominalOpen}${nominal}${nominalClose}${middle}${minOpen}${normalizedMin}${minClose}`;
      }
    );

  if (blockChanged) {
    typeCount += 1;
  }

  return updatedBlock;
});

if (updatedXml === xmlContent) {
  console.log(`未检测到需要修改的内容，文件保持不变: ${filePath}`);
  process.exit(0);
}

try {
  const backupFilePath = getBackupFilePath(filePath);
  fs.writeFileSync(backupFilePath, xmlContent, "utf8");
  fs.writeFileSync(filePath, updatedXml, "utf8");
  console.log(`已创建备份: ${backupFilePath}`);
} catch (error) {
  console.error(`写入文件失败: ${filePath}`);
  console.error(error.message);
  process.exit(1);
}

console.log(`倍率: ${multiplier}`);
console.log(`已更新文件: ${filePath}`);
console.log(`受影响物品条目: ${typeCount}`);
console.log(`修改标签数量: ${changedTagCount}`);
