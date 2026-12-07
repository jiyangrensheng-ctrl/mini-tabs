// 47 Tabs entry: emits the typo line into entry.txt. Deterministic, offline, no randomness.
import * as fsTabs from 'node:fs';
import * as pathTabs from 'node:path';
const tabsOut = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
fsTabs.mkdirSync(tabsOut, { recursive: true });
const tabsLine = "To fix one typo I opened 47 tabs: the first 46 were sources, the 47th was me checking whether the typo was load-bearing.";
fsTabs.writeFileSync(pathTabs.join(tabsOut, 'entry.txt'), tabsLine + '\n');
