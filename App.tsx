import React, { useState, useRef, useEffect } from 'react';
import Header from './components/Header';
import ImageUpload from './components/ImageUpload';
import LoadingOverlay from './components/LoadingOverlay';
import { editGardenImage } from './services/geminiService';
import { GeneratedImage } from './types';
import { 
  Wand2, 
  Undo2, 
  Download, 
  Trash2, 
  Sparkles, 
  Flower2, 
  Trees, 
  Armchair, 
  Palette,
  LayoutGrid,
  Waves,
  Palmtree
} from 'lucide-react';

const STYLE_PRESETS = [
  {
    id: 'modern',
    name: 'Modern',
    prompt: "Redesign this garden in a modern minimalist style with clean lines, concrete pavers, and architectural plants.",
    icon: <LayoutGrid size={24} />
  },
  {
    id: 'cottage',
    name: 'Cottage',
    prompt: "Transform this into a cozy English cottage garden with overflowing flower beds, climbing roses, and rustic stone paths.",
    icon: <Flower2 size={24} />
  },
  {
    id: 'zen',
    name: 'Zen',
    prompt: "Convert this space into a peaceful Japanese Zen garden with raked gravel, mossy rocks, maples, and a water feature.",
    icon: <Waves size={24} />
  },
  {
    id: 'tropical',
    name: 'Tropical',
    prompt: "Create a lush tropical garden paradise with large-leafed plants, palms, vibrant exotic flowers, and a tiki vibe.",
    icon: <Palmtree size={24} />
  }
];

const SUGGESTED_PROMPTS = [
  { icon: <Flower2 size={14} />, text: "Add a flower bed with colorful tulips" },
  { icon: <Trees size={14} />, text: "Add a large Japanese Maple tree" },
  { icon: <Armchair size={14} />, text: "Add modern patio furniture" },
  { icon: <Sparkles size={14} />, text: "Make it look like a magical fairy garden" },
  { icon: <Palette size={14} />, text: "Change the style to Zen Garden" },
];

