import type { FileCardKind, FileTypeConfig, FileTypeTone } from "./types";

const DOCUMENT: FileTypeConfig = { icon: "lucide:file-text", tone: "document" };
const SPREADSHEET: FileTypeConfig = { icon: "lucide:file-spreadsheet", tone: "spreadsheet" };
const IMAGE: FileTypeConfig = { icon: "lucide:file-image", tone: "image" };
const VIDEO: FileTypeConfig = { icon: "lucide:file-video-camera", tone: "video" };
const AUDIO: FileTypeConfig = { icon: "lucide:file-audio", tone: "audio" };
const ARCHIVE: FileTypeConfig = { icon: "lucide:file-archive", tone: "archive" };
const CODE: FileTypeConfig = { icon: "lucide:file-code", tone: "code" };
const DATA: FileTypeConfig = { icon: "lucide:file-code", tone: "data" };
const JSON_DATA: FileTypeConfig = { icon: "lucide:file-json", tone: "data" };
const SCRIPT: FileTypeConfig = { icon: "lucide:file-terminal", tone: "script" };

/** Lower-case extension → icon and tone. An extension missing here falls back by kind. */
export const FILE_TYPE_BY_EXTENSION: Readonly<Record<string, FileTypeConfig>> = {
  pdf: DOCUMENT,
  doc: DOCUMENT,
  docx: DOCUMENT,
  ppt: DOCUMENT,
  pptx: DOCUMENT,
  txt: DOCUMENT,
  rtf: DOCUMENT,
  md: DOCUMENT,
  xls: SPREADSHEET,
  xlsx: SPREADSHEET,
  csv: SPREADSHEET,
  ods: SPREADSHEET,
  tsv: SPREADSHEET,
  jpg: IMAGE,
  jpeg: IMAGE,
  png: IMAGE,
  gif: IMAGE,
  webp: IMAGE,
  svg: IMAGE,
  bmp: IMAGE,
  tif: IMAGE,
  tiff: IMAGE,
  ico: IMAGE,
  mp4: VIDEO,
  mov: VIDEO,
  avi: VIDEO,
  webm: VIDEO,
  mkv: VIDEO,
  wmv: VIDEO,
  mp3: AUDIO,
  wav: AUDIO,
  ogg: AUDIO,
  flac: AUDIO,
  aac: AUDIO,
  m4a: AUDIO,
  zip: ARCHIVE,
  rar: ARCHIVE,
  "7z": ARCHIVE,
  tar: ARCHIVE,
  gz: ARCHIVE,
  json: JSON_DATA,
  xml: DATA,
  yaml: DATA,
  yml: DATA,
  css: CODE,
  html: CODE,
  htm: CODE,
  js: CODE,
  ts: CODE,
  sh: SCRIPT,
  bash: SCRIPT,
};

export const FILE_TYPE_BY_KIND: Record<FileCardKind, FileTypeConfig> = {
  image: { icon: "lucide:image", tone: "image" },
  video: { icon: "lucide:video", tone: "video" },
  file: { icon: "lucide:file", tone: "generic" },
};

/** Every tone, for the stylesheet's contract and the demo. */
export const FILE_TYPE_TONES: ReadonlyArray<FileTypeTone> = [
  "document",
  "spreadsheet",
  "image",
  "video",
  "audio",
  "archive",
  "code",
  "data",
  "script",
  "generic",
];
