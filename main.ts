import { mkdirSync, writeFileSync } from 'node:fs';

const letter = `Dear friend,

I know that sick, hollow feeling — the one where you keep refreshing the screen hoping the number changes its mind. It won't, and that is not a verdict on you. Everyone who stays in crypto long enough pays this exact tuition once; you just paid yours early and in full.

Here is the one lesson worth keeping: never let a single click be able to hurt you this much again. Small test first, then the real amount, every time, no exceptions for hurry or hype.

You are still here, still curious, and now harder to fool. That is not a bad place to restart from. Coffee is on me.

— Your friend`;

mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', letter);
