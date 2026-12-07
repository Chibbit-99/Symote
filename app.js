"use strict";

const icons = {
  layoutRow: '<rect x="2" y="9" width="5" height="6" rx="1"/><rect x="9.5" y="9" width="5" height="6" rx="1"/><rect x="17" y="9" width="5" height="6" rx="1"/>',
  layoutGrid: '<rect x="4" y="4" width="6" height="6" rx="1"/><rect x="14" y="4" width="6" height="6" rx="1"/><rect x="4" y="14" width="6" height="6" rx="1"/><rect x="14" y="14" width="6" height="6" rx="1"/>',
  layoutColumn: '<rect x="9" y="2" width="6" height="5" rx="1"/><rect x="9" y="9.5" width="6" height="5" rx="1"/><rect x="9" y="17" width="6" height="5" rx="1"/>',
  layoutCircle: '<circle cx="12" cy="12" r="2.3"/><circle cx="12" cy="3.5" r="1.6"/><circle cx="12" cy="20.5" r="1.6"/><circle cx="3.5" cy="12" r="1.6"/><circle cx="20.5" cy="12" r="1.6"/>',
  logo: '<rect x="9" y="9" width="6" height="6" rx="1.5"/><path d="M12 9V5m0 10v4M9 12H5m10 0h4"/><circle cx="12" cy="3.5" r="1.5"/><circle cx="12" cy="20.5" r="1.5"/><circle cx="3.5" cy="12" r="1.5"/><circle cx="20.5" cy="12" r="1.5"/>',
  map: '<rect x="9" y="3" width="6" height="5" rx="1"/><rect x="3" y="16" width="6" height="5" rx="1"/><rect x="15" y="16" width="6" height="5" rx="1"/><path d="M12 8v4m-6 4v-4h12v4"/>',
  note: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h6m-6 4h6m-6 4h3"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  minus: '<path d="M5 12h14"/>',
  search: '<circle cx="10.5" cy="10.5" r="5.5"/><path d="m15 15 4 4"/>',
  check: '<circle cx="12" cy="12" r="8.5"/><path d="m8.5 12 2.3 2.4 4.7-4.9"/>',
  alert: '<circle cx="12" cy="12" r="8.5"/><path d="M12 8v4m0 4h.01"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  fit: '<path d="M9 4H5a1 1 0 0 0-1 1v4m11-5h4a1 1 0 0 1 1 1v4M4 15v4a1 1 0 0 0 1 1h4m11-5v4a1 1 0 0 1-1 1h-4"/><rect x="9" y="9" width="6" height="6" rx="1"/>',
  keyboard: '<rect x="3" y="6" width="18" height="12" rx="2"/><path d="M7 10h.01m3.3 0h.01m3.3 0h.01m3.3 0h.01M7 14h.01m3.3 0h6.6"/>',
  arrow: '<path d="M5 12h13m-5-5 5 5-5 5"/>',
  menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
  trash: '<path d="M4 6h16m-14 0 1 14h10l1-14M9 6V3h6v3m-5 4v6m4-6v6"/>',
  spark: '<path d="M12 3c0 6-3 9-9 9 6 0 9 3 9 9 0-6 3-9 9-9-6 0-9-3-9-9Z"/>',
  briefcase: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V4h8v3M3 12c5 4 13 4 18 0m-9 1v3"/>',
  book: '<path d="M12 6c-3-2-6-2-9-1v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1v14"/>',
  expand: '<path d="M14 4h6v6m0-6-7 7M10 20H4v-6m0 6 7-7"/>',
  undo: '<path d="m9 14-5-5 5-5M4 9h10a5 5 0 0 1 0 10h-2"/>',
  redo: '<path d="m15 14 5-5-5-5m5 5H10a5 5 0 0 0 0 10h2"/>',
  bullets: '<path d="M9 6h12M9 12h12M9 18h12M4 6h.01M4 12h.01M4 18h.01"/>',
  numbered: '<path d="M10 6h11m-11 6h11m-11 6h11M4 4h1v4M4 8h2m-3 3h3v2l-3 2v1h3m-3 3h3v3H3m2-1.5h1"/>',
  leaf: '<path d="M5 19c0-8 3-14 14-14 0 10-5 15-12 13m-3 2 9-9"/>'
};

function icon(name) {
  return '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + icons[name] + '</svg>';
}

const colors = {
  violet: { label: "Violet", accent: "#8761d5", tint: "#f3edff", chip: "#e8dbff", border: "#dcccfa", ink: "#5b369e" },
  blue: { label: "Blue", accent: "#5283c6", tint: "#edf4ff", chip: "#dbe9fc", border: "#ccdef8", ink: "#325f9c" },
  mint: { label: "Mint", accent: "#3c9b84", tint: "#e8f8f2", chip: "#cfeee2", border: "#bfe7d8", ink: "#246b59" },
  amber: { label: "Amber", accent: "#bd8538", tint: "#fff6e8", chip: "#f8e7c8", border: "#f0deb9", ink: "#865717" },
  rose: { label: "Rose", accent: "#c76f99", tint: "#fcedf4", chip: "#f7dce9", border: "#efcadb", ink: "#984166" }
};
const colorNames = Object.keys(colors);
const key = "symote.workspace.v1";
const mobile = matchMedia("(max-width: 900px)");
const limits = { min: .07, max: 2 };

