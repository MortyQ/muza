# Spec Delta

## Purpose

`VLightbox` previews one image or video at full size over the page, with a caption and an optional column of actions.

## ADDED Requirements

### Requirement: Open state and media
`v-model:open` SHALL control the lightbox. It SHALL show `src` as an image (with `alt`) or as a video with controls and `poster`, a loader until the media loads, and an error message if it fails.

#### Scenario: Load failure
- **WHEN** the image fails to load
- **THEN** an error message replaces the loader

### Requirement: Dialog semantics and focus
The lightbox SHALL be a modal dialog named by `title` (fallback "Image preview" or "Video preview"). Opening SHALL move focus into it, Tab SHALL stay inside it, and closing SHALL return focus to the element that opened it.

#### Scenario: Focus return
- **WHEN** the lightbox closes
- **THEN** the opener has focus again

### Requirement: Closing
Escape, the close button ("Close preview") and a click on the backdrop SHALL close the lightbox; a click on the media SHALL NOT.

#### Scenario: Click on media
- **WHEN** the image itself is clicked
- **THEN** the lightbox stays open

### Requirement: Stacks with other overlays
The lightbox SHALL stack above the overlay that opened it.

#### Scenario: From a modal
- **WHEN** the lightbox is opened from inside a modal
- **THEN** it renders above the modal
