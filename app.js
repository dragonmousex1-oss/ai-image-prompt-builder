// ===== DOM Elements =====
const apiKeyInput = document.getElementById('apiKey');
const toggleApiKeyBtn = document.getElementById('toggleApiKey');
const generateBtn = document.getElementById('generateBtn');
const generateWithAIBtn = document.getElementById('generateWithAI');
const outputSection = document.getElementById('outputSection');
const outputText = document.getElementById('outputText');
const copyBtn = document.getElementById('copyBtn');
const regenerateBtn = document.getElementById('regenerateBtn');
const advancedToggle = document.getElementById('advancedToggle');
const advancedContent = document.getElementById('advancedContent');
const loadingOverlay = document.getElementById('loadingOverlay');
const toast = document.getElementById('toast');
const toastMessage = document.getElementById('toastMessage');

// ===== Toggle API Key Visibility =====
toggleApiKeyBtn.addEventListener('click', () => {
    const isPassword = apiKeyInput.type === 'password';
    apiKeyInput.type = isPassword ? 'text' : 'password';
    toggleApiKeyBtn.querySelector('i').className = isPassword ? 'ri-eye-line' : 'ri-eye-off-line';
});

// ===== Advanced Section Toggle =====
advancedToggle.addEventListener('click', () => {
    advancedToggle.classList.toggle('active');
    advancedContent.classList.toggle('open');
});

// ===== Show Toast =====
function showToast(message, type = 'success') {
    toastMessage.textContent = message;
    toast.style.borderColor = type === 'success' ? 'var(--success)' : 'var(--error)';
    toast.querySelector('i').className = type === 'success' ? 'ri-check-line' : 'ri-error-warning-line';
    toast.style.color = type === 'success' ? 'var(--success)' : 'var(--error)';
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 3000);
}

// ===== Gather Form Data =====
function getFormData() {
    return {
        imageType: document.querySelector('input[name="imageType"]:checked')?.value || 'poster',
        aspectRatio: document.querySelector('input[name="aspectRatio"]:checked')?.value || '1:1',
        style: document.getElementById('styleSelect').value,
        colorMood: document.getElementById('colorMood').value,
        promptLanguage: document.getElementById('promptLanguage').value,
        title: document.getElementById('title').value.trim(),
        subtitle: document.getElementById('subtitle').value.trim(),
        description: document.getElementById('description').value.trim(),
        targetAudience: document.getElementById('targetAudience').value.trim(),
        additionalElements: document.getElementById('additionalElements').value.trim(),
        textPlacement: document.getElementById('textPlacement').value,
        backgroundType: document.getElementById('backgroundType').value,
        quality: document.getElementById('quality').value,
        negativePrompt: document.getElementById('negativePrompt').value.trim(),
    };
}

// ===== Style Mapping =====
const styleMap = {
    'modern-minimalist': 'modern minimalist design, clean lines, ample white space, simple geometry',
    'flat-design': 'flat design style, bold colors, no shadows, simple shapes, 2D illustration',
    '3d-render': '3D rendered, realistic lighting, depth of field, volumetric, octane render quality',
    'isometric': 'isometric perspective, 3D isometric illustration, clean edges, geometric',
    'watercolor': 'watercolor painting style, soft edges, artistic brush strokes, fluid colors',
    'retro-vintage': 'retro vintage style, worn texture, muted colors, old-school typography, nostalgic',
    'cyberpunk': 'cyberpunk aesthetic, neon lights, futuristic, high-tech, dark atmosphere with glowing elements',
    'neon-glow': 'neon glow effect, bright luminescent colors, dark background, light trails, electric',
    'hand-drawn': 'hand-drawn illustration style, sketch-like, artistic, organic lines, doodle aesthetic',
    'photorealistic': 'photorealistic, ultra-realistic, studio photography quality, professional lighting',
    'gradient-mesh': 'gradient mesh design, smooth color transitions, modern abstract gradients, fluid shapes',
    'paper-cut': 'paper cut art style, layered paper effect, shadows between layers, craft aesthetic',
    'line-art': 'line art style, clean outlines, minimal fill, elegant strokes, vector illustration',
    'pop-art': 'pop art style, bold outlines, Ben-Day dots, vibrant contrasting colors, comic-inspired',
    'japanese-anime': 'Japanese anime style, cel-shaded, vibrant colors, dynamic composition, manga-inspired',
};

