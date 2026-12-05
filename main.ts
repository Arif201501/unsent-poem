// Unsent — a program that writes one poem about the last message never sent.
//
// The poem is embedded below as a single constant: the program's only job
// is to carry it to /output/entry.txt, exactly as written. No input, no
// network, no randomness, no extra files. Run it twice and the file is
// byte-identical both times.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const POEM = `The draft is still open on my phone,
a small room I keep walking into.
The lamp is on. The chair is pulled out.
Your name waits in the empty field.

I wrote it all at 2 a.m., the sorry,
the part where I say I never meant to leave,
the truth I practiced in the dark
until the cursor blinked and blinked,
a held breath that never breaks.

Some nights I come back just to stand here,
listening to the quiet of unsent words,
feeling how close I came to saying
the one thing that might have stayed.

The screen has learned my thumb by now,
the same three lines, the same erased beginning.
Every version ends where it began:
with me, and the dark, and the door unopened.

I could delete it. I don't.
Let it live, this small lit room,
where the message waits, patient as dust,
for a courage that never comes home.`;

const OUT = "/output/entry.txt";
mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, POEM, "utf8");
