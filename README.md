# Symote

Symote turns your notes into a visual mind map. Start with a central note, then add branches as ideas develop. Every rounded card has its own title and note, and can branch again.

## Run locally

Serve this directory with any static file server. For example, run `python3 -m http.server 3000` and open <http://localhost:3000>. There are no build steps or dependencies.

## Use the map

- Open the example map or choose **New map** to start with a single central note.
- Select a card to edit its title and text. Use **Add branch** or the card's **+** to add a child note. Press **B** when a card is focused to do the same.
- Drag cards to rearrange them, drag empty space to pan, and use the scroll wheel or the controls to zoom. **Fit map** shows the whole map again.
- Use **Find** or **Ctrl/⌘ K** to search titles and note text across maps.

Symote saves maps, note text, colors, and card positions in your browser's local storage. Open the app in the same browser profile and at the same address to see your saved maps. Clearing the site's browser data removes them.