function sampleWorkspace() {
  return {
    active: "example",
    maps: [{
      id: "example", root: "root", selected: "root",
      nodes: [
        { id: "root", parent: null, title: "My second brain", body: "A home for ideas, projects, and all the things I want to remember.", x: 0, y: 0, color: "violet", symbol: "logo" },
        { id: "ideas", parent: "root", title: "Ideas", body: "Keep a running list of things worth exploring.", x: -210, y: -110, color: "violet", symbol: "spark" },
        { id: "projects", parent: "root", title: "Projects", body: "Break big ideas into small next steps.", x: 210, y: -110, color: "blue", symbol: "briefcase" },
        { id: "personal", parent: "root", title: "Personal", body: "Make room for what matters outside of work.", x: -210, y: 110, color: "rose", symbol: "leaf" },
        { id: "learning", parent: "root", title: "Learning", body: "Collect notes from books, courses, and experiments.", x: 210, y: 110, color: "mint", symbol: "book" },
        { id: "thoughts", parent: "ideas", title: "Quick thoughts", body: "Capture ideas as they come.", x: -291, y: -220, color: "violet", symbol: "note" },
        { id: "week", parent: "projects", title: "This week", body: "What can I move forward this week?", x: 291, y: -220, color: "blue", symbol: "note" },
        { id: "habits", parent: "personal", title: "Habits", body: "Start with small routines I can keep.", x: -291, y: 220, color: "rose", symbol: "note" },
        { id: "reading", parent: "learning", title: "Reading list", body: "Save one takeaway from each book.", x: 291, y: 220, color: "mint", symbol: "note" }
      ]
    }]
  };
}

const $ = id => document.getElementById(id);
const viewport = $("viewport");
const layer = $("node-layer");
const connections = $("connections");
const inspector = $("inspector");
const titleField = $("note-title");
const bodyField = $("note-body");
const documentDialog = $("document-dialog");
const documentTitle = $("document-title");
const documentBody = $("document-body");
const paragraphStyle = $("paragraph-style");
const formatButtons = document.querySelectorAll("[data-command]");
const allowedNoteTags = new Set(["B", "STRONG", "I", "EM", "U", "P", "DIV", "BR", "H2", "H3", "UL", "OL", "LI"]);
let documentRange;
const searchDialog = $("search-dialog");
const searchInput = $("search-input");
const deleteDialog = $("delete-dialog");
const layoutDialog = $("layout-dialog");
const arrangeButton = $("arrange-branches");
const overviewButton = $("overview");
const overview = overviewButton.querySelector("canvas");
const camera = { x: 0, y: 0, zoom: 1 };
const cards = new Map();
let storageBlocked = false;
let workspace = load();
let map;
let nodes;
let children;
let selected;
let editorOpen = !mobile.matches;
let drag;
let movedClick = false;
let overviewTransform;
let pendingDelete;
let lastSize;
let saveState;

document.querySelectorAll("[data-icon]").forEach(element => {
  element.innerHTML = icon(element.dataset.icon);
});
if (/Mac|iPhone|iPad/.test(navigator.platform)) {
  $("search-key").textContent = $("help-search-key").textContent = "⌘ K";
  $("help-expand-key").textContent = "⌘ Shift E";
}

function load() {
  try {
    const saved = localStorage.getItem(key);
    if (saved) {
      const data = JSON.parse(saved);
      if (Array.isArray(data.maps) && data.maps.every(item =>
        item.nodes?.some(node => node.id === item.root))) return data;
    }
  } catch {
    storageBlocked = true;
  }
  return sampleWorkspace();
}

function showSaveState(success) {
  if (saveState === success) return;
  saveState = success;
  const status = $("save-status");
  status.classList.toggle("error", !success);
  status.innerHTML = icon(success ? "check" : "alert");
  const text = document.createElement("span");
  text.textContent = success ? "Saved locally" : "Local save unavailable";
  $("document-status").textContent = text.textContent;
  status.append(text);
}

function save() {
  try {
    if (storageBlocked) throw new Error("Existing workspace could not be read");
    localStorage.setItem(key, JSON.stringify(workspace));
    showSaveState(true);
  } catch {
    showSaveState(false);
  }
}

function getTitle(node) {
  return node.title.trim() || "Untitled note";
}

function applyColor(element, name) {
  const color = colors[name] || colors.violet;
  element.style.setProperty("--accent", color.accent);
  element.style.setProperty("--tint", color.tint);
  element.style.setProperty("--chip", color.chip);
  element.style.setProperty("--border", color.border);
  element.style.setProperty("--topic-ink", color.ink);
}

function indexNodes() {
  nodes = new Map(map.nodes.map(node => [node.id, node]));
  children = new Map(map.nodes.map(node => [node.id, []]));
  for (const node of map.nodes) children.get(node.parent)?.push(node);
}

