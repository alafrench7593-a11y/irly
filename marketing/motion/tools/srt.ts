// Writes the .srt of an episode from its sous-titres.json, paged exactly like the video.
import { readFileSync, writeFileSync } from 'node:fs';
import { toSrt, type CaptionLine } from '../src/components/Captions';

const [, , input, output] = process.argv;
const lines = JSON.parse(readFileSync(input, 'utf8')) as CaptionLine[];
writeFileSync(output, toSrt(lines));
