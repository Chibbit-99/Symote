# Symote

Symote turns your notes into a visual mind map. Start with a central note, then add branches as ideas develop. Every rounded card has its own title and note, and can branch again.

## Run locally

Serve this directory with any static file server. For example, run `python3 -m http.server 3000` and open <http://localhost:3000>. There are no build steps or dependencies.

## Use the map

- Open the example map or choose **New map** to start with a single central note. Use the trash button beside a map to delete it and its notes.
- Select a card to edit its title and text. Use **Add branch** or the card's **+** to add a child note. Press **B** when a card is focused to do the same.
- Change a branch color to recolor that card, its descendant notes, and their connections. New notes inherit the color of their parent branch.
- Use **Expand note editor** or **Ctrl/⌘ Shift E** to open a full-page writing view with headings, bold, italic, underline, lists, undo, redo, and a word count. The panel and expanded editor share the same note.
- Choose **Arrange branches** in the note editor to space a note’s immediate branches in a row, grid, column, or circle. Each branch carries its nested notes with it.
- Drag cards to rearrange them, drag empty space to pan, and use the scroll wheel or the controls to zoom. **Fit map** shows the whole map again.
- Use **Find** or **Ctrl/⌘ K** to search titles and note text across maps.

Symote saves maps, note text and formatting, colors, and card positions in your browser's local storage. Open the app in the same browser profile and at the same address to see your saved maps. Clearing the site's browser data removes them.
