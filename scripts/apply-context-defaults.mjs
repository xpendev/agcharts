import fs from 'node:fs';
import path from 'node:path';

const dir = path.resolve('src/charts');

for (const name of fs.readdirSync(dir)) {
  if (!name.endsWith('.tsx')) continue;
  const file = path.join(dir, name);
  let c = fs.readFileSync(file, 'utf8');
  if (c.includes("from './withDefaults'")) {
    console.log('already', name);
    continue;
  }
  if (!c.includes('ag-charts-react')) continue;

  if (c.includes("from './chartStyle'")) {
    c = c.replace(
      "from './chartStyle';",
      "from './chartStyle';\nimport { withDefaults } from './withDefaults';",
    );
  } else {
    console.log('skip', name);
    continue;
  }

  c = c.replace(/useMemo<AgChartOptions>\(\(\) => \(\{/g, 'useMemo(() => withDefaults({');
  c = c.replace(/useMemo<AgChartOptions>\(\s*\(\) => \(\{/g, 'useMemo(() => withDefaults({');
  c = c.replace(/useMemo\(\s*\(\) =>\s*\(\{/g, 'useMemo(() => withDefaults({');
  c = c.replace(
    /\) as AgChartOptions,\s*\n\s*\[\],\s*\n\s*\);/g,
    ') as AgChartOptions), []);',
  );

  if (name.startsWith('WithTheme')) {
    c = c.replace(
      'return {\n    title: { text: title },',
      'return withDefaults({\n    title: { text: title },',
    );
    // close buildThemeOptions return object: legend line then };
    c = c.replace(
      /legend: \{ position: 'bottom' \},\n  \};\n\}/,
      "legend: { position: 'bottom' },\n  });\n}",
    );
  }

  fs.writeFileSync(file, c);
  console.log('updated', name);
}
