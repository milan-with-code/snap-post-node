import sharp from "sharp";
import path from "path";
import fs from "fs";
import { createCanvas, loadImage } from "canvas";

export const styleImage = async (inputPath: string, stylePreset = "default"): Promise<string> => {
    const outputDir = "processed";
    if (!fs.existsSync(outputDir)) fs.mkdirSync(outputDir);

    const filename = `styled-${Date.now()}.png`;
    const outputPath = path.join(outputDir, filename);

    // Step 1: Enhance original image
    const enhancedBuffer = await sharp(inputPath)
        .modulate({ brightness: 1.05, saturation: 1.1 })
        .sharpen()
        .toBuffer();

    // Step 2: Load into canvas
    const img = await loadImage(enhancedBuffer);
    const canvasWidth = 1400;
    const canvasHeight = 900;
    const canvas = createCanvas(canvasWidth, canvasHeight);
    const ctx = canvas.getContext("2d");

    // Step 3: Gradient Background
    const gradient = ctx.createLinearGradient(0, 0, canvasWidth, canvasHeight);
    gradient.addColorStop(0, "#0f172a");
    gradient.addColorStop(1, "#1e293b");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvasWidth, canvasHeight);

    // Step 4: Draw macOS window frame
    const windowX = 150;
    const windowY = 120;
    const windowWidth = 1100;
    const windowHeight = (img.height / img.width) * windowWidth;

    // Rounded rect for window
    const radius = 20;
    ctx.fillStyle = "#1e293b";
    ctx.shadowColor = "rgba(0,0,0,0.6)";
    ctx.shadowBlur = 30;
    ctx.beginPath();
    ctx.moveTo(windowX + radius, windowY);
    ctx.lineTo(windowX + windowWidth - radius, windowY);
    ctx.quadraticCurveTo(windowX + windowWidth, windowY, windowX + windowWidth, windowY + radius);
    ctx.lineTo(windowX + windowWidth, windowY + windowHeight - radius);
    ctx.quadraticCurveTo(windowX + windowWidth, windowY + windowHeight, windowX + windowWidth - radius, windowY + windowHeight);
    ctx.lineTo(windowX + radius, windowY + windowHeight);
    ctx.quadraticCurveTo(windowX, windowY + windowHeight, windowX, windowY + windowHeight - radius);
    ctx.lineTo(windowX, windowY + radius);
    ctx.quadraticCurveTo(windowX, windowY, windowX + radius, windowY);
    ctx.closePath();
    ctx.fill();

    // Step 5: macOS buttons
    const buttonRadius = 10;
    const buttonY = windowY + 20;
    const buttons = ["#ff605c", "#ffbd44", "#00ca4e"];
    buttons.forEach((color, i) => {
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(windowX + 20 + i * 30, buttonY, buttonRadius, 0, Math.PI * 2);
        ctx.fill();
    });

    // Step 6: Draw user image inside window
    ctx.drawImage(img, windowX + 0, windowY + 50, windowWidth, windowHeight - 50);

    // Step 7: Optional subtle glow overlay
    ctx.globalAlpha = 0.05;
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, canvasWidth, canvasHeight);
    ctx.globalAlpha = 1;

    // Step 8: Save
    const buffer = canvas.toBuffer("image/png");
    fs.writeFileSync(outputPath, buffer);

    return filename;
};
