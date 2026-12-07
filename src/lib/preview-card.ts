import { join } from 'node:path';
import sharp from 'sharp';
import { SECTION_NAMES, type SectionKey } from './sections';

/**
 * A 1200×630 link-preview card for a docs page: the Leantime logo, the page's section in its
 * colour, the page title and docs.leantime.io. Made at build time for pages without a screenshot
 * (see src/lib/preview-image.ts). Text uses Atkinson Hyperlegible from src/assets/fonts (the
 * Leantime app's accessibility font, SIL Open Font License). sharp needs fontconfig to draw text:
 * the Dockerfile installs it; macOS has its own font system and may draw a system font instead.
 */

const WIDTH = 1200;
const HEIGHT = 630;
const MARGIN = 80;
const ASSETS = join(process.cwd(), 'src/assets');
const BOLD = join(ASSETS, 'fonts/Atkinson-Hyperlegible-Bold-102.ttf');
const REGULAR = join(ASSETS, 'fonts/Atkinson-Hyperlegible-Regular-102.ttf');
const LOGO = join(ASSETS, 'leantime-logo.webp');

/** The light theme's colours (src/styles/custom.css): fills for the bar, text colours for the label. */
const FILL: Record<SectionKey, string> = {
	install: '#1a9bd7',
	use: '#00a887',
	ai: '#8b65ee',
	learn: '#f5a524',
	dev: '#f0714f',
};
const LABEL: Record<SectionKey, string> = {
	install: '#004666',
	use: '#00755e',
	ai: '#6a3fc2',
	learn: '#8a5300',
	dev: '#b03a14',
};
const ACCENT = '#004666';
const INK = '#1d2125';

function escape(text: string): string {
	return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

/** One block of text as a transparent PNG, wrapped to `width`. */
async function text(content: string, { size, color, bold = false, width = WIDTH - 2 * MARGIN }: { size: number; color: string; bold?: boolean; width?: number }) {
	const { data, info } = await sharp({
		text: {
			text: `<span foreground="${color}">${escape(content)}</span>`,
			font: `Atkinson Hyperlegible ${bold ? 'Bold ' : ''}${size}`,
			fontfile: bold ? BOLD : REGULAR,
			width,
			dpi: 72,
			rgba: true,
			wrap: 'word',
			spacing: Math.round(size * 0.18),
		},
	})
		.png()
		.toBuffer({ resolveWithObject: true });
	return { input: data, height: info.height };
}

/** Room for the title, under the section name (or in its place) and above docs.leantime.io. */
const LABEL_TOP = 176;
const TITLE_TOP = 236;
const TITLE_HEIGHT = 250;

/** The title as large as fits in the space. */
async function titleBlock(title: string) {
	for (const size of [76, 66, 58, 50]) {
		const block = await text(title, { size, color: INK, bold: true });
		if (block.height <= TITLE_HEIGHT) return block;
	}
	return text(title, { size: 44, color: INK, bold: true });
}

/** The card for one page, as a PNG. */
export async function previewCard(title: string, section?: SectionKey): Promise<Buffer> {
	const logo = await sharp(LOGO).resize({ height: 56 }).png().toBuffer();
	const label = section ? await text(SECTION_NAMES[section], { size: 30, color: LABEL[section], bold: true }) : null;
	const heading = await titleBlock(title);
	const footer = await text('docs.leantime.io', { size: 28, color: ACCENT });

	const layers: sharp.OverlayOptions[] = [
		{ input: Buffer.from(`<svg width="${WIDTH}" height="14"><rect width="${WIDTH}" height="14" fill="${section ? FILL[section] : ACCENT}"/></svg>`), top: 0, left: 0 },
		{ input: logo, top: 72, left: MARGIN },
		{ input: heading.input, top: label ? TITLE_TOP : LABEL_TOP, left: MARGIN },
		{ input: footer.input, top: HEIGHT - 72 - footer.height, left: MARGIN },
	];
	if (label) layers.push({ input: label.input, top: LABEL_TOP, left: MARGIN });

	return sharp({ create: { width: WIDTH, height: HEIGHT, channels: 3, background: '#ffffff' } })
		.composite(layers)
		.png()
		.toBuffer();
}
