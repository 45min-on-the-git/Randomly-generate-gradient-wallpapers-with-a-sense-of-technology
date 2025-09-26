const canvas = document.getElementById('backgroundCanvas');
const ctx = canvas.getContext('2d');
const regenerateBtn = document.getElementById('regenerateBtn');
const downloadBtn = document.getElementById('downloadBtn');

// Configuration
const canvasWidth = canvas.width;
const canvasHeight = canvas.height;
const noiseDensity = 0.15; // Adjust noise amount (0 to 1)
const noiseOpacity = 0.1; // Adjust noise transparency (0 to 1)

// Helper function to generate a random hex color
function getRandomHexColor() {
    // Favor cooler, techy colors (blues, purples, cyans, greens)
    const r = Math.floor(Math.random() * 100); // Lower Red
    const g = Math.floor(Math.random() * 200) + 55; // Higher Green
    const b = Math.floor(Math.random() * 200) + 55; // Higher Blue
    return `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}`;
}

// Function to generate the background
function generateBackground() {
    // --- 1. Create Gradient ---
    ctx.clearRect(0, 0, canvasWidth, canvasHeight); // Clear previous drawing

    const color1 = getRandomHexColor();
    const color2 = getRandomHexColor();
    const angle = Math.random() * 360; // Angle for linear gradient

    // Calculate gradient start/end points based on angle
    const x1 = canvasWidth * 0.5 * (1 + Math.cos(angle * Math.PI / 180));
    const y1 = canvasHeight * 0.5 * (1 + Math.sin(angle * Math.PI / 180));
    const x2 = canvasWidth * 0.5 * (1 - Math.cos(angle * Math.PI / 180));
    const y2 = canvasHeight * 0.5 * (1 - Math.sin(angle * Math.PI / 180));

    const gradient = ctx.createLinearGradient(x1, y1, x2, y2);
    gradient.addColorStop(0, color1);
    gradient.addColorStop(1, color2);

    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvasWidth, canvasHeight);

    // --- 2. Add Electronic Noise ---
    // Create a temporary canvas for noise pattern
    const noiseCanvas = document.createElement('canvas');
    noiseCanvas.width = canvasWidth;
    noiseCanvas.height = canvasHeight;
    const noiseCtx = noiseCanvas.getContext('2d');

    const noiseData = noiseCtx.createImageData(canvasWidth, canvasHeight);
    const pixels = noiseData.data;

    for (let i = 0; i < pixels.length; i += 4) {
        // Only apply noise to a fraction of pixels based on density
        if (Math.random() < noiseDensity) {
            const value = Math.random() * 255;
            pixels[i] = value;     // Red
            pixels[i + 1] = value; // Green
            pixels[i + 2] = value; // Blue
            pixels[i + 3] = 255 * noiseOpacity; // Alpha (noise transparency)
        } else {
             pixels[i + 3] = 0; // Make other pixels transparent
        }
    }
    noiseCtx.putImageData(noiseData, 0, 0);

    // Draw the noise pattern over the gradient
    ctx.drawImage(noiseCanvas, 0, 0);
}


// Function to download the canvas content as PNG
function downloadImage() {
    const link = document.createElement('a');
    link.download = 'tech-gradient-noise-background.png';
    // Convert canvas to data URL and force download
    link.href = canvas.toDataURL('image/png').replace('image/png', 'image/octet-stream');
    document.body.appendChild(link); // Required for Firefox
    link.click();
    document.body.removeChild(link); // Clean up
}

// Event Listeners
regenerateBtn.addEventListener('click', generateBackground);
downloadBtn.addEventListener('click', downloadImage);

// Initial generation on page load
generateBackground();