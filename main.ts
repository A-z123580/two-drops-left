import { mkdirSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { join, parse } from "node:path";

// 构思：先真诚道谢（"Thank you"），再用具体细节反刺——共享咖啡壶里
// 恰好只剩两滴：多到能证明咖啡存在过，少到下一个人还得先冲壶、再重新煮。
// 全程家庭友好：不骂人、不威胁，只靠反讽和具体场景扎人；
// 整句控制在 180 字符以内。
const NOTE =
  "Thank you for leaving exactly two drops in the shared coffee pot — just enough to prove coffee existed, and just little enough that I get to rinse it and brew a fresh pot.";

const INPUT_DIR = "/input";
const OUTPUT_DIR = "/output";

// Gate fix: program/v1 gate 读 /output/entry.txt，所以无论 /input
// 有没有文件都无条件写它；stdout 恰好一行和 /input 镜像都保留，
// 所有 fs 失败都吞掉，不崩溃、不加输出。
function main(): void {
  try {
    mkdirSync(OUTPUT_DIR, { recursive: true });

    let names: string[] = [];
    try {
      names = readdirSync(INPUT_DIR);
    } catch {
      names = [];
    }

    // 先镜像，最后写 entry.txt，避免被镜像文件覆盖。
    for (const name of names) {
      try {
        // 只处理普通文件，跳过子目录等其它条目。
        if (!statSync(join(INPUT_DIR, name)).isFile()) continue;
        const outName = `${parse(name).name}.out`;
        writeFileSync(join(OUTPUT_DIR, outName), `${NOTE}\n`, "utf8");
      } catch {
        // 单个文件处理失败不影响其它文件，也不污染 stdout。
      }
    }
  } catch {
    // 镜像失败不影响下面的 entry.txt 和 stdout。
  }

  // 无条件写 gate 文件：独立 try，镜像那步出任何问题都不挡它。
  // 全文 171 字符（上限 180），文案未改。
  try {
    mkdirSync(OUTPUT_DIR, { recursive: true });
    writeFileSync(join(OUTPUT_DIR, "entry.txt"), `${NOTE}\n`, "utf8");
  } catch {
    // /output 不可写时 stdout 仍带全文。
  }

  // stdout 恰好一行，放在最后。
  process.stdout.write(`${NOTE}\n`);
}

main();