// ===== Color Mood Mapping =====
const colorMoodMap = {
    'vibrant': 'vibrant and energetic color palette, saturated colors, high contrast',
    'pastel': 'soft pastel color palette, gentle tones, light and airy',
    'dark-moody': 'dark and moody atmosphere, deep shadows, dramatic contrast',
    'warm': 'warm color tones, oranges, reds, and yellows, cozy feeling',
    'cool': 'cool color tones, blues, teals, and purples, calm atmosphere',
    'monochrome': 'monochromatic color scheme, single color variations, elegant simplicity',
    'neon': 'neon color palette, bright fluorescent colors, electric and bold',
    'earth-tones': 'earth tone colors, natural browns, greens, and beiges, organic feel',
    'gradient': 'beautiful color gradients, smooth transitions, modern and fresh',
    'black-gold': 'black and gold color scheme, luxurious, premium, elegant',
};

// ===== Quality Mapping =====
const qualityMap = {
    'ultra-detailed': 'ultra-detailed, 4K resolution, intricate details, sharp focus, masterpiece quality',
    'high-quality': 'high quality, detailed, professional, well-crafted',
    'standard': 'clean and clear, well-composed',
};

// ===== Image Type Mapping =====
const imageTypeMap = {
    'poster': 'promotional poster design',
    'infographic': 'informational infographic with data visualization and organized layout',
    'social-media': 'social media post design optimized for engagement',
    'banner': 'web banner design, horizontal layout',
    'presentation': 'presentation slide design, professional layout',
    'thumbnail': 'eye-catching thumbnail design for video content',
};

// ===== Generate Prompt (Local) =====
function generatePromptLocal() {
    const data = getFormData();

    if (!data.title) {
        showToast('กรุณาใส่หัวข้อหลัก', 'error');
        document.getElementById('title').focus();
        return null;
    }

    const parts = [];

    // Core description
    parts.push(`Create a ${imageTypeMap[data.imageType] || data.imageType}`);
    parts.push(`with aspect ratio ${data.aspectRatio}`);

    // Title and content
    parts.push(`featuring the title text "${data.title}"`);
    if (data.subtitle) {
        parts.push(`with subtitle "${data.subtitle}"`);
    }

    // Style
    parts.push(`. Style: ${styleMap[data.style] || data.style}`);

    // Color mood
    parts.push(`. Color palette: ${colorMoodMap[data.colorMood] || data.colorMood}`);

    // Background
    parts.push(`. Background: ${data.backgroundType} style`);

    // Text placement
    parts.push(`. Text placement: ${data.textPlacement}`);

    // Description / content details
    if (data.description) {
        parts.push(`. Content details: ${data.description}`);
    }

    // Target audience
    if (data.targetAudience) {
        parts.push(`. Designed for: ${data.targetAudience}`);
    }

    // Additional elements
    if (data.additionalElements) {
        parts.push(`. Include elements: ${data.additionalElements}`);
    }

    // Quality
    parts.push(`. Quality: ${qualityMap[data.quality] || data.quality}`);

    // Negative prompt
    if (data.negativePrompt) {
        parts.push(`. Avoid: ${data.negativePrompt}`);
    }

    // Final touches for Nanobanana
    parts.push('. Professional graphic design, print-ready quality, visually appealing composition');

    return parts.join(' ');
}

