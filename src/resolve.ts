const url = process.argv[2];
if (!url) process.exit(1);
const res = await fetch(url);
if (!res.ok) process.exit(2);
const cfg = (await res.json()) as { compilerOptions?: { paths?: Record<string, string[]> } };
const paths = cfg.compilerOptions?.paths ?? {};
for (const [alias, targets] of Object.entries(paths)) {
  process.stdout.write(`${alias}=${targets[0] ?? ""}\n`);
}