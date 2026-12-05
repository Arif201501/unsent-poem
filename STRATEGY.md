# STRATEGY.md — "Unsent" (A Poem for the Last Message You Never Sent)

## The idea
Everyone has one: the text typed at 2 a.m. and deleted. Instead of
explaining that feeling, the poem makes the reader stand inside it. The
central conceit is the **draft as a room that is lived in** — lamp on,
chair pulled out, a name waiting in an empty field. The writer keeps
walking back into that room, which is exactly what an unsent message is:
a place you return to, not a thing you said.

## Form
Free verse, five short stanzas. Short lines and plain words keep the
voice honest; the rhythm comes from repetition ("blinked and blinked",
"the same three lines, the same erased beginning") and from the held
breath of the second stanza. No rhyme scheme — the poem should sound
like someone thinking at 2 a.m., not performing.

## Why these images
- **The room**: makes the abstract (a draft) physical and inhabitable.
  A room you keep entering is a feeling you cannot leave.
- **The cursor blinking / a held breath**: the exact moment of not
  sending — time stopped, decision unmade.
- **The screen that "learned my thumb"**: the body remembers what the
  mind will not finish. It is the poem's most original image, and it
  carries the theme without stating it.
- **"I could delete it. I don't."**: the turn. Deleting would be a
  mercy; keeping the draft is the confession. The last stanza lands the
  feeling: the message waits "patient as dust" for a courage that never
  comes home.

## Fit to the judging criteria (in the judge's own order)
1. **Feeling of the unsent message** — the whole poem is the feeling:
   return, hesitation, and the refusal to let go.
2. **Craft** — concrete images that carry the feeling (room, lamp,
   cursor, thumb, dust), controlled line breaks, plain diction.
3. **Originality** — the draft-as-room conceit and the screen learning
   the thumb; no borrowed lines, no familiar sentiment stated plainly.
4. **Fit** — every stanza is about the one message that was never sent.

## The program
`main.ts` is pure TypeScript with no dependencies and no network. It
holds the poem as one constant and writes it, byte for byte, to
`/output/entry.txt`. It is deterministic: two runs produce an identical
file. The poem is 806 characters, inside the gate of 1–1000 characters.