function openMap(id, edit = !mobile.matches) {
  map = workspace.maps.find(item => item.id === id) || workspace.maps[0];
  workspace.active = map?.id ?? null;
  viewport.hidden = !map;
  $("empty-workspace").hidden = Boolean(map);
  $("add-top").hidden = !map;
  if (!map) {
    selected = null;
    layer.replaceChildren();
    cards.clear();
    toggleEditor(false);
    renderMaps();
    $("note-count").textContent = "No maps";
    closeSidebar();
    save();
    return;
  }
  indexNodes();
  selected = nodes.get(map.selected) || nodes.get(map.root);
  toggleEditor(edit);
  renderMaps();
  renderMap();
  refreshEditor();
  fitMap();
  closeSidebar();
  save();
}

function renderMaps() {
  $("map-title").textContent = map ? getTitle(nodes.get(map.root)) : "Your maps";
  const list = $("map-list");
  list.replaceChildren();
  for (const item of workspace.maps) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "map-link";
    button.innerHTML = icon("map");
    button.setAttribute("aria-current", String(item === map));
    const label = document.createElement("span");
    label.textContent = getTitle(item.nodes.find(node => node.id === item.root));
    button.title = label.textContent;
    button.append(label);
    button.addEventListener("click", () => openMap(item.id));
    const remove = document.createElement("button");
    remove.className = "icon-button map-delete";
    remove.title = "Delete " + label.textContent;
    remove.setAttribute("aria-label", remove.title);
    remove.innerHTML = icon("trash");
    remove.addEventListener("click", () => deleteRequest(item, item.nodes.find(node => node.id === item.root)));
    const row = document.createElement("div");
    row.className = "map-row";
    row.append(button, remove);
    list.append(row);
  }
}

function dimensions(node) {
  if (node.id === map.root) return { width: 182, height: 90 };
  return node.parent === map.root || children.get(node.id).length
    ? { width: 164, height: 70 }
    : { width: 137, height: 49 };
}

function updateCard(node) {
  const view = cards.get(node.id);
  const root = node.id === map.root;
  const count = children.get(node.id).length;
  view.card.classList.toggle("is-root", root);
  view.card.classList.toggle("is-leaf", dimensions(node).width === 137);
  view.card.classList.toggle("is-selected", node === selected);
  applyColor(view.card, node.color);
  view.name.textContent = getTitle(node);
  view.label.textContent = root ? "Central note" : count + (count === 1 ? " branch" : " branches");
  view.label.hidden = view.card.classList.contains("is-leaf");
  view.open.setAttribute("aria-pressed", String(node === selected));
  view.open.title = getTitle(node);
  view.add.setAttribute("aria-label", "Add branch to " + getTitle(node));
  view.card.style.transform = "translate(" + node.x + "px, " + node.y + "px) translate(-50%, -50%)";
}

function renderMap() {
  layer.replaceChildren();
  cards.clear();
  for (const node of map.nodes) {
    const card = document.createElement("div");
    card.className = "card";
    card.dataset.node = node.id;
    card.innerHTML = '<button type="button" class="card-main"><span class="node-symbol">' +
      icon(Object.hasOwn(icons, node.symbol) ? node.symbol : "note") +
      '</span><span class="node-text"><span class="node-title"></span><span class="node-subtitle"></span></span></button>' +
      '<button type="button" class="branch-handle" title="Add branch">' + icon("plus") + '</button>';
    const open = card.querySelector(".card-main");
    const add = card.querySelector(".branch-handle");
    cards.set(node.id, { card, open, add, name: card.querySelector(".node-title"), label: card.querySelector(".node-subtitle") });
    open.addEventListener("click", () => {
      if (!movedClick) selectNote(node);
    });
    open.addEventListener("keydown", event => {
      if (event.key.toLowerCase() === "b" && !event.ctrlKey && !event.metaKey && !event.altKey) {
        event.preventDefault();
        addBranch(node);
      }
    });
    add.addEventListener("click", () => addBranch(node));
    updateCard(node);
    layer.append(card);
  }
  $("note-count").textContent = map.nodes.length + (map.nodes.length === 1 ? " note" : " notes");
  draw();
}

function toggleEditor(open) {
  editorOpen = open;
  inspector.hidden = !open;
  $("edit-toggle").classList.toggle("show", !open && Boolean(map));
}

function selectNote(node, center = false) {
  const previous = selected;
  selected = node;
  map.selected = node.id;
  toggleEditor(true);
  if (previous) updateCard(previous);
  updateCard(node);
  refreshEditor();
  if (previous !== node) $("panel-body").scrollTop = 0;
  if (center || mobile.matches) centerNote(node);
  draw();
  save();
}

function refreshEditor() {
  const root = selected.id === map.root;
  const parent = nodes.get(selected.parent);
  titleField.value = selected.title;
  renderNoteBody(bodyField);
  $("note-context").textContent = root ? "Central note" : "Branch of " + getTitle(parent);
  const symbol = $("editor-symbol");
  applyColor(symbol, selected.color);
  symbol.innerHTML = icon(Object.hasOwn(icons, selected.symbol) ? selected.symbol : "note");
  $("color-controls").hidden = root;
  for (const button of $("palette").children) {
    button.setAttribute("aria-pressed", String(selected.color === button.dataset.color));
  }
  $("delete-note").title = root ? "Delete map" : "Delete branch";
  $("delete-note").setAttribute("aria-label", $("delete-note").title);
  const list = $("branch-list");
  list.replaceChildren();
  const branches = children.get(selected.id);
  $("no-branches").hidden = branches.length > 0;
  arrangeButton.disabled = branches.length === 0;
  for (const child of branches) {
    const item = document.createElement("li");
    const button = document.createElement("button");
    const name = document.createElement("span");
    name.textContent = getTitle(child);
    button.innerHTML = "<i></i>";
    applyColor(button, child.color);
    button.append(name);
    button.insertAdjacentHTML("beforeend", icon("arrow"));
    button.addEventListener("click", () => selectNote(child, true));
    item.append(button);
    list.append(item);
  }
}

