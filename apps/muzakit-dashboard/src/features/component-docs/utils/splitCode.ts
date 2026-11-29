export interface TextPart {
  text: string
  code: boolean
}

/** Splits a hand-written line on backticks, so `inline code` can be drawn as code. */
export const splitCode = (line: string): TextPart[] =>
  line
    .split("`")
    .map((text, index) => ({ text, code: index % 2 === 1 }))
    .filter(part => part.text !== "");