// ===== Generate with Gemini AI =====
async function generatePromptWithAI() {
    const apiKey = apiKeyInput.value.trim();
    if (!apiKey) {
        showToast('กรุณาใส่ Gemini API Key ก่อน', 'error');
        apiKeyInput.focus();
        return null;
    }

    const data = getFormData();
    if (!data.title) {
        showToast('กรุณาใส่หัวข้อหลัก', 'error');
        document.getElementById('title').focus();
        return null;
    }

    const systemPrompt = `You are an expert image prompt engineer specializing in creating detailed, high-quality prompts for AI image generation tools (specifically Nanobanana). Your prompts should be specific, descriptive, and optimized for generating stunning visual designs.

Rules:
1. Create a single, comprehensive prompt paragraph
2. Be specific about visual elements, composition, lighting, and style
3. Include technical details that help AI image generators produce better results
4. The prompt should be ready to copy-paste directly into Nanobanana
5. Focus on visual description, not instructions
6. Output the prompt in ${data.promptLanguage === 'thai' ? 'Thai language' : 'English language'}`;

    const userMessage = `Create an optimized image generation prompt for Nanobanana with these specifications:

- Image Type: ${data.imageType}
- Aspect Ratio: ${data.aspectRatio}
- Style: ${data.style}
- Color Mood: ${data.colorMood}
- Title Text: "${data.title}"
${data.subtitle ? `- Subtitle: "${data.subtitle}"` : ''}
${data.description ? `- Content/Description: ${data.description}` : ''}
${data.targetAudience ? `- Target Audience: ${data.targetAudience}` : ''}
${data.additionalElements ? `- Additional Elements: ${data.additionalElements}` : ''}
- Text Placement: ${data.textPlacement}
- Background: ${data.backgroundType}
- Quality Level: ${data.quality}
${data.negativePrompt ? `- Things to Avoid: ${data.negativePrompt}` : ''}

Generate a detailed, optimized prompt that will produce a professional, visually stunning result when used with Nanobanana image generator. The prompt should be a single paragraph, ready to use directly.`;

    // Show loading
    loadingOverlay.classList.add('active');

    try {
        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                contents: [{
                    parts: [{ text: userMessage }]
                }],
                systemInstruction: {
                    parts: [{ text: systemPrompt }]
                },
                generationConfig: {
                    temperature: 0.8,
                    topP: 0.95,
                    topK: 40,
                    maxOutputTokens: 1024,
                }
            })
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.error?.message || `API Error: ${response.status}`);
        }

        const result = await response.json();
        const generatedText = result.candidates?.[0]?.content?.parts?.[0]?.text;

        if (!generatedText) {
            throw new Error('ไม่สามารถสร้าง prompt ได้ กรุณาลองใหม่');
        }

        return generatedText.trim();

    } catch (error) {
        showToast(`Error: ${error.message}`, 'error');
        return null;
    } finally {
        loadingOverlay.classList.remove('active');
    }
}

// ===== Display Output =====
function displayOutput(prompt) {
    if (!prompt) return;
    outputText.textContent = prompt;
    outputSection.style.display = 'block';
    outputSection.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

// ===== Event Listeners =====
generateBtn.addEventListener('click', () => {
    const prompt = generatePromptLocal();
    displayOutput(prompt);
});

generateWithAIBtn.addEventListener('click', async () => {
    const prompt = await generatePromptWithAI();
    displayOutput(prompt);
});

copyBtn.addEventListener('click', () => {
    const text = outputText.textContent;
    if (!text) return;

    navigator.clipboard.writeText(text).then(() => {
        showToast('Copied to clipboard!');
    }).catch(() => {
        // Fallback
        const textarea = document.createElement('textarea');
        textarea.value = text;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
        showToast('Copied to clipboard!');
    });
});

regenerateBtn.addEventListener('click', async () => {
    const apiKey = apiKeyInput.value.trim();
    if (apiKey) {
        const prompt = await generatePromptWithAI();
        displayOutput(prompt);
    } else {
        const prompt = generatePromptLocal();
        displayOutput(prompt);
    }
});

// ===== Save API Key to Local Storage =====
apiKeyInput.addEventListener('change', () => {
    const key = apiKeyInput.value.trim();
    if (key) {
        localStorage.setItem('gemini_api_key', key);
    }
});

// ===== Load API Key from Local Storage =====
window.addEventListener('DOMContentLoaded', () => {
    const savedKey = localStorage.getItem('gemini_api_key');
    if (savedKey) {
        apiKeyInput.value = savedKey;
    }
});
