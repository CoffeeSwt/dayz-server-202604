const fs = require("fs");
const path = require("path");

const multiplierArg = process.argv[2];

function pad2(value) {
  return String(value).padStart(2, "0");
}

function getTimestamp() {
  const now = new Date();
  return [
    now.getFullYear(),
    pad2(now.getMonth() + 1),
    pad2(now.getDate()),
  ].join("") + "-" + [pad2(now.getHours()), pad2(now.getMinutes())].join("");
}

if (!multiplierArg) {
  console.error("用法: node index.js <倍率>");
  console.error("示例: node index.js 1.5");
  process.exit(1);
}

const multiplier = Number(multiplierArg);

if (!Number.isFinite(multiplier) || multiplier < 0) {
  console.error("倍率必须是大于等于 0 的数字，例如: 0.8、1.2、1.5");
  process.exit(1);
}

let xmlFiles;

try {
  xmlFiles = fs
    .readdirSync(__dirname, { withFileTypes: true })
    .filter((entry) => entry.isFile() && path.extname(entry.name).toLowerCase() === ".xml")
    .map((entry) => path.join(__dirname, entry.name));
} catch (error) {
  console.error(`读取目录失败: ${__dirname}`);
  console.error(error.message);
  process.exit(1);
}

if (xmlFiles.length === 0) {
  console.log(`当前目录没有找到 XML 文件: ${__dirname}`);
  process.exit(0);
}

function scaleValue(original) {
  if (original === 0) {
    return 0;
  }

  const scaled = Math.round(original * multiplier);
  return scaled < 1 ? 1 : scaled;
}

function scaleXmlContent(xmlContent) {
  let typeCount = 0;
  let changedTagCount = 0;

  const updatedXml = xmlContent.replace(/<type\b[^>]*>[\s\S]*?<\/type>/g, (typeBlock) => {
    let blockChanged = false;

    const updatedBlock = typeBlock
      .replace(/(<nominal>)(-?\d+)(<\/nominal>)/, (_, openTag, value, closeTag) => {
        const original = Number(value);
        const scaled = scaleValue(original);
        if (scaled !== original) {
          changedTagCount += 1;
          blockChanged = true;
        }
        return `${openTag}${scaled}${closeTag}`;
      })
      .replace(/(<min>)(-?\d+)(<\/min>)/, (_, openTag, value, closeTag) => {
        const original = Number(value);
        const scaled = scaleValue(original);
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

  return { updatedXml, typeCount, changedTagCount };
}

const fileResults = [];

for (const filePath of xmlFiles) {
  let xmlContent;

  try {
    xmlContent = fs.readFileSync(filePath, "utf8");
  } catch (error) {
    console.error(`读取文件失败: ${filePath}`);
    console.error(error.message);
    process.exit(1);
  }

  const { updatedXml, typeCount, changedTagCount } = scaleXmlContent(xmlContent);
  if (updatedXml !== xmlContent) {
    fileResults.push({
      filePath,
      fileName: path.basename(filePath),
      xmlContent,
      updatedXml,
      typeCount,
      changedTagCount,
    });
  }
}

if (fileResults.length === 0) {
  console.log(`未检测到需要修改的 XML 文件，目录保持不变: ${__dirname}`);
  process.exit(0);
}

const backupDirPath = path.join(__dirname, `${getTimestamp()}.bak`);

try {
  fs.mkdirSync(backupDirPath, { recursive: true });

  for (const result of fileResults) {
    const backupFilePath = path.join(backupDirPath, result.fileName);
    fs.writeFileSync(backupFilePath, result.xmlContent, "utf8");
    fs.writeFileSync(result.filePath, result.updatedXml, "utf8");
  }
} catch (error) {
  console.error(`写入文件失败: ${backupDirPath}`);
  console.error(error.message);
  process.exit(1);
}

const totalTypeCount = fileResults.reduce((sum, result) => sum + result.typeCount, 0);
const totalChangedTagCount = fileResults.reduce((sum, result) => sum + result.changedTagCount, 0);

console.log(`倍率: ${multiplier}`);
console.log(`扫描 XML 数量: ${xmlFiles.length}`);
console.log(`已修改 XML 数量: ${fileResults.length}`);
console.log(`备份目录: ${backupDirPath}`);
console.log(`受影响物品条目: ${totalTypeCount}`);
console.log(`修改标签数量: ${totalChangedTagCount}`);
