# Spec Delta

## Purpose

`VFileCard` shows one file or media item as a tile with a preview, actions, selection and a full-size view; `VFileTypeIcon` gives a file a recognisable icon from its extension.

## ADDED Requirements

### Requirement: Preview by kind
`kind` (`image`, `video`, `file`) SHALL decide the tile: an image or video poster from `thumbnailUrl`/`previewUrl`, or a type icon for files and for media whose preview fails. A failed preview SHALL be tracked per URL.

#### Scenario: Broken thumbnail
- **WHEN** an image's thumbnail fails to load
- **THEN** the type icon is shown instead

### Requirement: Expand to full size
When `expandable` (default true) and the item is an image or video with a preview, the thumbnail SHALL be one button that opens the lightbox ("View <name> full size"); otherwise it SHALL emit `open`.

#### Scenario: File kind
- **WHEN** a `file` card's thumbnail is clicked
- **THEN** `open` is emitted and no lightbox opens

### Requirement: Actions
`actions` (`{ id, label, icon, variant?, onSelect, overlay?, menu?, lightbox?, closesLightbox? }`) SHALL appear on the thumbnail overlay, in the menu and in the lightbox as flagged. A built-in "View full size" or "Play video" action SHALL come first, "Copy link" SHALL come last when `linkUrl` is set and confirm with a toast, and danger actions SHALL sort last in the menu. A `menu` slot SHALL replace the menu.

#### Scenario: Copy link
- **WHEN** "Copy link" is chosen
- **THEN** `linkUrl` is written to the clipboard and a success toast shows

### Requirement: Selection
With `selectable`, a checkbox button (`role="checkbox"`, "Select <name>" / "Deselect <name>") SHALL emit `toggle-select` and reflect `selected`.

#### Scenario: Toggle
- **WHEN** the checkbox is clicked
- **THEN** `toggle-select` is emitted

### Requirement: Status marks
`private` SHALL show a lock mark, `loading` SHALL show a loader and set `aria-busy`, and `size` and `typeLabel` SHALL show in the footer.

#### Scenario: Loading
- **WHEN** `loading` is true
- **THEN** the card has `aria-busy="true"`

### Requirement: Accessible structure
No interactive element SHALL be nested in another, and overlay actions SHALL be reachable by keyboard and on touch.

#### Scenario: Keyboard
- **WHEN** focus moves into the card
- **THEN** the overlay actions become visible and focusable

### Requirement: File type icon
`VFileTypeIcon` SHALL map a filename's extension to a lucide file icon and a palette colour (document, spreadsheet, image, video, audio, archive, code, data, script), falling back by `kind`.

#### Scenario: Unknown extension
- **WHEN** the filename is "notes.xyz" and kind is `file`
- **THEN** the generic file icon is shown

### Requirement: On-media colour role
Controls drawn over an image SHALL use a media scrim and a media foreground that stay the same in both themes and keep the foreground readable on the scrim.

#### Scenario: Dark theme
- **WHEN** the theme switches to dark
- **THEN** overlay controls on a thumbnail keep the same scrim and foreground colours
