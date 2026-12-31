/**
 * Build fillable PDF templates for iPad / digital storage.
 * Run: npm run generate:client-pdfs
 */
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import fontkit from "@pdf-lib/fontkit";
import { PDFDocument, StandardFonts, rgb } from "pdf-lib";
import type { PDFFont, PDFPage } from "pdf-lib";
import type { Locale } from "../src/i18n/config";
import { getLegal, interpolateLegal } from "../src/i18n/legal";
import type { PrintFormContent, PrintFormField } from "../src/i18n/legal/types";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dirname, "..");
const OUT_DIR = path.join(ROOT, "public/client-forms/templates");
const FONT_DIR = path.join(__dirname, "assets/fonts");

/** Section titles and document title render in ALL CAPS (Syncopate). */
function headingCaps(text: string, locale: Locale): string {
  return text.toLocaleUpperCase(locale === "es" ? "es-ES" : "en-US");
}

const PAGE_WIDTH = 595.28;
const PAGE_HEIGHT = 841.89;
const MARGIN = 48;
const CONTENT_WIDTH = PAGE_WIDTH - MARGIN * 2;
const COL_GAP = 14;
const COL_WIDTH = (CONTENT_WIDTH - COL_GAP) / 2;
const BODY_SIZE = 10;
const SECTION_SIZE = 11;
const TITLE_SIZE = 14;
const LINE_GAP = 4;
const FIELD_GAP = 10;
/** Tall enough for Apple Pencil; kept compact so intake fits two pages. */
const SIGN_HEIGHT = 68;
const SIGN_FIELD_GAP = 6;
const MULTILINE_MIN_HEIGHT = 72;
const INK = rgb(0.08, 0.08, 0.08);
const INK_MUTED = rgb(0.35, 0.35, 0.35);
const RULE = rgb(0.75, 0.75, 0.75);

type Fonts = {
  body: PDFFont;
  label: PDFFont;
  heading: PDFFont;
  headingRegular: PDFFont;
};

type LayoutState = {
  doc: PDFDocument;
  page: PDFPage;
  fonts: Fonts;
  y: number;
  formIndex: number;
  formApi: ReturnType<PDFDocument["getForm"]>;
};

async function loadFonts(doc: PDFDocument): Promise<Fonts> {
  doc.registerFontkit(fontkit);
  const embedOpts = { subset: false } as const;
  const [bodyBytes, labelBytes, headRegBytes, headBoldBytes] = await Promise.all([
    fs.readFile(path.join(FONT_DIR, "Inter-Regular.woff")),
    fs.readFile(path.join(FONT_DIR, "Inter-SemiBold.woff")),
    fs.readFile(path.join(FONT_DIR, "Syncopate-Regular.woff")),
    fs.readFile(path.join(FONT_DIR, "Syncopate-Bold.woff")),
  ]);
  const [body, label, headingRegular, heading] = await Promise.all([
    doc.embedFont(bodyBytes, embedOpts),
    doc.embedFont(labelBytes, embedOpts),
    doc.embedFont(headRegBytes, embedOpts),
    doc.embedFont(headBoldBytes, embedOpts),
  ]);
  return { body, label, heading, headingRegular };
}