function newId() {
  return typeof crypto.randomUUID === "function"
    ? crypto.randomUUID()
    : Array.from(crypto.getRandomValues(new Uint32Array(4)), value => value.toString(36)).join("-");
}

function newMap() {
  const id = newId();
  const root = newId();
  workspace.maps.push({
    id, root, selected: root,
    nodes: [{ id: root, parent: null, title: "Untitled map", body: "", x: 0, y: 0, color: "violet", symbol: "logo" }]
  });
  openMap(id, true);
  titleField.focus();
  titleField.select();
}

function findBranchPosition(parent) {
  const siblings = children.get(parent.id);
  const ancestor = nodes.get(parent.parent);
  const initial = ancestor
    ? Math.atan2(parent.y - ancestor.y, parent.x - ancestor.x)
    : -Math.PI / 4;
  const angleOffset = Math.PI / 6;
  const distanceStep = 75;
  const occupied = map.nodes.map(node => ({ node, ...dimensions(node) }));
  for (let distance = parent.id === map.root ? 230 : 170; ; distance += distanceStep) {
    for (let i = 0; i < 12; i += 1) {
      const direction = i % 2 ? 1 : -1;
      const angle = initial + Math.ceil(i / 2) * direction * angleOffset;
      const x = Math.round(parent.x + Math.cos(angle) * distance);
      const y = Math.round(parent.y + Math.sin(angle) * distance);
      const overlaps = occupied.some(item =>
        Math.abs(item.node.x - x) < (item.width + 164) / 2 + 21 &&
        Math.abs(item.node.y - y) < (item.height + 70) / 2 + 20);
      if (!overlaps) {
        return { x, y, color: parent.id === map.root ? colorNames[siblings.length % colorNames.length] : parent.color };
      }
    }
  }
}

function addBranch(parent = selected) {
  const position = findBranchPosition(parent);
  const node = { id: newId(), parent: parent.id, title: "", body: "", symbol: "note", ...position };
  map.nodes.push(node);
  indexNodes();
  renderMap();
  selectNote(node, !isVisible(node));
  titleField.focus();
}

function deleteRequest(targetMap = map, node = selected) {
  pendingDelete = { targetMap, node };
  const root = node.id === targetMap.root;
  $("delete-heading").textContent = root ? "Delete map?" : "Delete branch?";
  $("delete-description").textContent = root
    ? "This will remove “" + getTitle(node) + "” and all of its notes from this browser."
    : "This will remove “" + getTitle(node) + "” and any notes that branch from it.";
  deleteDialog.returnValue = "cancel";
  deleteDialog.showModal();
}

function branchSubtree(node) {
  const branch = [node];
  for (let index = 0; index < branch.length; index += 1) {
    for (const child of children.get(branch[index].id)) branch.push(child);
  }
  return branch;
}

function arrangeBranches(layout) {
  const parent = selected;
  const branches = children.get(parent.id);
  const groups = branches.map(branch => {
    const notes = branchSubtree(branch);
    const bounds = getBounds(notes);
    return {
      branch, notes,
      left: bounds.left - branch.x, right: bounds.right - branch.x,
      top: bounds.top - branch.y, bottom: bounds.bottom - branch.y
    };
  });
  const moving = new Set(groups.flatMap(group => group.notes));
  const fixedBounds = map.nodes.filter(node => !moving.has(node)).map(node => getBounds([node]));
  const left = Math.min(...groups.map(group => group.left));
  const right = Math.max(...groups.map(group => group.right));
  const top = Math.min(...groups.map(group => group.top));
  const bottom = Math.max(...groups.map(group => group.bottom));
  const gap = 42;
  const stepX = right - left + gap;
  const stepY = bottom - top + gap;
  const columns = layout === "row" ? branches.length :
    layout === "grid" ? Math.ceil(Math.sqrt(branches.length)) : 1;
  const rows = Math.ceil(branches.length / columns);
  const ancestor = nodes.get(parent.parent);
  const horizontal = ancestor && parent.x < ancestor.x ? -1 : 1;
  const vertical = ancestor && parent.y < ancestor.y ? -1 : 1;
  const { width, height } = dimensions(parent);

  // Reserve space for each entire branch while keeping its child card on the layout.
  const enclosingRadius = Math.hypot(Math.max(-left, right), Math.max(-top, bottom));
  const siblingRadius = branches.length > 1
    ? (enclosingRadius + gap / 2) / Math.sin(Math.PI / branches.length)
    : 0;
  const radius = Math.max(enclosingRadius + Math.hypot(width, height) / 2 + gap, siblingRadius);
  const startAngle = ancestor ? Math.atan2(parent.y - ancestor.y, parent.x - ancestor.x) : -Math.PI / 2;

  function positionsAt(offset) {
    return branches.map((branch, index) => {
      if (layout === "circle") {
        const angle = startAngle + index * 2 * Math.PI / groups.length;
        return { x: parent.x + (radius + offset) * Math.cos(angle), y: parent.y + (radius + offset) * Math.sin(angle) };
      }
      const column = index % columns;
      const row = Math.floor(index / columns);
      if (layout === "row") {
        const clearance = height / 2 + gap + (vertical > 0 ? -top : bottom);
        return { x: parent.x + (column - (columns - 1) / 2) * stepX, y: parent.y + vertical * (clearance + offset) };
      }
      const clearance = width / 2 + gap + (horizontal > 0 ? -left : right);
      const baseX = parent.x + horizontal * (clearance + offset);
      const firstX = horizontal > 0 ? baseX : baseX - (columns - 1) * stepX;
      return { x: firstX + column * stepX, y: parent.y + (row - (rows - 1) / 2) * stepY };
    });
  }

  // Find the nearest spacing that also clears notes outside the selected branch.
  let offset = 0;
  let positions = positionsAt(offset);
  while (positions.some(({ x, y }, index) => {
    const group = groups[index];
    return fixedBounds.some(bounds =>
      x + group.left < bounds.right + gap && x + group.right > bounds.left - gap &&
      y + group.top < bounds.bottom + gap && y + group.bottom > bounds.top - gap);
  })) {
    offset += gap;
    positions = positionsAt(offset);
  }
  groups.forEach(({ branch, notes }, index) => {
    const dx = positions[index].x - branch.x;
    const dy = positions[index].y - branch.y;
    for (const node of notes) {
      node.x += dx;
      node.y += dy;
      updateCard(node);
    }
  });
  fitNotes([parent, ...moving]);
  save();
}

