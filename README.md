# PromptCraft - AI Image Prompt Generator

A modern web application for generating optimized image prompts for **Nanobanana** AI image generator. Powered by Google Gemini AI.

![PromptCraft](https://img.shields.io/badge/PromptCraft-AI%20Prompt%20Generator-6366f1?style=for-the-badge)

## Features

- **Gemini AI Integration** - Use Google Gemini API to generate high-quality, optimized prompts
- **Local Generation** - Generate prompts without API key using built-in templates
- **Multiple Image Types** - Poster, Infographic, Social Media, Banner, Presentation, Thumbnail
- **Aspect Ratios** - 1:1, 16:9, 9:16, 4:3, 3:4, 21:9
- **15 Art Styles** - Modern Minimalist, 3D Render, Cyberpunk, Anime, Watercolor, and more
- **10 Color Moods** - Vibrant, Pastel, Dark & Moody, Neon, Earth Tones, etc.
- **Bilingual Output** - Generate prompts in English or Thai
- **Advanced Options** - Text placement, background type, quality level, negative prompts
- **One-Click Copy** - Copy generated prompt to clipboard instantly
- **Responsive Design** - Works on desktop, tablet, and mobile
- **API Key Storage** - Saves your API key locally for convenience

## Getting Started

### Option 1: Open Directly
Simply open `index.html` in your web browser. No server or build tools required!

### Option 2: Use a Local Server
```bash
# Python
python3 -m http.server 8080

# Node.js
npx serve .
```

Then visit `http://localhost:8080`

## Usage

1. **(Optional)** Enter your Gemini API Key for AI-powered prompt generation
2. Select your desired **image type** (Poster, Infographic, etc.)
3. Choose an **aspect ratio** for your image
4. Pick a **style** and **color mood**
5. Fill in your **content** (title, subtitle, description)
6. Click **"Generate Prompt"** for local generation or **"Generate with Gemini AI"** for AI-powered results
7. **Copy** the generated prompt and paste it into Nanobanana

## Tech Stack

- Pure HTML5, CSS3, and JavaScript (no frameworks)
- Google Gemini 2.0 Flash API
- Remix Icon for icons
- Inter font from Google Fonts
- Glass-morphism UI with dark theme

## Getting a Gemini API Key

1. Go to [Google AI Studio](https://aistudio.google.com/apikey)
2. Sign in with your Google account
3. Click "Create API Key"
4. Copy the key and paste it into PromptCraft

## License

MIT License - feel free to use, modify, and distribute.