function wrapText(
  text: string,
  font: PDFFont,
  size: number,
  maxWidth: number,
): string[] {
  const words = text.split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let current = "";
  for (const word of words) {
    const test = current ? `${current} ${word}` : word;
    if (font.widthOfTextAtSize(test, size) <= maxWidth) {
      current = test;
    } else {
      if (current) lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines.length ? lines : [""];
}

function fieldId(slug: string, state: LayoutState): string {
  state.formIndex += 1;
  return `${slug}_${String(state.formIndex).padStart(3, "0")}`;
}

function ensureSpace(state: LayoutState, needed: number): void {
  if (state.y - needed >= MARGIN) return;
  state.page = state.doc.addPage([PAGE_WIDTH, PAGE_HEIGHT]);
  state.y = PAGE_HEIGHT - MARGIN;
}

function drawLines(
  state: LayoutState,
  lines: string[],
  size: number,
  font: PDFFont,
  color = INK,
): void {
  const lineHeight = size + LINE_GAP;
  ensureSpace(state, lines.length * lineHeight);
  for (const line of lines) {
    state.page.drawText(line, {
      x: MARGIN,
      y: state.y - size,
      size,
      font,
      color,
    });
    state.y -= lineHeight;
  }
}

function drawBrandHeader(state: LayoutState): void {
  ensureSpace(state, 48);
  const size = 22;
  const guiri = "GUIRI";
  const fit = "FIT";
  const guiriWidth = state.fonts.headingRegular.widthOfTextAtSize(guiri, size);
  const fitWidth = state.fonts.heading.widthOfTextAtSize(fit, size);
  const totalWidth = guiriWidth + fitWidth;
  const textX = MARGIN + (CONTENT_WIDTH - totalWidth) / 2;
  const textY = state.y - size;

  state.page.drawText(guiri, {
    x: textX,
    y: textY,
    size,
    font: state.fonts.headingRegular,
    color: INK,
  });
  state.page.drawText(fit, {
    x: textX + guiriWidth,
    y: textY,
    size,
    font: state.fonts.heading,
    color: INK,
  });

  state.y = textY - 10;
}

function drawCenteredLines(
  state: LayoutState,
  lines: string[],
  size: number,
  font: PDFFont,
): void {
  const lineHeight = size + LINE_GAP;
  ensureSpace(state, lines.length * lineHeight);
  for (const line of lines) {
    const width = font.widthOfTextAtSize(line, size);
    state.page.drawText(line, {
      x: MARGIN + (CONTENT_WIDTH - width) / 2,
      y: state.y - size,
      size,
      font,
      color: INK,
    });
    state.y -= lineHeight;
  }
}

function drawDocumentTitle(
  state: LayoutState,
  title: string,
  locale: Locale,
): void {
  state.y -= 8;
  const caps = headingCaps(title, locale);
  drawCenteredLines(
    state,
    wrapText(caps, state.fonts.heading, TITLE_SIZE, CONTENT_WIDTH),
    TITLE_SIZE,
    state.fonts.heading,
  );
  state.y -= 32;
}

function startNewPage(state: LayoutState): void {
  state.page = state.doc.addPage([PAGE_WIDTH, PAGE_HEIGHT]);
  state.y = PAGE_HEIGHT - MARGIN;
}

function drawSectionHeading(
  state: LayoutState,
  text: string,
  locale: Locale,
): void {
  const caps = headingCaps(text, locale);
  state.y -= 8;
  ensureSpace(state, SECTION_SIZE + 16);
  state.page.drawText(caps, {
    x: MARGIN,
    y: state.y - SECTION_SIZE,
    size: SECTION_SIZE,
    font: state.fonts.heading,
    color: INK,
  });
  state.y -= SECTION_SIZE + 6;
  state.page.drawLine({
    start: { x: MARGIN, y: state.y },
    end: { x: PAGE_WIDTH - MARGIN, y: state.y },
    thickness: 0.75,
    color: RULE,
  });
  state.y -= 12;
}

function drawLabeledTextField(
  state: LayoutState,
  slug: string,
  label: string,
  x: number,
  width: number,
  t: (s: string) => string,
): void {
  if (!label.trim()) return;
  const translated = t(label);
  const labelLines = wrapText(translated, state.fonts.label, BODY_SIZE, width);
  const inputHeight = 22;
  const blockHeight =
    labelLines.length * (BODY_SIZE + LINE_GAP) + inputHeight + FIELD_GAP;
  ensureSpace(state, blockHeight);

  for (const line of labelLines) {
    state.page.drawText(line, {
      x,
      y: state.y - BODY_SIZE,
      size: BODY_SIZE,
      font: state.fonts.label,
      color: INK,
    });
    state.y -= BODY_SIZE + LINE_GAP;
  }

  const fieldY = state.y - inputHeight;
  state.formApi
    .createTextField(fieldId(slug, state))
    .addToPage(state.page, { x, y: fieldY, width, height: inputHeight });
  state.y = fieldY - FIELD_GAP;
}

function drawTextRow2(
  state: LayoutState,
  slug: string,
  field: Extract<PrintFormField, { kind: "textRow2" }>,
  t: (s: string) => string,
): void {
  const leftHas = field.left.label.trim().length > 0;
  const rightHas = field.right.label.trim().length > 0;
  if (!leftHas && !rightHas) return;

  const rowStartY = state.y;
  let yAfterLeft = rowStartY;
  let yAfterRight = rowStartY;

  if (leftHas) {
    state.y = rowStartY;
    drawLabeledTextField(
      state,
      slug,
      field.left.label,
      MARGIN,
      rightHas ? COL_WIDTH : CONTENT_WIDTH,
      t,
    );
    yAfterLeft = state.y;
  }
  if (rightHas) {
    state.y = rowStartY;
    drawLabeledTextField(
      state,
      slug,
      field.right.label,
      MARGIN + COL_WIDTH + COL_GAP,
      COL_WIDTH,
      t,
    );
    yAfterRight = state.y;
  }
  state.y = Math.min(yAfterLeft, yAfterRight);
}

function drawSignatureBox(state: LayoutState, label: string): void {
  const blockHeight = BODY_SIZE + LINE_GAP + SIGN_HEIGHT + SIGN_FIELD_GAP;
  ensureSpace(state, blockHeight);

  state.page.drawText(label, {
    x: MARGIN,
    y: state.y - BODY_SIZE,
    size: BODY_SIZE,
    font: state.fonts.label,
    color: INK,
  });
  state.y -= BODY_SIZE + LINE_GAP;

  const boxY = state.y - SIGN_HEIGHT;
  state.page.drawRectangle({
    x: MARGIN,
    y: boxY,
    width: CONTENT_WIDTH,
    height: SIGN_HEIGHT,
    borderColor: INK_MUTED,
    borderWidth: 1,
    color: rgb(1, 1, 1),
  });
  state.y = boxY - SIGN_FIELD_GAP;
}

function renderField(
  state: LayoutState,
  slug: string,
  field: PrintFormField,
  t: (s: string) => string,
  locale: Locale,
): void {
  if (field.kind === "spacer") {
    state.y -= 14;
    return;
  }

  if (field.kind === "pageBreak") {
    startNewPage(state);
    return;
  }

  if (field.kind === "heading") {
    drawSectionHeading(state, t(field.text), locale);
    return;
  }

  if (field.kind === "paragraph") {
    drawLines(
      state,
      wrapText(t(field.text), state.fonts.body, BODY_SIZE, CONTENT_WIDTH),
      BODY_SIZE,
      state.fonts.body,
      INK_MUTED,
    );
    state.y -= 2;
    return;
  }

  if (field.kind === "textRow2") {
    drawTextRow2(state, slug, field, t);
    return;
  }

  if (field.kind === "checkbox") {
    const label = t(field.label);
    const textX = MARGIN + 18;
    const textWidth = CONTENT_WIDTH - 18;
    const lines = wrapText(label, state.fonts.body, BODY_SIZE, textWidth);
    const blockHeight =
      Math.max(14, lines.length * (BODY_SIZE + LINE_GAP)) + FIELD_GAP;
    ensureSpace(state, blockHeight);

    const boxY = state.y - 12;
    state.formApi
      .createCheckBox(fieldId(slug, state))
      .addToPage(state.page, {
        x: MARGIN,
        y: boxY,
        width: 12,
        height: 12,
      });

    let ty = state.y - BODY_SIZE;
    for (const line of lines) {
      state.page.drawText(line, {
        x: textX,
        y: ty,
        size: BODY_SIZE,
        font: state.fonts.body,
        color: INK,
      });
      ty -= BODY_SIZE + LINE_GAP;
    }
    state.y -= blockHeight;
    return;
  }

  if (field.kind === "multiline") {
    const labelLines = wrapText(
      t(field.label),
      state.fonts.label,
      BODY_SIZE,
      CONTENT_WIDTH,
    );

    for (const line of labelLines) {
      ensureSpace(state, BODY_SIZE + LINE_GAP);
      state.page.drawText(line, {
        x: MARGIN,
        y: state.y - BODY_SIZE,
        size: BODY_SIZE,
        font: state.fonts.label,
        color: INK,
      });
      state.y -= BODY_SIZE + LINE_GAP;
    }

    let height = MULTILINE_MIN_HEIGHT;
    if (field.fillRemainder) {
      height = Math.max(MULTILINE_MIN_HEIGHT, state.y - MARGIN - 12);
    } else {
      ensureSpace(state, height + FIELD_GAP);
    }

    const textField = state.formApi.createTextField(fieldId(slug, state));
    textField.enableMultiline();
    textField.addToPage(state.page, {
      x: MARGIN,
      y: state.y - height,
      width: CONTENT_WIDTH,
      height,
    });
    state.y -= height + FIELD_GAP;
    return;
  }

  if (field.kind === "text") {
    const width = field.wide ? CONTENT_WIDTH : 280;
    drawLabeledTextField(state, slug, field.label, MARGIN, width, t);
  }
}

async function buildFormPdf(
  slug: string,
  form: PrintFormContent,
  locale: Locale,
): Promise<Uint8Array> {
  const t = (text: string) => interpolateLegal(text, locale);
  const doc = await PDFDocument.create();
  const fonts = await loadFonts(doc);
  const formApi = doc.getForm();
  const formAppearanceFont = await doc.embedFont(StandardFonts.Helvetica);

  const page = doc.addPage([PAGE_WIDTH, PAGE_HEIGHT]);
  const state: LayoutState = {
    doc,
    page,
    fonts,
    y: PAGE_HEIGHT - MARGIN,
    formIndex: 0,
    formApi,
  };

  drawBrandHeader(state);
  drawDocumentTitle(state, form.title, locale);

  for (const field of form.fields) {
    renderField(state, slug, field, t, locale);
  }

  state.y -= 8;
  ensureSpace(state, SIGN_HEIGHT * 2 + 52);

  state.page.drawText(form.signatureBlock.dateLabel, {
    x: MARGIN,
    y: state.y - BODY_SIZE,
    size: BODY_SIZE,
    font: fonts.label,
    color: INK,
  });
  state.y -= BODY_SIZE + LINE_GAP;
  formApi.createTextField(`${slug}_date`).addToPage(state.page, {
    x: MARGIN,
    y: state.y - 22,
    width: 140,
    height: 22,
  });
  state.y -= 26;

  drawSignatureBox(state, form.signatureBlock.clientLabel);
  drawSignatureBox(state, form.signatureBlock.trainerLabel);

  formApi.updateFieldAppearances(formAppearanceFont);
  return doc.save();
}

async function main(): Promise<void> {
  await fs.mkdir(OUT_DIR, { recursive: true });

  for (const locale of ["en", "es"] as const) {
    const lang = locale === "es" ? "es" : "en";
    const { intakeForm } = getLegal(locale);
    const fileName = `guirifit-client-intake-${lang}.pdf`;
    const bytes = await buildFormPdf("client-intake", intakeForm, locale);
    await fs.writeFile(path.join(OUT_DIR, fileName), bytes);
    console.log(`Wrote ${fileName}`);
  }

  const stale = [
    "guirifit-health-questionnaire-en.pdf",
    "guirifit-health-questionnaire-es.pdf",
    "guirifit-waiver-en.pdf",
    "guirifit-waiver-es.pdf",
    "guirifit-media-consent-en.pdf",
    "guirifit-media-consent-es.pdf",
  ];
  for (const name of stale) {
    await fs.rm(path.join(OUT_DIR, name), { force: true });
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});