function deleteSelection() {
  if (!pendingDelete) return;
  const { targetMap, node } = pendingDelete;
  if (node.id === targetMap.root) {
    workspace.maps = workspace.maps.filter(item => item !== targetMap);
    if (targetMap === map) openMap(workspace.maps[0]?.id);
    else {
      renderMaps();
      save();
    }
    if ($("sidebar").classList.contains("is-open") || !mobile.matches) $("new-map").focus();
    else if (!map) $("empty-new-map").focus();
    else $("menu-toggle").focus();
    return;
  }
  const removal = new Set(branchSubtree(node));
  selected = nodes.get(node.parent);
  map.selected = selected.id;
  map.nodes = map.nodes.filter(item => !removal.has(item));
  indexNodes();
  renderMap();
  refreshEditor();
  $("panel-body").scrollTop = 0;
  if (!isVisible(selected)) {
    centerNote(selected);
    draw();
  }
  $("add-editor").focus();
  save();
}

function getBounds(notes = map.nodes) {
  const bounds = { left: Infinity, right: -Infinity, top: Infinity, bottom: -Infinity };
  for (const node of notes) {
    const { width, height } = dimensions(node);
    bounds.left = Math.min(bounds.left, node.x - width / 2);
    bounds.right = Math.max(bounds.right, node.x + width / 2);
    bounds.top = Math.min(bounds.top, node.y - height / 2);
    bounds.bottom = Math.max(bounds.bottom, node.y + height / 2);
  }
  return bounds;
}

function visibleHeight() {
  return mobile.matches && editorOpen ? viewport.clientHeight - inspector.offsetHeight : viewport.clientHeight;
}

function fitMap() {
  if (map) fitNotes(map.nodes);
}

function fitNotes(notes) {
  const bounds = getBounds(notes);
  const width = viewport.clientWidth;
  const height = visibleHeight();
  const gutter = width < 560 ? 36 : 104;
  camera.zoom = Math.max(limits.min, Math.min(1.08,
    (width - gutter) / (bounds.right - bounds.left),
    (height - 100) / (bounds.bottom - bounds.top)));
  camera.x = width / 2 - (bounds.left + bounds.right) / 2 * camera.zoom;
  camera.y = height / 2 - (bounds.top + bounds.bottom) / 2 * camera.zoom;
  draw();
}

function centerNote(node) {
  camera.x = viewport.clientWidth / 2 - node.x * camera.zoom;
  camera.y = visibleHeight() / 2 - node.y * camera.zoom;
}

function isVisible(node) {
  const { width, height } = dimensions(node);
  const x = camera.x + node.x * camera.zoom;
  const y = camera.y + node.y * camera.zoom;
  return x - width / 2 * camera.zoom > 8 && x + width / 2 * camera.zoom < viewport.clientWidth - 12 &&
    y - height / 2 * camera.zoom > 12 && y + height / 2 * camera.zoom < visibleHeight() - 14;
}

function prepareCanvas(canvas) {
  const { clientWidth: width, clientHeight: height } = canvas;
  const ratio = devicePixelRatio || 1;
  const pixelWidth = Math.round(width * ratio);
  const pixelHeight = Math.round(height * ratio);
  if (canvas.width !== pixelWidth || canvas.height !== pixelHeight) {
    canvas.width = pixelWidth;
    canvas.height = pixelHeight;
  }
  const ctx = canvas.getContext("2d");
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  ctx.clearRect(0, 0, width, height);
  return { ctx, width, height };
}