const App: React.FC = () => {
  // State
  const [originalImage, setOriginalImage] = useState<string | null>(null);
  const [currentImage, setCurrentImage] = useState<string | null>(null);
  const [prompt, setPrompt] = useState<string>("");
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [history, setHistory] = useState<GeneratedImage[]>([]);

  // Scrolling ref for result
  const resultRef = useRef<HTMLDivElement>(null);

  // Handlers
  const handleImageSelect = (base64: string) => {
    setOriginalImage(base64);
    setCurrentImage(base64);
    setHistory([]);
    setPrompt("");
    setError(null);
  };

  const handleGenerate = async () => {
    if (!currentImage || !prompt.trim()) return;

    setIsGenerating(true);
    setError(null);

    try {
      // Use currentImage as base. This allows iterative editing.
      // If users want to go back to original, they can reset.
      const generatedBase64 = await editGardenImage(currentImage, prompt);
      
      const newImageEntry: GeneratedImage = {
        id: Date.now().toString(),
        url: generatedBase64,
        prompt: prompt,
        timestamp: Date.now(),
      };

      setHistory(prev => [...prev, newImageEntry]);
      setCurrentImage(generatedBase64);
      setPrompt(""); // Clear prompt after success
      
      // Scroll to result
      setTimeout(() => {
        resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 100);

    } catch (err: any) {
      console.error(err);
      // Use the error message from the service if available (e.g. model refusal text)
      // Clean up any potential "Error:" prefixes if they somehow persist
      const message = err.message?.replace(/^Error:\s*/i, '') || "Failed to generate image. Please try a different prompt or image.";
      setError(message);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleReset = () => {
    setCurrentImage(originalImage);
    setPrompt("");
    setHistory([]); // Optional: clear history on reset? Or keep it? Let's clear for "Start Over" feel logic, but keep if just undoing.
    // Actually let's implement undo to last step instead of full reset if history exists.
  };

  const handleUndo = () => {
    if (history.length === 0) {
        // If no history but modified (shouldn't happen with logic below), go back to original
        setCurrentImage(originalImage);
        return;
    }
    
    // Remove last history item
    const newHistory = [...history];
    newHistory.pop();
    setHistory(newHistory);

    // Set current image to the new last item, or original if empty
    if (newHistory.length > 0) {
        setCurrentImage(newHistory[newHistory.length - 1].url);
    } else {
        setCurrentImage(originalImage);
    }
  };

  const downloadImage = () => {
    if (!currentImage) return;
    const link = document.createElement('a');
    link.href = currentImage;
    link.download = `garden-design-${Date.now()}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-20 font-sans">
      <Header />

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Intro Section */}
        {!originalImage && (
          <div className="text-center mb-12 max-w-2xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
              Design Your Dream <span className="text-garden-600">Garden</span>
            </h2>
            <p className="text-lg text-slate-600 mb-8">
              Upload a photo of your current yard, patio, or balcony, and use AI to visualize new plants, layouts, and styles instantly.
            </p>
            <div className="max-w-md mx-auto">
               <ImageUpload onImageSelect={handleImageSelect} />
            </div>
            
            <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-6">
                {[
                    { title: "Upload", desc: "Take a photo of your space" },
                    { title: "Describe", desc: "Tell AI what you want to change" },
                    { title: "Visualize", desc: "See your new garden instantly" }
                ].map((step, idx) => (
                    <div key={idx} className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
                        <div className="w-8 h-8 bg-garden-100 text-garden-700 rounded-full flex items-center justify-center font-bold mx-auto mb-3">
                            {idx + 1}
                        </div>
                        <h3 className="font-semibold text-slate-900">{step.title}</h3>
                        <p className="text-slate-500 text-sm">{step.desc}</p>
                    </div>
                ))}
            </div>
          </div>
        )}

        {/* Workspace Section */}
        {originalImage && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* Left Column: Controls & History */}
            <div className="lg:col-span-5 flex flex-col gap-6 order-2 lg:order-1">
              
              {/* Prompt Input Box */}
              <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 sticky top-24">
                <h3 className="text-lg font-semibold text-slate-900 mb-4 flex items-center gap-2">
                  <Wand2 className="w-5 h-5 text-garden-600" />
                  Edit your Garden
                </h3>
                
                {/* Style Presets */}
                <div className="mb-6">
                  <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">
                    Choose a Style
                  </label>
                  <div className="grid grid-cols-4 gap-2">
                    {STYLE_PRESETS.map((style) => (
                      <button
                        key={style.id}
                        onClick={() => setPrompt(style.prompt)}
                        disabled={isGenerating}
                        className="flex flex-col items-center justify-center gap-2 p-2.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-white hover:border-garden-500 hover:shadow-md hover:-translate-y-0.5 transition-all group disabled:opacity-50 disabled:cursor-not-allowed"
                        title={style.name}
                      >
                        <div className="text-slate-500 group-hover:text-garden-600 transition-colors">
                            {style.icon}
                        </div>
                        <span className="text-[10px] font-bold text-slate-600 group-hover:text-slate-900 uppercase tracking-tight">{style.name}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
                      Or Describe Custom Changes
                    </label>
                    <textarea
                      value={prompt}
                      onChange={(e) => setPrompt(e.target.value)}
                      placeholder="e.g., Add a stone pathway, plant rose bushes along the fence, remove the trash can..."
                      className="w-full p-4 rounded-xl border border-slate-200 focus:ring-2 focus:ring-garden-500 focus:border-transparent outline-none resize-none h-28 text-slate-700 bg-slate-50 text-sm"
                      disabled={isGenerating}
                    />
                  </div>

                  {/* Chips */}
                  <div className="flex flex-wrap gap-2">
                    {SUGGESTED_PROMPTS.map((suggestion, idx) => (
                      <button
                        key={idx}
                        onClick={() => setPrompt(suggestion.text)}
                        className="text-xs flex items-center gap-1.5 bg-white border border-slate-200 text-slate-600 hover:border-garden-300 hover:text-garden-700 hover:bg-garden-50 px-3 py-1.5 rounded-full transition-all"
                        disabled={isGenerating}
                      >
                        {suggestion.icon}
                        {suggestion.text.split(' ').slice(0, 3).join(' ')}...
                      </button>
                    ))}
                  </div>

                  {error && (
                    <div className="p-4 bg-orange-50 border border-orange-100 text-orange-800 text-sm rounded-lg">
                      <p className="font-medium mb-1">Feedback from Designer:</p>
                      {error}
                    </div>
                  )}

                  <button
                    onClick={handleGenerate}
                    disabled={!prompt.trim() || isGenerating}
                    className={`w-full py-3 px-4 rounded-xl font-semibold text-white shadow-md transition-all transform hover:scale-[1.01] active:scale-[0.98] flex items-center justify-center gap-2
                      ${!prompt.trim() || isGenerating 
                        ? 'bg-slate-300 cursor-not-allowed shadow-none' 
                        : 'bg-gradient-to-r from-garden-600 to-garden-500 hover:from-garden-700 hover:to-garden-600'
                      }`}
                  >
                    {isGenerating ? (
                       <>Generating...</>
                    ) : (
                       <><Sparkles className="w-5 h-5" /> Generate Design</>
                    )}
                  </button>
                </div>
              </div>

               {/* Mini History List */}
               {history.length > 0 && (
                 <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
                    <h4 className="text-sm font-semibold text-slate-900 mb-4 uppercase tracking-wider">Edit History</h4>
                    <div className="space-y-4">
                        <div 
                            onClick={() => {
                                setCurrentImage(originalImage);
                                setHistory([]); // Resetting goes back to start
                            }}
                            className={`flex items-center gap-3 p-2 rounded-lg cursor-pointer hover:bg-slate-50 ${currentImage === originalImage ? 'ring-2 ring-garden-500 bg-garden-50' : ''}`}
                        >
                            <div className="w-12 h-12 rounded bg-slate-200 overflow-hidden flex-shrink-0">
                                <img src={originalImage || ''} alt="Original" className="w-full h-full object-cover" />
                            </div>
                            <div className="flex-1">
                                <p className="text-sm font-medium text-slate-900">Original Photo</p>
                                <p className="text-xs text-slate-500">Starting point</p>
                            </div>
                        </div>

                        {history.map((item, idx) => (
                            <div 
                                key={item.id}
                                onClick={() => {
                                    // In a real app, we might support jumping back to a state.
                                    // For now, visually showing history is nice.
                                    // Since we chain edits, jumping back is complex without branching.
                                    // Let's just allow viewing.
                                }}
                                className="flex items-center gap-3 p-2 rounded-lg border border-transparent"
                            >
                                <div className="w-12 h-12 rounded bg-slate-200 overflow-hidden flex-shrink-0">
                                    <img src={item.url} alt="Edit" className="w-full h-full object-cover" />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <p className="text-sm font-medium text-slate-900 truncate">{item.prompt}</p>
                                    <p className="text-xs text-slate-500">Step {idx + 1}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                 </div>
               )}
            </div>

            {/* Right Column: Image Display */}
            <div className="lg:col-span-7 order-1 lg:order-2">
              <div className="bg-white rounded-2xl shadow-2xl border-4 border-slate-600 overflow-hidden relative" ref={resultRef}>
                
                {/* Toolbar */}
                <div className="bg-white border-b border-slate-100 p-3 flex justify-between items-center">
                    <div className="flex gap-2">
                        <button 
                            onClick={handleUndo}
                            disabled={history.length === 0 || isGenerating}
                            className="p-2 text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors disabled:opacity-30"
                            title="Undo last edit"
                        >
                            <Undo2 className="w-5 h-5" />
                        </button>
                        <button 
                             onClick={() => {
                                setOriginalImage(null);
                                setCurrentImage(null);
                                setHistory([]);
                                setPrompt("");
                             }}
                             className="p-2 text-slate-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                             title="Start Over"
                        >
                             <Trash2 className="w-5 h-5" />
                        </button>
                    </div>
                    <div className="flex gap-2">
                        <button 
                            onClick={downloadImage}
                            className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-100 rounded-lg transition-colors"
                        >
                            <Download className="w-4 h-4" />
                            Save Image
                        </button>
                    </div>
                </div>

                {/* Image Container */}
                <div className="relative aspect-square md:aspect-[4/3] bg-slate-100 w-full">
                  {currentImage && (
                    <img 
                      src={currentImage} 
                      alt="Garden Design" 
                      className="w-full h-full object-contain"
                    />
                  )}
                  
                  {isGenerating && <LoadingOverlay />}
                </div>
              </div>

              <p className="mt-4 text-center text-slate-400 text-sm">
                 AI generated images may vary. Use specific prompts for better results.
              </p>
            </div>

          </div>
        )}
      </main>
    </div>
  );
};

export default App;