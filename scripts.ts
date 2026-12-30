import { cpSync } from "fs";
import currentPackage from "./package.json";
import { minifyJs } from "./src/minifyJs";

await Bun.$`bun lint src scripts.ts`;
await Bun.$`bun fmt src scripts.ts package.json`;

const packageJson: string =
  JSON.stringify(
    {
      name: currentPackage.name,
      version: currentPackage.version,
      files: currentPackage.files,
    },
    null,
    2,
  ) + `\n`;

switch (process.argv[2]) {
  case `build`: {
    await Bun.$`rm -rf dist`;
    await Bun.$`mkdir dist`;

    await Bun.write(`dist/package.json`, packageJson);
    cpSync(`index.d.ts`, `dist/index.d.ts`);

    const { outputs } = await Bun.build({
      entrypoints: [`src/minify.ts`],
      minify: true,
      target: `node`,
    });

    let jsCode: string = await outputs[0].text();
    jsCode = await minifyJs(jsCode, {
      dropConsole: false,
      inline: true,
      api: [],
    });

    await Bun.write(`dist/index.js`, jsCode);

    if (process.argv.includes(`--publish`)) {
      Bun.spawnSync({
        cmd: [`bun`, `publish`],
        cwd: `dist`,
        stdout: `inherit`,
        stderr: `inherit`,
      });
    }

    break;
  }
}
