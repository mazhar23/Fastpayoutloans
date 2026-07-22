// Favicon Generator Script for Fast Payout Loan
// This script provides instructions for generating favicons in multiple formats and sizes

const fs = require('fs');
const path = require('path');
const { exec } = require('child_process');

// Favicon sizes to generate
const faviconSizes = [
    { size: 16, name: 'favicon-16x16.png' },
    { size: 32, name: 'favicon-32x32.png' },
    { size: 48, name: 'favicon-48x48.png' },
    { size: 64, name: 'favicon-64x64.png' },
    { size: 128, name: 'favicon-128x128.png' },
    { size: 256, name: 'favicon-256x256.png' }
];

// Apple touch icon sizes
const appleIconSizes = [
    { size: 180, name: 'apple-touch-icon.png' }
];

// Microsoft tile icon sizes
const tileSizes = [
    { size: 144, name: 'mstile-144x144.png' }
];

// Function to generate PNG favicons using ImageMagick
function generatePNGFavicons() {
    console.log('Generating PNG favicons...');
    
    faviconSizes.forEach(({ size, name }) => {
        const command = `convert -resize ${size}x${size} favicon.svg ${name}`;
        exec(command, (error, stdout, stderr) => {
            if (error) {
                console.error(`Error generating ${name}: ${error}`);
                return;
            }
            console.log(`Generated ${name}`);
        });
    });
    
    appleIconSizes.forEach(({ size, name }) => {
        const command = `convert -resize ${size}x${size} favicon.svg ${name}`;
        exec(command, (error, stdout, stderr) => {
            if (error) {
                console.error(`Error generating ${name}: ${error}`);
                return;
            }
            console.log(`Generated ${name}`);
        });
    });
    
    tileSizes.forEach(({ size, name }) => {
        const command = `convert -resize ${size}x${size} favicon.svg ${name}`;
        exec(command, (error, stdout, stderr) => {
            if (error) {
                console.error(`Error generating ${name}: ${error}`);
                return;
            }
            console.log(`Generated ${name}`);
        });
    });
}

// Function to generate ICO favicon using ImageMagick
function generateICOFavicon() {
    console.log('Generating ICO favicon...');
    
    const command = 'convert favicon.svg -resize 16x16 -resize 32x32 -resize 48x48 favicon.ico';
    exec(command, (error, stdout, stderr) => {
        if (error) {
            console.error(`Error generating favicon.ico: ${error}`);
            return;
        }
        console.log('Generated favicon.ico');
    });
}

// Function to generate all favicons
function generateAllFavicons() {
    console.log('Starting favicon generation...');
    
    // Check if ImageMagick is installed
    exec('convert -version', (error, stdout, stderr) => {
        if (error) {
            console.error('ImageMagick is not installed. Please install ImageMagick to generate favicons.');
            console.log('Installation instructions:');
            console.log('Windows: Download from https://imagemagick.org/script/download.php');
            console.log('Mac: brew install imagemagick');
            console.log('Linux: sudo apt-get install imagemagick');
            return;
        }
        
        generatePNGFavicons();
        generateICOFavicon();
        
        console.log('Favicon generation complete!');
        console.log('Generated files:');
        console.log('- favicon.ico (contains 16x16, 32x32, 48x48)');
        faviconSizes.forEach(({ name }) => console.log(`- ${name}`));
        appleIconSizes.forEach(({ name }) => console.log(`- ${name}`));
        tileSizes.forEach(({ name }) => console.log(`- ${name}`));
    });
}

// Alternative method using online tools
function showOnlineMethods() {
    console.log('\n=== Online Favicon Generators ===');
    console.log('If you prefer not to use ImageMagick, you can use these online tools:');
    console.log('1. https://favicon.io/favicon-generator/');
    console.log('2. https://realfavicongenerator.net/');
    console.log('3. https://www.favicon-generator.org/');
    
    console.log('\nSteps for online generation:');
    console.log('1. Upload your favicon.svg file');
    console.log('2. Select all the sizes and formats you need');
    console.log('3. Download the generated files');
    console.log('4. Place them in your website root directory');
}

// Manual creation instructions
function showManualInstructions() {
    console.log('\n=== Manual Creation Instructions ===');
    console.log('If you want to create favicons manually using an image editor:');
    
    console.log('\n1. Open favicon.svg in a vector graphics editor (Adobe Illustrator, Inkscape)');
    console.log('2. Export as PNG at the following sizes:');
    faviconSizes.forEach(({ size, name }) => {
        console.log(`   - ${size}x${size}px: ${name}`);
    });
    console.log('3. Export Apple touch icon:');
    appleIconSizes.forEach(({ size, name }) => {
        console.log(`   - ${size}x${size}px: ${name}`);
    });
    console.log('4. Export Microsoft tile icon:');
    tileSizes.forEach(({ size, name }) => {
        console.log(`   - ${size}x${size}px: ${name}`);
    });
    
    console.log('\n5. Create ICO file:');
    console.log('   - Use an ICO converter tool or plugin');
    console.log('   - Include 16x16, 32x32, and 48x48 sizes in one favicon.ico file');
    console.log('   - Tools: https://icoconvert.com/ or GIMP with ICO plugin');
}

// Main execution
if (require.main === module) {
    console.log('Fast Payout Loan Favicon Generator');
    console.log('=====================================');
    
    const args = process.argv.slice(2);
    
    if (args.includes('--online')) {
        showOnlineMethods();
    } else if (args.includes('--manual')) {
        showManualInstructions();
    } else {
        generateAllFavicons();
        showOnlineMethods();
        showManualInstructions();
    }
}

module.exports = {
    generateAllFavicons,
    showOnlineMethods,
    showManualInstructions
};