function drawConnections(ctx) {
  for (const node of map.nodes) {
    const parent = nodes.get(node.parent);
    if (!parent) continue;
    const dx = node.x - parent.x;
    const dy = node.y - parent.y;
    const p = dimensions(parent);
    const n = dimensions(node);
    ctx.beginPath();
    if (Math.abs(dx) >= Math.abs(dy)) {
      const side = Math.sign(dx);
      const from = parent.x + side * p.width / 2;
      const to = node.x - side * n.width / 2;
      const middle = (from + to) / 2;
      ctx.moveTo(from, parent.y);
      ctx.bezierCurveTo(middle, parent.y, middle, node.y, to, node.y);
    } else {
      const side = Math.sign(dy);
      const from = parent.y + side * p.height / 2;
      const to = node.y - side * n.height / 2;
      const middle = (from + to) / 2;
      ctx.moveTo(parent.x, from);
      ctx.bezierCurveTo(parent.x, middle, node.x, middle, node.x, to);
    }
    ctx.strokeStyle = (colors[node.color] || colors.violet).accent;
    ctx.stroke();
  }
}

function drawOverview() {
  const { ctx, width, height } = prepareCanvas(overview);
  const bounds = getBounds();
  const scale = Math.min((width - 19) / (bounds.right - bounds.left + 140),
    (height - 13) / (bounds.bottom - bounds.top + 100), .24);
  const x = width / 2 - (bounds.left + bounds.right) / 2 * scale;
  const y = height / 2 - (bounds.top + bounds.bottom) / 2 * scale;
  overviewTransform = { x, y, scale };
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.globalAlpha = .68;
  ctx.lineWidth = 1 / scale;
  drawConnections(ctx);
  ctx.globalAlpha = 1;
  for (const node of map.nodes) {
    const { width: w, height: h } = dimensions(node);
    ctx.fillStyle = (colors[node.color] || colors.violet).accent;
    ctx.beginPath();
    ctx.roundRect(node.x - w / 2, node.y - h / 2, w, h, 9);
    ctx.fill();
  }
  ctx.strokeStyle = "#aa93d0";
  ctx.lineWidth = 1 / scale;
  ctx.strokeRect(-camera.x / camera.zoom, -camera.y / camera.zoom,
    viewport.clientWidth / camera.zoom, visibleHeight() / camera.zoom);
}

function draw() {
  if (!map) return;
  const { ctx } = prepareCanvas(connections);
  layer.style.transform = "translate(" + camera.x + "px, " + camera.y + "px) scale(" + camera.zoom + ")";
  viewport.style.backgroundPosition = camera.x + "px " + camera.y + "px";
  ctx.translate(camera.x, camera.y);
  ctx.scale(camera.zoom, camera.zoom);
  ctx.lineWidth = 1.8;
  ctx.globalAlpha = .64;
  drawConnections(ctx);
  drawOverview();
  $("zoom-value").textContent = Math.round(camera.zoom * 100) + "%";
  $("zoom-out").disabled = camera.zoom <= limits.min;
  $("zoom-in").disabled = camera.zoom >= limits.max;
}

function zoomBy(factor, x = viewport.clientWidth / 2, y = visibleHeight() / 2) {
  const zoom = Math.min(limits.max, Math.max(limits.min, camera.zoom * factor));
  const ratio = zoom / camera.zoom;
  camera.x = x - (x - camera.x) * ratio;
  camera.y = y - (y - camera.y) * ratio;
  camera.zoom = zoom;
  draw();
}

function openSearch() {
  closeSidebar();
  searchInput.value = "";
  renderSearch();
  searchDialog.showModal();
  searchInput.focus();
}

function renderSearch() {
  const list = $("search-results");
  const query = searchInput.value.trim().toLocaleLowerCase();
  list.replaceChildren();
  for (const item of workspace.maps) {
    const mapName = getTitle(item.nodes.find(node => node.id === item.root));
    for (const node of item.nodes) {
      if (query && ![getTitle(node), node.body].some(text => text.toLocaleLowerCase().includes(query))) continue;
      const button = document.createElement("button");
      const text = document.createElement("span");
      const name = document.createElement("strong");
      const context = document.createElement("small");
      text.className = "result-text";
      name.textContent = getTitle(node);
      context.textContent = mapName;
      text.append(name, context);
      button.innerHTML = icon("note");
      button.append(text);
      button.addEventListener("click", () => {
        searchDialog.close();
        if (map !== item) openMap(item.id);
        selectNote(node, true);
        titleField.focus();
      });
      list.append(button);
    }
  }
  if (!list.children.length) list.textContent = "No matching notes.";
}

function setSidebar(open) {
  $("sidebar").classList.toggle("is-open", open);
  $("sidebar-scrim").classList.toggle("show", open);
  $("menu-toggle").setAttribute("aria-expanded", String(open));
}

function closeSidebar() {
  setSidebar(false);
}

function closeEditor() {
  const previousHeight = visibleHeight();
  toggleEditor(false);
  camera.y += (visibleHeight() - previousHeight) / 2;
  draw();
  $("edit-toggle").focus();
}

