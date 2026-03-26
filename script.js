document.addEventListener('DOMContentLoaded', () => {
    // Elements
    const colorSwatches = document.querySelectorAll('.color-swatch');
    const selectedColorInput = document.getElementById('selectedColor');
    const designStyleSelect = document.getElementById('designStyle');
    const customTextInput = document.getElementById('customText');
    const generateBtn = document.getElementById('generateBtn');
    const promptBox = document.getElementById('promptBox');
    const promptContent = document.getElementById('promptContent');
    const copyBtn = document.getElementById('copyBtn');
    const mockupDisplay = document.getElementById('mockupDisplay');
    const uploadZone = document.getElementById('uploadZone');

    // Color Picker Logic
    colorSwatches.forEach(swatch => {
        swatch.addEventListener('click', () => {
            colorSwatches.forEach(s => s.classList.remove('active'));
            swatch.classList.add('active');
            selectedColorInput.value = swatch.dataset.color;
        });
    });

    // Upload Zone Simulation
    uploadZone.addEventListener('click', () => {
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = 'image/png, image/jpeg';
        input.onchange = (e) => {
            const file = e.target.files[0];
            if (file) {
                uploadZone.innerHTML = `<i class='bx bx-check-circle' style="color: #00e676;"></i><p><span style="color: #00e676">${file.name}</span></p><p class="sub-text">Ready for processing</p>`;
                uploadZone.style.borderColor = '#00e676';
                uploadZone.style.background = 'rgba(0, 230, 118, 0.05)';
            }
        };
        input.click();
    });

    // Generate Protocol & Live Image
    generateBtn.addEventListener('click', () => {
        generateBtn.innerHTML = "<i class='bx bx-loader-alt bx-spin'></i> Synthesizing Masterpiece...";
        generateBtn.style.opacity = '0.8';
        generateBtn.disabled = true;

        const style = designStyleSelect.value;
        const color = selectedColorInput.value;
        const text = customTextInput.value || "[NO TEXT]";

        let promptStr = "";

        // Crafting the perfect prompt for the AI image generator
        switch (style) {
            case 'bootleg':
                promptStr = `A highly detailed photorealistic flat lay of an oversized (${color}) t-shirt. The shirt features a 90s vintage bootleg aesthetic hip hop graphic. The graphic has a distressed retro portrait of a person, collage photos, and the bold stylized arching text 'MARTINA' at top and '${text}' at bottom. Trendy aesthetic fashion, pristine studio lighting.`;
                break;
            case 'kiss_letter':
                promptStr = `A high-end product photography shot of a (${color}) t-shirt on a clean background. Printed on the shirt is an enormous typography design: a giant letter made entirely out of realistic red lipstick kiss marks. Below the letter is modern clean sans-serif text saying '${text}'. Extremely realistic, e-commerce quality.`;
                break;
            case 'polaroid_grid':
                promptStr = `A premium catalog flat lay photo of a (${color}) t-shirt. The chest graphic is an aesthetic 4-panel grid photo collage of black and white polaroids. Elegant cursive typography reading '${text}' is placed near the grid, along with a single realistic red lip mark icon. High quality streetwear fashion.`;
                break;
            case 'pilih_lokal':
                promptStr = `A gorgeous photorealistic Flat lay photo of a (${color}) t-shirt. The shirt has a red square logo with white text 'Pilih Lokal' and a white heart-mask icon. Crisp vector-like print, studio lighting, hyper-realistic fashion mockup.`;
                break;
        }

        // Display Loading state in Mockup Area
        mockupDisplay.innerHTML = `
            <div style="text-align: center; display:flex; flex-direction:column; align-items:center; gap:1rem;">
                <i class='bx bx-loader-alt bx-spin' style="font-size: 4rem; color: var(--primary-red);"></i>
                <h3 style="color: white; font-family: 'Syncopate', sans-serif;">GENERATING DESIGN...</h3>
                <p style="color: #8b8d96; font-size: 0.85rem;">Connecting to AI Visualization Engine. This takes about 5-10 seconds.</p>
            </div>
        `;

        // Update Prompt UI
        promptContent.textContent = promptStr;
        promptBox.classList.remove('hidden');

        // Enhance Prompt for Pollinations API to ensure it's visually stunning
        const enhancedPrompt = promptStr + " highly detailed, 8k resolution, photorealistic fashion photography, sharp focus";
        const seed = Math.floor(Math.random() * 100000);
        // Using Pollinations AI: Free, instant, no-key text-to-image API
        const imageUrl = \`https://image.pollinations.ai/prompt/\${encodeURIComponent(enhancedPrompt)}?width=800&height=800&nologo=true&seed=\${seed}\`;

        // Create image and load it
        const generatedImg = new Image();
        generatedImg.src = imageUrl;
        generatedImg.alt = "AI Generated Bucin T-Shirt";
        generatedImg.style.width = "100%";
        generatedImg.style.height = "auto";
        generatedImg.style.borderRadius = "12px";
        generatedImg.style.boxShadow = "0 10px 30px rgba(0,0,0,0.5)";
        generatedImg.style.animation = "fadeIn 1s ease";

        generatedImg.onload = () => {
            mockupDisplay.innerHTML = '';
            mockupDisplay.appendChild(generatedImg);
            
            // Reset Button
            generateBtn.innerHTML = "<i class='bx bxs-magic-wand'></i> Design Another";
            generateBtn.style.opacity = '1';
            generateBtn.disabled = false;
        };

        generatedImg.onerror = () => {
            mockupDisplay.innerHTML = `
                <div style="text-align: center;">
                    <i class='bx bx-error-circle' style="font-size: 4rem; color: #ff4d4d; margin-bottom: 1rem;"></i>
                    <h3 style="color: white;">Generation Failed</h3>
                    <p style="color: #8b8d96; font-size: 0.9rem;">The AI engine timed out. Please try generating again.</p>
                </div>
            `;
            generateBtn.innerHTML = "<i class='bx bxs-bolt'></i> Generate AI Design Protocol";
            generateBtn.style.opacity = '1';
            generateBtn.disabled = false;
        };
    });

    // Copy to Clipboard
    copyBtn.addEventListener('click', () => {
        navigator.clipboard.writeText(promptContent.textContent).then(() => {
            const originalHTML = copyBtn.innerHTML;
            copyBtn.innerHTML = "<i class='bx bx-check'></i> Copied!";
            copyBtn.style.color = "#00e676";
            setTimeout(() => {
                copyBtn.innerHTML = originalHTML;
                copyBtn.style.color = "var(--primary-red)";
            }, 2000);
        });
    });
});
