# Test Cases

I put together these test cases while building the app — they cover all the features and some edge cases that came to mind. Nothing too formal, just the things worth checking.

Mark each one: ✅ Pass / ❌ Fail / ⚠️ Something's off

---

## 1. Creating notes

| # | What to check | How | Should work like this | Result |
|---|---|---|---|---|
| 1.1 | Double-click creates a note | Double-click on empty board | A note shows up where you clicked (default 240×200) | |
| 1.2 | Toolbar button | Click "+ Add Note" | A note appears near the center | |
| 1.3 | Multiple notes don't stack | Click "+ Add Note" three times | Notes appear with slight offset, not exactly on top of each other | |
| 1.4 | Custom size | Set W=300, H=300 in toolbar, click "+ Add Note" | The note is actually 300×300 | |
| 1.5 | Color applies | Pick green in toolbar, create a note | It's green, not the default yellow | |
| 1.6 | Won't create on top of a note | Double-click on an existing note | Nothing happens — no accidental duplicates | |

## 2. Moving notes

| # | What to check | How | Should work like this | Result |
|---|---|---|---|---|
| 2.1 | Basic drag | Drag a note by its header | Follows the cursor smoothly, stays where you drop it | |
| 2.2 | Cursor feedback | Hover header, then drag | Shows `grab` on hover, `grabbing` while dragging | |
| 2.3 | Shadow changes | Drag a note | Stronger shadow during drag, slight transparency | |
| 2.4 | Can't drag off screen | Try pushing a note past the edge | Stops at the boundary | |
| 2.5 | Text area doesn't drag | Click and drag inside the text area | You get a text cursor, not a drag | |
| 2.6 | Fast dragging | Whip the mouse around quickly | Note keeps up, doesn't get lost | |
| 2.7 | Release outside window | Start dragging, move cursor outside browser, release | Drag ends cleanly, no stuck state | |

## 3. Resizing

| # | What to check | How | Should work like this | Result |
|---|---|---|---|---|
| 3.1 | Basic resize | Drag the bottom-right handle outward | Note grows, resize cursor shows | |
| 3.2 | Making it much bigger | Drag handle to ~400×400 | Grows smoothly, text area grows with it | |
| 3.3 | Can't make it tiny | Try shrinking below 150×100 | Stops at the minimum, won't collapse | |
| 3.4 | Doesn't jump around | Resize a note | The top-left corner stays put | |
| 3.5 | Text survives resize | Type "Hello", then resize smaller and bigger | Text still there | |

## 4. Deleting

| # | What to check | How | Should work like this | Result |
|---|---|---|---|---|
| 4.1 | Trash zone works | Drag a note down to the trash, let go | Note disappears | |
| 4.2 | Trash lights up | Hover a note over the trash (don't drop) | Trash zone turns red and gets bigger | |
| 4.3 | Trash calms down | Move the note away from trash | Goes back to normal | |
| 4.4 | Close miss doesn't delete | Drop near the trash but not on it | Note stays, just lands there | |
| 4.5 | × button works | Click the × in the header | Note gone immediately | |
| 4.6 | Deleting a note with text | Type something in a note, drag to trash | Gone completely, text and all | |

## 5. Editing text

| # | What to check | How | Should work like this | Result |
|---|---|---|---|---|
| 5.1 | Can type | Click the note body, type something | Text shows up with cursor | |
| 5.2 | Placeholder shows | Look at a fresh empty note | Says "Type here..." in gray | |
| 5.3 | Placeholder goes away | Start typing in empty note | Placeholder disappears, your text shows | |
| 5.4 | Text survives blur | Type something, click away, click back | Still there | |
| 5.5 | Multiple lines | Hit Enter while typing | Lines break properly | |

## 6. Stacking order

| # | What to check | How | Should work like this | Result |
|---|---|---|---|---|
| 6.1 | Click brings to front | Overlap two notes, click the one behind | It jumps to the front | |
| 6.2 | Works repeatedly | Click between 3 stacked notes | Whichever you click last is always on top | |
| 6.3 | Drag brings to front | Start dragging the note that's behind | It comes to front immediately | |

## 7. Colors

| # | What to check | How | Should work like this | Result |
|---|---|---|---|---|
| 7.1 | Toolbar color applies | Pick purple, create a note | It's purple | |
| 7.2 | Doesn't change old notes | Change the toolbar color | Existing notes stay the same | |
| 7.3 | Survives interactions | Make a green note, drag it, resize it | Still green | |

## 8. Saving to localStorage

| # | What to check | How | Should work like this | Result |
|---|---|---|---|---|
| 8.1 | Survives refresh | Make a few notes, hit F5 | Everything comes back — position, size, text, color | |
| 8.2 | Deletes stick | Delete a note, refresh | It stays deleted | |
| 8.3 | Order is remembered | Stack notes, click one to front, refresh | Same order after reload | |
| 8.4 | Can start fresh | Delete `sticky-notes-state` from DevTools, refresh | Empty board | |

## 9. Edge cases

Some things that might break if we're not careful:

| # | What to check | How | Should work like this | Result |
|---|---|---|---|---|
| 9.1 | Lots of notes | Create 20+ notes quickly | No lag, dragging still smooth | |
| 9.2 | Quick combo | Resize, then immediately drag | Both work, nothing gets stuck | |
| 9.3 | Right-click | Right-click on a note header | Shows browser menu, doesn't start dragging | |
| 9.4 | Invalid size | Type 9999 for width, try to add | Shows an error, doesn't create | |
| 9.5 | Min resolution | Resize browser to 1024×768 | Everything fits and works | |

---

## Summary

| Category | Tests | ✅ | ❌ |
|---|---|---|---|
| Creating | 6 | | |
| Moving | 7 | | |
| Resizing | 5 | | |
| Deleting | 6 | | |
| Text | 5 | | |
| Stacking | 3 | | |
| Colors | 3 | | |
| Saving | 4 | | |
| Edge cases | 5 | | |
| **Total** | **44** | | |
