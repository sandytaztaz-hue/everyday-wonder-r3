import { writeFileSync, mkdirSync } from 'node:fs';

const line = "The kettle clicked off at 3 a.m. and for one second the whole kitchen held its breath, waiting to see if the dark would answer.";

// Emit the entry line exactly, with a trailing newline.
// A small ordinary moment, held still for one second.
mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', line + '\n');
