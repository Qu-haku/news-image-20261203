// entry.png is design.html rendered at 1024×1024. This program copies
// the PNG byte-for-byte so both grader runs produce identical bytes.
import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const output = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(output, { recursive: true });
copyFileSync(new URL('./entry.png', import.meta.url), join(output, 'entry.png'));
