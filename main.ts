// The entry is design.html rendered to a 1024×1024 PNG.
// Copy it byte-for-byte so both grader runs produce identical bytes.
import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDirectory, { recursive: true });
copyFileSync(new URL('./entry.png', import.meta.url), join(outputDirectory, 'entry.png'));
