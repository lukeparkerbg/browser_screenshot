import puppeteer from "puppeteer";

type ScreenshotFile = `${string}.png` | `${string}.jpeg` | `${string}.webp`;

type ScreenshotOptions = {
	url: string;
	outputPath: ScreenshotFile;
	viewportWidth: number;
	viewportHeight: number;
};

function normalizeOutputPath(pathArg?: string): ScreenshotFile {
	if (!pathArg) {
		return "screenshot.png";
	}

	const lower = pathArg.toLowerCase();

	if (lower.endsWith(".png") || lower.endsWith(".jpeg") || lower.endsWith(".webp")) {
		return pathArg as ScreenshotFile;
	}

	if (lower.endsWith(".jpg")) {
		return `${pathArg.slice(0, -4)}.jpeg` as ScreenshotFile;
	}

	return `${pathArg}.png` as ScreenshotFile;
}

function parseArgs(): ScreenshotOptions {
	const [, , urlArg, outputArg] = Bun.argv;

	const url = urlArg ?? "https://example.com";
	const outputPath = normalizeOutputPath(outputArg);

	return {
		url,
		outputPath,
		viewportWidth: 1280,
		viewportHeight: 720,
	};
}

async function takeScreenshot({
	url,
	outputPath,
	viewportWidth,
	viewportHeight,
}: ScreenshotOptions): Promise<void> {
	const browser = await puppeteer.launch({
		headless: true,
		args: ["--no-sandbox", "--disable-setuid-sandbox"],
	});

	const page = await browser.newPage();
	await page.setViewport({ width: viewportWidth, height: viewportHeight });

	try {
		console.log(`Navigating to ${url}`);
		await page.goto(url, { waitUntil: "networkidle0", timeout: 90_000 });

		console.log("Page fully loaded. Capturing screenshot...");
		await page.screenshot({ path: outputPath, fullPage: true });

		console.log(`Screenshot saved to ${outputPath}`);
	} finally {
		await browser.close();
	}
}

async function main(): Promise<void> {
	try {
		const options = parseArgs();
		await takeScreenshot(options);
	} catch (error) {
		console.error("Failed to capture screenshot:");
		if (error instanceof Error) {
			console.error(error.message);
		} else {
			console.error(error);
		}
		process.exitCode = 1;
	}
}

void main();