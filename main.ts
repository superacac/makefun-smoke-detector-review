import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const review = "One star. The chicken was welded to the pan. I screamed; the chef removed my batteries. Apparently I was the problem.";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), review, 'utf8');
