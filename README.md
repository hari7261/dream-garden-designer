# 🌿 Dream Garden Designer

An AI-powered garden design application that transforms your garden photos into beautiful landscape designs using Google's Gemini AI. Upload a photo of your garden, describe your vision, or choose from preset styles to generate stunning redesigns instantly.

## ✨ Features

- **AI-Powered Design**: Leverages Google Gemini's advanced image generation capabilities
- **Custom Prompts**: Describe your dream garden in natural language
- **Style Presets**: Quick access to popular garden styles (Modern, Cottage, Tropical, Japanese, Mediterranean, etc.)
- **Multiple Variations**: Generate and compare different design options
- **History Management**: Keep track of all your generated designs
- **Download & Share**: Save your favorite designs locally
- **Responsive Design**: Works seamlessly on desktop and mobile devices

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Google Gemini API Key ([Get one here](https://ai.google.dev/))

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/dream-garden-designer.git
   cd dream-garden-designer
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   
   Create a `.env` file in the root directory:
   ```bash
   GEMINI_API_KEY=your_gemini_api_key_here
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   
   Navigate to `http://localhost:5173`

## 🎨 How to Use

1. **Upload Your Garden Photo**: Click the upload area or drag and drop an image
2. **Choose a Style**: Select from preset styles or write a custom prompt
3. **Generate Design**: Click "Generate Design" and wait for AI magic
4. **Explore Options**: Generate multiple variations to find your perfect design
5. **Download**: Save your favorite designs to your device

## 🏗️ Built With

- **React 19** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Google Gemini AI** - AI image generation
- **Lucide React** - Icon library
- **Tailwind CSS** - Styling (via utility classes)

## 📁 Project Structure

```
dream-garden-designer/
├── components/
│   ├── Header.tsx           # App header with title
│   ├── ImageUpload.tsx      # Image upload component
│   └── LoadingOverlay.tsx   # Loading state UI
├── services/
│   └── geminiService.ts     # Gemini AI integration
├── App.tsx                  # Main app component
├── types.ts                 # TypeScript type definitions
├── index.tsx                # App entry point
├── vite.config.ts           # Vite configuration
└── package.json             # Dependencies
```

## 🔧 Configuration

The app uses Vite for bundling and includes environment variable support. Configure your API key in the `.env` file:

```env
GEMINI_API_KEY=your_api_key_here
```

## 🛠️ Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## 🔐 Security Notes

- Never commit your `.env` file or API keys to version control
- The `.gitignore` file is configured to exclude sensitive files
- Use environment variables for all API keys and secrets

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- Google Gemini AI for powerful image generation capabilities
- React and Vite communities for excellent tooling
- Lucide for beautiful icons

## 📧 Contact

For questions or feedback, please open an issue on GitHub.

---

**Note**: This application requires a valid Google Gemini API key to function. The API usage is subject to Google's pricing and rate limits.