for (const [name, color] of Object.entries(colors)) {
  const button = document.createElement("button");
  button.className = "color-option";
  button.dataset.color = name;
  button.title = color.label;
  button.setAttribute("aria-label", color.label);
  applyColor(button, name);
  button.addEventListener("click", () => {
    for (const node of branchSubtree(selected)) {
      node.color = name;
      updateCard(node);
    }
    refreshEditor();
    draw();
    save();
  });
  $("palette").append(button);
}

function updateTitle(value) {
  selected.title = value;
  updateCard(selected);
  if (selected.id === map.root) renderMaps();
  save();
}

function sanitizeNote(html) {
  const template = document.createElement("template");
  template.innerHTML = html;
  function cleanChildren(parent) {
    for (const node of Array.from(parent.childNodes)) {
      if (node.nodeType === Node.TEXT_NODE) continue;
      if (node.nodeType !== Node.ELEMENT_NODE || ["SCRIPT", "STYLE", "TEMPLATE"].includes(node.tagName)) {
        node.remove();
        continue;
      }
      cleanChildren(node);
      if (!allowedNoteTags.has(node.tagName)) {
        node.replaceWith(...node.childNodes);
        continue;
      }
      for (const attribute of Array.from(node.attributes)) node.removeAttribute(attribute.name);
    }
  }
  cleanChildren(template.content);
  return template.innerHTML;
}

function renderNoteBody(surface) {
  if (selected.bodyHtml) surface.innerHTML = sanitizeNote(selected.bodyHtml);
  else surface.textContent = selected.body;
  surface.scrollTop = 0;
}

function updateWords() {
  const count = selected.body.trim().match(/\S+/g)?.length || 0;
  $("word-count").textContent = count === 1 ? "1 word" : count + " words";
}

function saveNoteBody(surface) {
  const body = surface.innerText;
  selected.body = body.trim() ? body : "";
  selected.bodyHtml = selected.body ? sanitizeNote(surface.innerHTML) : "";
  if (documentDialog.open) updateWords();
  save();
}

function openDocument() {
  if (!selected || documentDialog.open) return;
  documentTitle.value = selected.title;
  $("document-context").textContent = getTitle(nodes.get(map.root));
  renderNoteBody(documentBody);
  updateWords();
  documentRange = null;
  documentDialog.showModal();
  $("document-scroll").scrollTop = 0;
  documentBody.focus({ preventScroll: true });
  const range = document.createRange();
  range.selectNodeContents(documentBody);
  range.collapse(false);
  const selection = getSelection();
  selection.removeAllRanges();
  selection.addRange(range);
  updateFormatting();
}

function updateFormatting() {
  const selection = getSelection();
  if (!documentDialog.open || !selection.rangeCount || !documentBody.contains(selection.anchorNode) ||
      !documentBody.contains(selection.focusNode)) return;
  documentRange = selection.getRangeAt(0).cloneRange();
  for (const button of formatButtons) {
    if (button.hasAttribute("aria-pressed")) {
      button.setAttribute("aria-pressed", String(document.queryCommandState(button.dataset.command)));
    }
  }
  const block = document.queryCommandValue("formatBlock").toLowerCase();
  paragraphStyle.value = block === "h2" || block === "h3" ? block : "p";
}

function formatNote(command, value = null) {
  documentBody.focus({ preventScroll: true });
  if (documentRange && documentBody.contains(documentRange.commonAncestorContainer)) {
    const selection = getSelection();
    selection.removeAllRanges();
    selection.addRange(documentRange);
  }
  document.execCommand("styleWithCSS", false, false);
  document.execCommand(command, false, value);
  saveNoteBody(documentBody);
  updateFormatting();
}

for (const surface of [bodyField, documentBody]) {
  surface.addEventListener("input", () => saveNoteBody(surface));
  surface.addEventListener("paste", event => {
    event.preventDefault();
    document.execCommand("insertText", false, event.clipboardData.getData("text/plain"));
  });
  surface.addEventListener("drop", event => event.preventDefault());
}
for (const button of formatButtons) {
  button.addEventListener("mousedown", event => event.preventDefault());
  button.addEventListener("click", () => formatNote(button.dataset.command));
}
paragraphStyle.addEventListener("change", () => formatNote("formatBlock", paragraphStyle.value));
document.addEventListener("selectionchange", updateFormatting);
documentDialog.addEventListener("close", () => {
  documentRange = null;
  titleField.value = selected.title;
  renderNoteBody(bodyField);
});
titleField.addEventListener("input", () => updateTitle(titleField.value));
documentTitle.addEventListener("input", () => {
  updateTitle(documentTitle.value);
  $("document-context").textContent = getTitle(nodes.get(map.root));
});
$("expand-editor").addEventListener("click", openDocument);
$("close-document").addEventListener("click", () => documentDialog.close());
$("new-map").addEventListener("click", newMap);
$("empty-new-map").addEventListener("click", newMap);
$("open-search").addEventListener("click", openSearch);
$("open-help").addEventListener("click", () => {
  closeSidebar();
  $("help-dialog").showModal();
});
$("close-editor").addEventListener("click", closeEditor);
$("edit-toggle").addEventListener("click", () => {
  selectNote(selected);
  titleField.focus();
});
$("menu-toggle").addEventListener("click", () => {
  setSidebar(true);
  ($("map-list").querySelector('[aria-current="true"]') || $("new-map")).focus();
});
$("sidebar-scrim").addEventListener("click", () => {
  closeSidebar();
  $("menu-toggle").focus();
});
$("add-top").addEventListener("click", () => addBranch());
$("add-editor").addEventListener("click", () => addBranch());
$("delete-note").addEventListener("click", () => deleteRequest());
arrangeButton.addEventListener("click", () => {
  $("layout-context").textContent = "Branches of " + getTitle(selected);
  layoutDialog.showModal();
});
for (const option of layoutDialog.querySelectorAll("[data-layout]")) {
  option.addEventListener("click", () => {
    arrangeBranches(option.dataset.layout);
    layoutDialog.close();
  });
}
deleteDialog.addEventListener("close", () => {
  if (deleteDialog.returnValue === "delete") deleteSelection();
  pendingDelete = null;
});
$("zoom-out").addEventListener("click", () => zoomBy(1 / 1.18));
$("zoom-in").addEventListener("click", () => zoomBy(1.18));
$("fit-map").addEventListener("click", fitMap);
overviewButton.addEventListener("click", event => {
  if (!event.detail) {
    fitMap();
    return;
  }
  const rect = overview.getBoundingClientRect();
  const { x, y, scale } = overviewTransform;
  camera.x = viewport.clientWidth / 2 - (event.clientX - rect.left - x) / scale * camera.zoom;
  camera.y = visibleHeight() / 2 - (event.clientY - rect.top - y) / scale * camera.zoom;
  draw();
});
searchInput.addEventListener("input", renderSearch);
searchInput.addEventListener("keydown", event => {
  if (event.key === "Enter") $("search-results").querySelector("button")?.click();
  if (event.key === "ArrowDown") {
    event.preventDefault();
    $("search-results").querySelector("button")?.focus();
  }
});

viewport.addEventListener("wheel", event => {
  if (event.target.closest(".canvas-controls, .overview")) return;
  event.preventDefault();
  const rect = viewport.getBoundingClientRect();
  const multiplier = [1, 16, viewport.clientHeight][event.deltaMode] || 1;
  zoomBy(Math.exp(-Math.max(-250, Math.min(250, event.deltaY * multiplier)) * .0025),
    event.clientX - rect.left, event.clientY - rect.top);
}, { passive: false });

viewport.addEventListener("pointerdown", event => {
  if (!event.isPrimary || event.button !== 0 ||
      event.target.closest(".canvas-controls, .overview, .branch-handle")) return;
  const card = event.target.closest(".card");
  const node = card ? nodes.get(card.dataset.node) : null;
  movedClick = false;
  drag = {
    id: event.pointerId, x: event.clientX, y: event.clientY, node, moved: false,
    startX: node ? node.x : camera.x, startY: node ? node.y : camera.y
  };
});

viewport.addEventListener("pointermove", event => {
  if (drag?.id !== event.pointerId) return;
  const dx = event.clientX - drag.x;
  const dy = event.clientY - drag.y;
  if (!drag.moved && Math.hypot(dx, dy) < 5) return;
  if (!drag.moved) {
    drag.moved = true;
    viewport.setPointerCapture(event.pointerId);
    viewport.classList.add("is-dragging");
  }
  if (drag.node) {
    drag.node.x = drag.startX + dx / camera.zoom;
    drag.node.y = drag.startY + dy / camera.zoom;
    updateCard(drag.node);
  } else {
    camera.x = drag.startX + dx;
    camera.y = drag.startY + dy;
  }
  draw();
});

function endDrag(event) {
  if (drag?.id !== event.pointerId) return;
  movedClick = drag.moved;
  if (drag.moved && drag.node) save();
  drag = null;
  viewport.classList.remove("is-dragging");
  setTimeout(() => { movedClick = false; }, 0);
}
window.addEventListener("pointerup", endDrag);
window.addEventListener("pointercancel", endDrag);

document.addEventListener("keydown", event => {
  if ((event.ctrlKey || event.metaKey) && event.shiftKey && event.code === "KeyE" &&
      selected && !document.querySelector("dialog[open]")) {
    event.preventDefault();
    openDocument();
    return;
  }
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    if (!document.querySelector("dialog[open]")) openSearch();
    return;
  }
  if (document.querySelector("dialog[open]")) return;
  if (event.key === "Escape" && $("sidebar").classList.contains("is-open")) {
    closeSidebar();
    $("menu-toggle").focus();
    return;
  }
  if (event.key === "Escape" && editorOpen) {
    closeEditor();
    return;
  }
  if (!map || event.target.isContentEditable || event.target.matches("input, textarea") || event.ctrlKey || event.metaKey || event.altKey) return;
  if (event.key === "0") fitMap();
  if (event.key === "+" || event.key === "=") zoomBy(1.18);
  if (event.key === "-") zoomBy(1 / 1.18);
});

mobile.addEventListener("change", () => {
  closeSidebar();
  toggleEditor(Boolean(map) && !mobile.matches);
  fitMap();
});
new ResizeObserver(() => {
  const size = { width: viewport.clientWidth, height: viewport.clientHeight };
  if (lastSize?.width && size.width) {
    camera.x += (size.width - lastSize.width) / 2;
    camera.y += (size.height - lastSize.height) / 2;
  }
  lastSize = size;
  draw();
}).observe(viewport);

openMap(workspace.active);
