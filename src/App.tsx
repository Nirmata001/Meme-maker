/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import * as fabric from 'fabric';
import { 
  Trash2,
  Undo2,
  Redo2,
  Download, 
  Upload, 
  Type, 
  Image as ImageIcon, 
  CaseSensitive,
  X,
  ChevronDown,
  Briefcase,
  Paintbrush,
  LayoutGrid,
  Eraser,
  Play,
  Pause,
  Volume2,
  VolumeX,
  SkipForward,
  Music
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const DEFAULT_MEMES = [
  { id: 'meme_bird', name: 'Bird', url: '/bird.webp' },
  { id: 'meme1', name: 'Meme 1', url: '/Gemini_Generated_Image_qxgyzhqxgyzhqxgy.png' },
  { id: 'meme2', name: 'Meme 2', url: '/new10kmeme4.jpg' },
  { id: 'meme3', name: 'Meme 3', url: '/new10kmeme8.jpg' },
  { id: 'meme4', name: 'Meme 4', url: '/new10kmeme6.jpg' },
  { id: 'meme5', name: 'Meme 5', url: '/new10kmeme5.jpg' },
  { id: 'meme6', name: 'Meme 6', url: '/new10kmeme7.jpg' },
  { id: 'meme7', name: 'Meme 7', url: '/new10kmeme1.jpg' },
  { id: 'meme8', name: 'Meme 8', url: '/new10kmeme2.jpg' },
  { id: 'meme9', name: 'Meme 9', url: '/new10kmeme3.jpg' },
  { id: 'meme10', name: 'Meme 10', url: '/10kmeme7_1.jpg' },
  { id: 'meme11', name: 'Meme 11', url: '/1okmeme8_1.jpg' },
  { id: 'meme12', name: 'Meme 12', url: '/10kmeme6_1.jpg' },
];

interface Sticker {
  id: string;
  name: string;
  type: string;
  value?: string;
  url?: string;
}

const DEFAULT_STICKERS: Sticker[] = [
  { id: 'st_cehodent', name: 'CehOdEnT', type: 'image', url: '/CehOdEnT_400x400.jpg' },
  { id: 'st_kvlxtzaq', name: 'KvlxTzAq', type: 'image', url: '/KvlxTzAq_400x400.jpg' },
  { id: 'st_discord_5', name: 'Discord Sticker 5', type: 'image', url: 'https://media.discordapp.net/stickers/1287153399531307078.webp?size=240&quality=lossless' },
  { id: 'st_discord_gif_3', name: 'Animated Sticker 3', type: 'image', url: 'https://media.discordapp.net/stickers/1338152896839024650.gif?size=240' },
  { id: 'st_discord_gif_4', name: 'Animated Sticker 4', type: 'image', url: 'https://media.discordapp.net/stickers/1326237464536289340.gif?size=240' },
  { id: 'st_discord_6', name: 'Discord Sticker 6', type: 'image', url: 'https://media.discordapp.net/stickers/1433916088445304882.webp?size=240&quality=lossless' },
  { id: 'st_discord_7', name: 'Discord Sticker 7', type: 'image', url: 'https://media.discordapp.net/stickers/1411656262613209189.webp?size=240&quality=lossless' },
  { id: 'st_discord_8', name: 'Discord Sticker 8', type: 'image', url: 'https://media.discordapp.net/stickers/1404913412059959559.webp?size=240&quality=lossless' },
  { id: 'st_discord_gif', name: 'Animated Sticker 1', type: 'image', url: 'https://media.discordapp.net/stickers/1286501267241308201.gif?size=240' },
  { id: 'st_discord_1', name: 'Discord Sticker 1', type: 'image', url: 'https://media.discordapp.net/stickers/1286499747640643635.webp?size=240&quality=lossless' },
  { id: 'st_discord_2', name: 'Discord Sticker 2', type: 'image', url: 'https://media.discordapp.net/stickers/1286499895641116776.webp?size=240&quality=lossless' },
  { id: 'st_discord_3', name: 'Discord Sticker 3', type: 'image', url: 'https://media.discordapp.net/stickers/1286500115837747271.webp?size=240&quality=lossless' },
  { id: 'st_discord_4', name: 'Discord Sticker 4', type: 'image', url: 'https://media.discordapp.net/stickers/1286500231260672060.webp?size=240&quality=lossless' },
  { id: 'st_discord_gif_2', name: 'Animated Sticker 2', type: 'image', url: 'https://media.discordapp.net/stickers/1287149368914346144.gif?size=240' },
  { id: 'st_troll', name: 'Trollface', type: 'emoji', value: '👹' },
  { id: 'st_clown', name: 'Clown', type: 'emoji', value: '🤡' },
  { id: 'st_skull', name: 'Skull', type: 'emoji', value: '💀' },
  { id: 'st_fire', name: 'Fire', type: 'emoji', value: '🔥' },
  { id: 'st_hundred', name: '100', type: 'emoji', value: '💯' },
  { id: 'st_cry', name: 'Sobbing', type: 'emoji', value: '😭' },
  { id: 'st_laugh', name: 'Tears of Joy', type: 'emoji', value: '😂' },
  { id: 'st_sunglasses', name: 'Cool Face', type: 'emoji', value: '😎' },
  { id: 'st_heart', name: 'Heart', type: 'emoji', value: '❤️' },
  { id: 'st_sparkles', name: 'Sparkles', type: 'emoji', value: '✨' },
];

const BACKGROUND_TRACKS = [
  { id: 'track4', name: 'Midnight Groove', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3' },
  { id: 'track1', name: 'Chill Lofi Vibes', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3' },
  { id: 'track2', name: 'Retro Sunset', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3' },
  { id: 'track3', name: 'Downtempo Cozy', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3' },
];

const FONTS = ['Impact', 'Arial Black', 'Comic Sans MS', 'Georgia', 'Courier New', 'Verdana', 'Times New Roman'];

export default function App() {
  const [activeTab, setActiveTab] = useState<'background' | 'sticker'>('background');
  const [topText, setTopText] = useState('');
  const [bottomText, setBottomText] = useState('');
  const [textColor, setTextColor] = useState('#FFFFFF');
  const [imageSrc, setImageSrc] = useState(DEFAULT_MEMES[0].url);
  const [fontSize, setFontSize] = useState(40);
  const [fontFamily, setFontFamily] = useState('Arial Black');
  const [showFontSelector, setShowFontSelector] = useState(false);
  const [isDrawingMode, setIsDrawingMode] = useState(false);
  const [brushColor, setBrushColor] = useState('#000000');
  const [brushWidth, setBrushWidth] = useState(5);
  
  const fabricRef = useRef<fabric.Canvas | null>(null);
  const topTextRef = useRef<fabric.IText | null>(null);
  const bottomTextRef = useRef<fabric.IText | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const stickerInputRef = useRef<HTMLInputElement>(null);

  const historyRef = useRef<any[]>([]);
  const redoStackRef = useRef<any[]>([]);
  const isHistoryActionRef = useRef(false);

  const saveTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const stateRef = useRef({ topText, bottomText, imageSrc, textColor, fontSize, fontFamily });

  // Audio Player State & Refs
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(0.5);

  // Setup / Track Change Handling
  useEffect(() => {
    const wasPlaying = isPlaying;
    const audio = new Audio(BACKGROUND_TRACKS[currentTrackIndex].url);
    audio.loop = false;
    audio.volume = isMuted ? 0 : volume;
    audioRef.current = audio;

    if (wasPlaying) {
      audio.play().catch((err) => {
        console.log("Autoplay was blocked or playback errored:", err);
        setIsPlaying(false);
      });
    }

    const handleTrackEnded = () => {
      setCurrentTrackIndex((prevIndex) => (prevIndex + 1) % BACKGROUND_TRACKS.length);
      setIsPlaying(true);
    };

    audio.addEventListener('ended', handleTrackEnded);

    return () => {
      audio.pause();
      audio.removeEventListener('ended', handleTrackEnded);
      audioRef.current = null;
    };
  }, [currentTrackIndex]);

  // Handle Play/Pause toggle
  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch((err) => {
          console.log("Playback failed to start:", err);
          setIsPlaying(false);
        });
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying]);

  // Handle Volume and Mute updates
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume;
    }
  }, [volume, isMuted]);

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  const handleNextTrack = () => {
    setCurrentTrackIndex((prevIndex) => (prevIndex + 1) % BACKGROUND_TRACKS.length);
    setIsPlaying(true);
  };

  const toggleMute = () => {
    setIsMuted(!isMuted);
  };

  useEffect(() => {
    stateRef.current = { topText, bottomText, imageSrc, textColor, fontSize, fontFamily };
  }, [topText, bottomText, imageSrc, textColor, fontSize, fontFamily]);

  const saveHistory = () => {
    if (!fabricRef.current || isHistoryActionRef.current) return;
    
    if (saveTimeoutRef.current) clearTimeout(saveTimeoutRef.current);
    
    saveTimeoutRef.current = setTimeout(() => {
      if (!fabricRef.current) return;
      
      const state = {
        canvas: fabricRef.current.toJSON(),
        ...stateRef.current
      };
      
      const lastState = historyRef.current[historyRef.current.length - 1];
      if (lastState && JSON.stringify(lastState) === JSON.stringify(state)) return;

      historyRef.current.push(state);
      if (historyRef.current.length > 50) historyRef.current.shift();
      redoStackRef.current = [];
    }, 300);
  };

  const undo = async () => {
    const canvas = fabricRef.current;
    if (!canvas || historyRef.current.length <= 1) return;

    isHistoryActionRef.current = true;
    const currentState = historyRef.current.pop();
    redoStackRef.current.push(currentState);
    
    const prevState = historyRef.current[historyRef.current.length - 1];
    
    // Restore states
    setTopText(prevState.topText);
    setBottomText(prevState.bottomText);
    setImageSrc(prevState.imageSrc);
    setTextColor(prevState.textColor);
    setFontSize(prevState.fontSize);
    setFontFamily(prevState.fontFamily);

    await canvas.loadFromJSON(prevState.canvas);
    
    // Re-assign refs for text objects if they exist
    const objects = canvas.getObjects();
    topTextRef.current = (objects.find(obj => obj.type === 'i-text' && (obj.data as any)?.id === 'top-text') as fabric.IText) || null;
    bottomTextRef.current = (objects.find(obj => obj.type === 'i-text' && (obj.data as any)?.id === 'bottom-text') as fabric.IText) || null;
    
    canvas.requestRenderAll();
    setTimeout(() => {
      isHistoryActionRef.current = false;
    }, 100);
  };

  const redo = async () => {
    const canvas = fabricRef.current;
    if (!canvas || redoStackRef.current.length === 0) return;

    isHistoryActionRef.current = true;
    const nextState = redoStackRef.current.pop();
    historyRef.current.push(nextState);

    // Restore states
    setTopText(nextState.topText);
    setBottomText(nextState.bottomText);
    setImageSrc(nextState.imageSrc);
    setTextColor(nextState.textColor);
    setFontSize(nextState.fontSize);
    setFontFamily(nextState.fontFamily);

    await canvas.loadFromJSON(nextState.canvas);
    
    const objects = canvas.getObjects();
    topTextRef.current = (objects.find(obj => obj.type === 'i-text' && (obj.data as any)?.id === 'top-text') as fabric.IText) || null;
    bottomTextRef.current = (objects.find(obj => obj.type === 'i-text' && (obj.data as any)?.id === 'bottom-text') as fabric.IText) || null;

    canvas.requestRenderAll();
    setTimeout(() => {
      isHistoryActionRef.current = false;
    }, 100);
  };

  // Initialize Fabric Canvas
  useEffect(() => {
    const canvas = new fabric.Canvas('meme-canvas', {
      width: 600,
      height: 600,
      backgroundColor: '#E5E4D7',
    });
    fabricRef.current = canvas;

    // Selection listener to sync state with selected object
    canvas.on('selection:created', (e) => {
      const active = e.selected?.[0];
      if (active && active.type === 'i-text') {
        const textObj = active as fabric.IText;
        setFontSize(textObj.fontSize || 40);
        setFontFamily(textObj.fontFamily || 'Arial Black');
        setTextColor(textObj.fill as string || '#FFFFFF');
      }
    });

    canvas.on('selection:updated', (e) => {
      const active = e.selected?.[0];
      if (active && active.type === 'i-text') {
        const textObj = active as fabric.IText;
        setFontSize(textObj.fontSize || 40);
        setFontFamily(textObj.fontFamily || 'Arial Black');
        setTextColor(textObj.fill as string || '#FFFFFF');
      }
    });

    // Initial history save
    saveHistory();

    const handleChange = () => {
      saveHistory();
    };

    canvas.on('object:modified', handleChange);
    canvas.on('text:changed', (e) => {
      const obj = e.target as any;
      if (obj?.data?.id === 'top-text') {
        setTopText(obj.text);
      } else if (obj?.data?.id === 'bottom-text') {
        setBottomText(obj.text);
      }
      saveHistory();
    });
    canvas.on('object:added', (e) => {
      if (!isHistoryActionRef.current) saveHistory();
    });
    canvas.on('object:removed', handleChange);
    
    return () => {
      canvas.off('object:modified', handleChange);
      canvas.off('selection:created');
      canvas.off('selection:updated');
      canvas.dispose();
    };
  }, []);

  // Sync drawing mode and brush settings
  useEffect(() => {
    const canvas = fabricRef.current;
    if (!canvas) return;

    canvas.isDrawingMode = isDrawingMode;
    
    if (isDrawingMode) {
      const brush = new fabric.PencilBrush(canvas);
      brush.color = brushColor;
      brush.width = brushWidth;
      (brush as any).globalCompositeOperation = 'source-over';
      canvas.freeDrawingBrush = brush;
    }
  }, [isDrawingMode, brushColor, brushWidth]);

  // Load background image
  useEffect(() => {
    const canvas = fabricRef.current;
    if (!canvas || isHistoryActionRef.current) return;

    // Use FabricImage.fromURL for Fabric v6+ (or Image.fromURL alias)
    fabric.Image.fromURL(imageSrc, { crossOrigin: 'anonymous' })
      .then((img) => {
        // Calculate scale to cover the 600x600 canvas
        const scaleX = 600 / img.width;
        const scaleY = 600 / img.height;
        const scale = Math.max(scaleX, scaleY);
        
        img.set({
          scaleX: scale,
          scaleY: scale,
          left: 300,
          top: 300,
          originX: 'center',
          originY: 'center',
          selectable: false,
          evented: false,
        });
        
        canvas.backgroundImage = img;
        canvas.requestRenderAll();
        saveHistory();
      })
      .catch(err => {
        console.warn("Background load with CORS failed, retrying without...", err);
        fabric.Image.fromURL(imageSrc)
          .then((img) => {
            const scaleX = 600 / img.width;
            const scaleY = 600 / img.height;
            const scale = Math.max(scaleX, scaleY);
            
            img.set({
              scaleX: scale,
              scaleY: scale,
              left: 300,
              top: 300,
              originX: 'center',
              originY: 'center',
              selectable: false,
              evented: false,
            });
            
            canvas.backgroundImage = img;
            canvas.requestRenderAll();
            saveHistory();
          })
          .catch(e => console.error("Could not load background image:", e));
      });
  }, [imageSrc]);

  // Draggable top text
  useEffect(() => {
    const canvas = fabricRef.current;
    if (!canvas || isHistoryActionRef.current) return;
    
    // Don't overwrite if we are editing on canvas
    if (topTextRef.current && topTextRef.current.isEditing && topTextRef.current.text === topText) return;

    // Update existing top text if it exists
    if (topTextRef.current && canvas.getObjects().includes(topTextRef.current)) {
      if (!topText) {
        canvas.remove(topTextRef.current);
        topTextRef.current = null;
      } else {
        topTextRef.current.set({
          text: topText
        });
      }
      canvas.requestRenderAll();
      return;
    }
    
    if (!topText) return;

    const text = new fabric.IText(topText, {
      left: 300,
      top: 40,
      originX: 'center',
      textAlign: 'center',
      fontSize,
      fontWeight: '900',
      fill: textColor,
      stroke: 'black',
      strokeWidth: 2,
      fontFamily: fontFamily,
      selectable: true,
      hasControls: true,
      lockRotation: false,
      rotatingPointOffset: 40,
      cornerSize: 10,
      cursorColor: '#000000',
      cursorWidth: 3,
      selectionColor: 'rgba(0, 0, 0, 0.3)',
      editingBorderColor: '#ec4899',
      cornerColor: '#38BDF8',
      borderColor: '#38BDF8',
      cornerStrokeColor: '#38BDF8',
      transparentCorners: false,
      data: { id: 'top-text' }
    });

    topTextRef.current = text;
    canvas.add(text);
    canvas.requestRenderAll();
  }, [topText]); // Removed textColor, fontSize, fontFamily from dependencies to prevent unintended resets

  // Draggable bottom text
  useEffect(() => {
    const canvas = fabricRef.current;
    if (!canvas || isHistoryActionRef.current) return;
    
    // Don't overwrite if we are editing on canvas
    if (bottomTextRef.current && bottomTextRef.current.isEditing && bottomTextRef.current.text === bottomText) return;

    // Update existing bottom text if it exists
    if (bottomTextRef.current && canvas.getObjects().includes(bottomTextRef.current)) {
      if (!bottomText) {
        canvas.remove(bottomTextRef.current);
        bottomTextRef.current = null;
      } else {
        bottomTextRef.current.set({
          text: bottomText
        });
      }
      canvas.requestRenderAll();
      return;
    }
    
    if (!bottomText) return;

    const text = new fabric.IText(bottomText, {
      left: 300,
      top: 530,
      originX: 'center',
      textAlign: 'center',
      fontSize,
      fontWeight: '900',
      fill: textColor,
      stroke: 'black',
      strokeWidth: 2,
      fontFamily: fontFamily,
      selectable: true,
      hasControls: true,
      lockRotation: false,
      rotatingPointOffset: 40,
      cornerSize: 10,
      cursorColor: '#000000',
      cursorWidth: 3,
      selectionColor: 'rgba(0, 0, 0, 0.3)',
      editingBorderColor: '#ec4899',
      cornerColor: '#38BDF8',
      borderColor: '#38BDF8',
      cornerStrokeColor: '#38BDF8',
      transparentCorners: false,
      data: { id: 'bottom-text' }
    });

    bottomTextRef.current = text;
    canvas.add(text);
    canvas.requestRenderAll();
  }, [bottomText]); // Removed textColor, fontSize, fontFamily from dependencies to prevent unintended resets

  const deleteSelected = () => {
    const canvas = fabricRef.current;
    if (!canvas) return;
    const active = canvas.getActiveObject();
    if (active) {
      const objId = (active as any).data?.id;
      if (objId === 'top-text') {
        setTopText('');
      } else if (objId === 'bottom-text') {
        setBottomText('');
      }
      canvas.remove(active);
      canvas.discardActiveObject();
      canvas.requestRenderAll();
    }
  };

  const clearCustomObjects = () => {
    const canvas = fabricRef.current;
    if (!canvas) return;

    const objects = [...canvas.getObjects()];
    objects.forEach((obj) => {
      // Remove everything except the primary top and bottom template texts
      if (obj !== topTextRef.current && obj !== bottomTextRef.current) {
        canvas.remove(obj);
      }
    });

    canvas.discardActiveObject();
    canvas.requestRenderAll();
    saveHistory();
  };

  const handleDownload = () => {
    const canvas = fabricRef.current;
    if (!canvas) return;
    const link = document.createElement('a');
    link.download = '10ksquad-meme.png';
    link.href = canvas.toDataURL({ format: 'png', multiplier: 2 });
    link.click();
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) setImageSrc(event.target.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleStickerUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !fabricRef.current) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      const url = event.target?.result as string;
      fabric.Image.fromURL(url, { crossOrigin: 'anonymous' }).then((img) => {
        img.scaleToWidth(150);
        img.set({ 
          left: 200, 
          top: 200, 
          selectable: true, 
          hasControls: true 
        });
        fabricRef.current?.add(img);
        fabricRef.current?.setActiveObject(img);
        fabricRef.current?.requestRenderAll();
      });
    };
    reader.readAsDataURL(file);
  };

  const addExtraText = () => {
    const canvas = fabricRef.current;
    if (!canvas) return;

    const text = new fabric.IText('EDIT ME', {
      left: 300,
      top: 300,
      originX: 'center',
      originY: 'center',
      textAlign: 'center',
      fontSize,
      fontWeight: '900',
      fill: textColor,
      stroke: 'black',
      strokeWidth: 2,
      fontFamily: fontFamily,
      selectable: true,
      hasControls: true,
      lockRotation: false,
      rotatingPointOffset: 40,
      cornerSize: 10,
      cursorColor: '#000000',
      cursorWidth: 3,
      selectionColor: 'rgba(0, 0, 0, 0.3)',
      editingBorderColor: '#ec4899',
      cornerColor: '#38BDF8',
      borderColor: '#38BDF8',
      cornerStrokeColor: '#38BDF8',
      transparentCorners: false,
    });

    canvas.add(text);
    canvas.setActiveObject(text);
    canvas.requestRenderAll();
    saveHistory();
  };

  const addSticker = (sticker: typeof DEFAULT_STICKERS[0]) => {
    const canvas = fabricRef.current;
    if (!canvas) return;

    if (sticker.type === 'emoji' && sticker.value) {
      const text = new fabric.IText(sticker.value, {
        left: canvas.getWidth() / 2 - 40,
        top: canvas.getHeight() / 2 - 40,
        fontSize: 80,
        fontFamily: 'Arial',
        selectable: true,
        hasControls: true,
        borderColor: '#EC4899',
        cornerColor: '#EC4899',
        cornerSize: 10,
        transparentCorners: false,
      });
      canvas.add(text);
      canvas.setActiveObject(text);
      canvas.requestRenderAll();
      saveHistory();
    } else if (sticker.type === 'image' && sticker.url) {
      fabric.Image.fromURL(sticker.url, { crossOrigin: 'anonymous' }).then((img) => {
        img.scaleToWidth(120);
        img.set({ 
          left: canvas.getWidth() / 2 - 60, 
          top: canvas.getHeight() / 2 - 60, 
          selectable: true, 
          hasControls: true,
          borderColor: '#EC4899',
          cornerColor: '#EC4899',
          cornerSize: 10,
          transparentCorners: false,
        });
        canvas.add(img);
        canvas.setActiveObject(img);
        canvas.requestRenderAll();
        saveHistory();
      }).catch((err) => {
        console.error('Error loading sticker image:', err);
      });
    }
  };

  const updateActiveTextProps = (props: Partial<fabric.ITextProps>) => {
    const canvas = fabricRef.current;
    if (!canvas) return;
    const active = canvas.getActiveObject();
    if (active && active.type === 'i-text') {
      active.set(props);
      canvas.requestRenderAll();
      saveHistory();
    }
  };

  const shareToX = () => {
    const text = encodeURIComponent("I just made this meme with the 10k Squad Meme Maker! 🚀\n\n#10ksquad #MemeMaker");
    const url = `https://twitter.com/intent/tweet?text=${text}`;
    window.open(url, '_blank');
  };

  return (
    <div className="min-h-screen chog-bg text-white font-sans selection:bg-pink-500/30 flex flex-col p-4 sm:p-6 lg:p-8">
      {/* Brand Logo and Title */}
      <div className="mb-4 relative z-20 flex-shrink-0 flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center p-1 overflow-hidden shadow-xl shadow-black/20">
             <img src="https://pbs.twimg.com/profile_images/1954851397649711104/evoBVFM0_400x400.jpg" alt="CHOG Logo" />
          </div>
          <h2 className="text-2xl font-black uppercase tracking-tighter text-pink-500 sm:block">
            10k squad meme maker
          </h2>
        </div>

        {/* Playback & Meta Row */}
        <div className="flex flex-wrap items-center gap-3">
          {/* Background Music Player Capsule */}
          <div className="group flex items-center gap-2 px-3 py-1.5 bg-[#122335]/70 rounded-xl text-xs font-bold text-[#9BA9B9] border border-white/5 shadow-lg shadow-black/10 backdrop-blur-sm hover:bg-[#122335]/90 transition-all duration-300 cursor-pointer">
            <div className="flex items-center gap-2 shrink-0">
              <Music className="w-3.5 h-3.5 text-pink-400 animate-pulse shrink-0" />
              <div className="flex flex-col max-w-[100px] sm:max-w-[140px] overflow-hidden">
                <span className="text-[9px] text-white/90 truncate uppercase tracking-widest font-black shrink-0">
                  {BACKGROUND_TRACKS[currentTrackIndex].name}
                </span>
              </div>
            </div>

            {/* EQ Animated audio waves */}
            {isPlaying && (
              <div className="flex items-end gap-[2px] h-3 px-1 shrink-0">
                <div className="w-[2px] bg-pink-500 rounded-full animate-bounce" style={{ height: '60%', animationDuration: '0.6s' }}></div>
                <div className="w-[2px] bg-pink-500 rounded-full animate-bounce" style={{ height: '100%', animationDuration: '0.4s' }}></div>
                <div className="w-[2px] bg-pink-500 rounded-full animate-bounce" style={{ height: '40%', animationDuration: '0.8s' }}></div>
              </div>
            )}

            {/* Control buttons inside dynamic sliding wrapper */}
            <div className="flex items-center gap-1.5 pl-0 group-hover:pl-2 ml-0 group-hover:ml-2 border-l border-transparent group-hover:border-white/10 max-w-0 opacity-0 overflow-hidden pointer-events-none group-hover:max-w-[400px] group-hover:opacity-100 group-hover:pointer-events-auto transition-all duration-500">
              <button
                type="button"
                onClick={togglePlay}
                className="w-5 h-5 rounded-full flex items-center justify-center bg-pink-500/10 hover:bg-pink-500 text-pink-400 hover:text-white transition-colors shrink-0"
                title={isPlaying ? "Pause Music" : "Play Background Music"}
              >
                {isPlaying ? <Pause className="w-2.5 h-2.5" /> : <Play className="w-2.5 h-2.5 ml-[1px]" />}
              </button>
              <button
                type="button"
                onClick={handleNextTrack}
                className="w-5 h-5 rounded-full flex items-center justify-center bg-[#1B2E42] hover:bg-pink-500/20 text-[#9BA9B9] hover:text-white transition-colors shrink-0"
                title="Next Track"
              >
                <SkipForward className="w-2.5 h-2.5" />
              </button>
              <button
                type="button"
                onClick={toggleMute}
                className="w-5 h-5 rounded-full flex items-center justify-center bg-[#1B2E42] hover:bg-pink-500/20 text-[#9BA9B9] hover:text-white transition-colors shrink-0"
                title={isMuted ? "Unmute" : "Mute Music"}
              >
                {isMuted ? <VolumeX className="w-2.5 h-2.5 text-pink-400" /> : <Volume2 className="w-2.5 h-2.5" />}
              </button>
              
              {/* Volume Slider - hidden on tiny screens */}
              <input 
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={volume}
                onChange={(e) => {
                  setVolume(parseFloat(e.target.value));
                  if (isMuted) setIsMuted(false);
                }}
                className="w-12 h-1 accent-pink-500 rounded-lg cursor-pointer hidden sm:block bg-[#1B2E42] shrink-0"
                title="Volume"
              />
            </div>
          </div>

          {/* User detail capsule */}
          <div className="flex items-center gap-3 px-4 py-1.5 bg-[#1B2E42] rounded-xl text-[10px] font-black uppercase tracking-widest text-[#9BA9B9] border border-white/5 text-nowrap">
            <span>built by mikael</span>
            <a 
              href="https://x.com/Michelangelo_0_" 
              target="_blank" 
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              <svg viewBox="0 0 24 24" className="w-3 h-3 fill-current">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.134l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>
          </div>
        </div>
      </div>

      <main className="max-w-6xl w-full mx-auto flex flex-col lg:flex-row gap-12 items-start justify-center relative z-10 flex-1 py-4 px-4">
        
        {/* Left Column: Preview */}
        <div className="flex flex-col items-center min-h-0 w-full lg:w-auto">

          <div className="flex items-start gap-4 w-full flex-1 min-h-0">
            {/* Small vertical tools */}
            <div className="flex flex-col gap-2 pt-2">
              <button 
                onClick={() => fileInputRef.current?.click()}
                className="w-11 h-11 rounded-xl bg-[#1B2E42] flex items-center justify-center text-[#9BA9B9] border border-white/5 hover:text-white transition-all"
                title="Upload Background"
              >
                <Upload className="w-5 h-5" />
              </button>
              <button 
                onClick={addExtraText}
                className="w-11 h-11 rounded-xl bg-[#1B2E42] flex items-center justify-center text-[#9BA9B9] border border-white/5 hover:text-white transition-all"
                title="Add Text"
              >
                <Type className="w-5 h-5" />
              </button>
              <button 
                onClick={() => stickerInputRef.current?.click()}
                className="w-11 h-11 rounded-xl bg-[#1B2E42] flex items-center justify-center text-[#9BA9B9] border border-white/5 hover:text-white transition-all"
                title="Add Sticker"
              >
                <ImageIcon className="w-5 h-5" />
              </button>
              <div className="flex flex-col gap-2 relative">
                <button 
                  onClick={() => {
                    setIsDrawingMode(!isDrawingMode);
                  }}
                  className={`w-11 h-11 rounded-xl flex items-center justify-center border transition-all ${
                    isDrawingMode 
                      ? 'bg-pink-500 text-white border-pink-400 shadow-lg shadow-pink-500/20' 
                      : 'bg-[#1B2E42] text-[#9BA9B9] border-white/5 hover:text-white'
                  }`}
                  title="Paint Brush"
                >
                  <Paintbrush className="w-5 h-5" />
                </button>
                
                <AnimatePresence>
                  {isDrawingMode && (
                    <motion.div 
                      initial={{ opacity: 0, x: 10, scale: 0.95 }}
                      animate={{ opacity: 1, x: 0, scale: 1 }}
                      exit={{ opacity: 0, x: 10, scale: 0.95 }}
                      className="absolute right-[calc(100%+12px)] top-0 z-50 flex flex-col gap-3 p-3 bg-[#1B2E42] rounded-2xl border border-white/10 shadow-2xl min-w-[120px]"
                    >
                      <div className="flex items-center justify-between gap-4">
                        <span className="text-[10px] font-black uppercase tracking-wider text-[#9BA9B9]">Brush Color</span>
                        <div className="relative w-7 h-7 rounded-lg overflow-hidden border border-white/20">
                          <input 
                            type="color" 
                            value={brushColor}
                            onChange={(e) => setBrushColor(e.target.value)}
                            className="absolute -inset-2 w-12 h-12 cursor-pointer"
                          />
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="text-[10px] font-black uppercase tracking-wider text-[#9BA9B9]">
                            Brush Size
                          </span>
                          <span className="text-[10px] text-pink-500 font-mono">{brushWidth}px</span>
                        </div>
                        <input 
                          type="range" 
                          min="1" 
                          max="50" 
                          value={brushWidth}
                          onChange={(e) => setBrushWidth(parseInt(e.target.value))}
                          className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-pink-500"
                        />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
              
              <div className="h-px bg-white/5 my-1" />

              <button 
                onClick={undo}
                className="w-11 h-11 rounded-xl bg-[#1B2E42] flex items-center justify-center text-[#9BA9B9] border border-white/5 hover:text-white transition-all disabled:opacity-30 disabled:cursor-not-allowed"
                title="Undo"
              >
                <Undo2 className="w-5 h-5" />
              </button>
              <button 
                onClick={redo}
                className="w-11 h-11 rounded-xl bg-[#1B2E42] flex items-center justify-center text-[#9BA9B9] border border-white/5 hover:text-white transition-all disabled:opacity-30 disabled:cursor-not-allowed"
                title="Redo"
              >
                <Redo2 className="w-5 h-5" />
              </button>
            </div>

            {/* Canvas Container Area */}
            <div className="flex-1 flex flex-col min-h-0 items-center">
              <div className="flex-1 bg-[#122335] rounded-[2rem] p-4 border border-white/5 shadow-2xl relative overflow-hidden group flex items-center justify-center min-h-0 w-fit">
                 <div className="aspect-square w-full max-w-[420px] max-h-full rounded-[1.5rem] overflow-hidden bg-[#E5E4D7] shadow-inner relative">
                    <canvas 
                      id="meme-canvas"
                      className="max-full"
                    />
                 </div>
              </div>

              {/* Action Buttons below canvas */}
              <div className="flex gap-4 mt-6 flex-shrink-0 w-full">
                 <button 
                  onClick={handleDownload}
                  className="w-12 h-12 rounded-xl bg-pink-500 flex items-center justify-center text-white shadow-lg shadow-pink-500/20 active:scale-90 transition-all"
                  title="Download Meme"
                 >
                    <Download className="w-5 h-5" />
                 </button>
                 <button 
                  onClick={deleteSelected}
                  className="w-12 h-12 rounded-xl bg-[#1B2E42] flex items-center justify-center text-red-400 border border-white/5 hover:bg-red-500/10 transition-all"
                  title="Delete Selected"
                 >
                    <Trash2 className="w-5 h-5" />
                 </button>
                 <button 
                  onClick={clearCustomObjects}
                  className="w-12 h-12 rounded-xl bg-[#1B2E42] flex items-center justify-center text-amber-400 border border-white/5 hover:bg-amber-500/10 transition-all"
                  title="Clear All Customs (Stickers, Texts, Drawings)"
                 >
                    <X className="w-5 h-5" />
                 </button>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Controls */}
        <div className="flex-1 flex flex-col w-full lg:max-w-[520px] gap-8">
          
          {/* Background & Sticker Selection */}
          <section className="flex-shrink-0 order-2 lg:order-1">
            <div className="flex items-center justify-between mb-3 border-b border-white/[0.04] pb-2">
              <div className="flex items-center gap-4 relative">
                <button
                  type="button"
                  id="tab-background"
                  onClick={() => setActiveTab('background')}
                  className={`text-[10px] font-black uppercase tracking-[0.2em] transition-all relative pb-2 ${
                    activeTab === 'background' ? 'text-white' : 'text-[#9BA9B9] hover:text-white/80'
                  }`}
                >
                  Select Background
                  {activeTab === 'background' && (
                    <motion.div 
                      layoutId="tab-underline"
                      className="absolute bottom-0 left-0 right-0 h-[2px] bg-pink-500 rounded-full"
                    />
                  )}
                </button>
                <button
                  type="button"
                  id="tab-sticker"
                  onClick={() => setActiveTab('sticker')}
                  className={`text-[10px] font-black uppercase tracking-[0.2em] transition-all relative pb-2 ${
                    activeTab === 'sticker' ? 'text-white' : 'text-[#9BA9B9] hover:text-white/80'
                  }`}
                >
                  Select Sticker
                  {activeTab === 'sticker' && (
                    <motion.div 
                      layoutId="tab-underline"
                      className="absolute bottom-0 left-0 right-0 h-[2px] bg-pink-500 rounded-full"
                    />
                  )}
                </button>
              </div>


              <input type="file" ref={fileInputRef} onChange={handleImageUpload} className="hidden" accept="image/*" />
              <input type="file" ref={stickerInputRef} onChange={handleStickerUpload} className="hidden" accept="image/*" />
            </div>

            <div className="bg-[#122335]/50 p-3 rounded-2xl border border-white/5 overflow-y-auto h-[180px] sm:h-[220px] custom-scrollbar pr-2">
              <AnimatePresence mode="wait">
                {activeTab === 'background' ? (
                  <motion.div
                    key="background-grid"
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -5 }}
                    transition={{ duration: 0.15 }}
                    className="grid grid-cols-4 sm:grid-cols-5 md:grid-cols-6 gap-2"
                  >
                    {DEFAULT_MEMES.map((meme) => (
                      <button
                        key={meme.id}
                        type="button"
                        onClick={() => setImageSrc(meme.url)}
                        className={`aspect-square rounded-xl overflow-hidden border-2 transition-all relative ${imageSrc === meme.url ? 'border-pink-500 scale-105' : 'border-[#1B2E42] hover:border-white/20'}`}
                      >
                        <img src={meme.url} alt={meme.name} className="w-full h-full object-cover" />
                      </button>
                    ))}
                  </motion.div>
                ) : (
                  <motion.div
                    key="sticker-grid"
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -5 }}
                    transition={{ duration: 0.15 }}
                    className="grid grid-cols-4 sm:grid-cols-5 md:grid-cols-6 gap-2"
                  >
                    {DEFAULT_STICKERS.map((sticker) => (
                      <button
                        key={sticker.id}
                        type="button"
                        onClick={() => addSticker(sticker)}
                        className="aspect-square rounded-xl bg-[#1B2E42] border border-white/5 hover:border-pink-500/50 hover:bg-[#1B2E42]/80 transition-all flex items-center justify-center p-2 relative active:scale-95"
                        title={sticker.name}
                      >
                        {sticker.type === 'emoji' ? (
                          <span className="text-3xl select-none" style={{ textShadow: '0 2px 4px rgba(0,0,0,0.3)' }}>{sticker.value}</span>
                        ) : (
                          <img src={sticker.url} alt={sticker.name} className="w-full h-full object-contain pointer-events-none" />
                        )}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </section>

          {/* Text Inputs */}
          <section className="space-y-4 flex-shrink-0 order-1 lg:order-2">
            <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-[#9BA9B9]">Add Text</h3>
            
            <div className="space-y-3">
               {/* Top Text input style */}
               <div className="flex items-center gap-2 bg-[#1B2E42] p-3 rounded-xl border border-white/5 group focus-within:border-pink-500/50 transition-all">
                  <div className="flex flex-col gap-0.5 pr-3 border-r border-white/10 text-[#9BA9B9]">
                    <div className="w-2.5 px-0.5 hover:text-white cursor-pointer transition-colors"><ChevronDown className="w-full rotate-180" /></div>
                    <div className="w-2.5 px-0.5 hover:text-white cursor-pointer transition-colors"><ChevronDown className="w-full" /></div>
                  </div>
                  <input 
                    placeholder="Top text"
                    value={topText}
                    onChange={(e) => setTopText(e.target.value)}
                    className="flex-1 bg-transparent border-none focus:outline-none text-xs font-bold placeholder:text-[#4A5D71]"
                  />
                  <div className="flex gap-1.5 items-center relative">
                    <div className="relative w-8 h-8 rounded-lg overflow-hidden border border-white/10">
                      <input 
                        type="color" 
                        value={textColor} 
                        onChange={(e) => {
                          const color = e.target.value;
                          setTextColor(color);
                          updateActiveTextProps({ fill: color });
                        }}
                        className="absolute inset-0 w-full h-full bg-transparent border-none cursor-pointer p-0 scale-150"
                      />
                    </div>
                    <button 
                      onClick={() => setShowFontSelector(!showFontSelector)}
                      className="w-8 h-8 bg-pink-500 rounded-lg flex items-center justify-center text-white hover:bg-pink-600 transition-colors"
                    >
                      <CaseSensitive className="w-5 h-5" />
                    </button>

                    <AnimatePresence>
                      {showFontSelector && (
                        <motion.div 
                          initial={{ opacity: 0, scale: 0.95, y: 10 }}
                          animate={{ opacity: 1, scale: 1, y: 0 }}
                          exit={{ opacity: 0, scale: 0.95, y: 10 }}
                          className="absolute right-0 top-10 z-50 bg-[#1B2E42] border border-white/10 rounded-xl shadow-2xl p-2 w-48"
                        >
                          <div className="flex justify-between items-center mb-2 px-2 pb-1 border-b border-white/5">
                            <span className="text-[8px] font-black uppercase tracking-wider text-[#9BA9B9]">Typeface</span>
                            <button onClick={() => setShowFontSelector(false)}><X className="w-3 h-3 text-[#9BA9B9] hover:text-white" /></button>
                          </div>
                          <div className="space-y-0.5 max-h-48 overflow-y-auto custom-scrollbar pr-1">
                            {FONTS.map(font => (
                              <button
                                key={font}
                                onClick={() => {
                                  setFontFamily(font);
                                  updateActiveTextProps({ fontFamily: font });
                                  setShowFontSelector(false);
                                }}
                                className={`w-full text-left px-3 py-1.5 rounded-lg text-xs transition-colors truncate ${fontFamily === font ? 'bg-pink-500 text-white' : 'hover:bg-white/5 text-[#9BA9B9]'}`}
                                style={{ fontFamily: font }}
                              >
                                {font}
                              </button>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
               </div>

               {/* Bottom Text input style */}
               <div className="flex items-center gap-2 bg-[#1B2E42] p-3 rounded-xl border border-white/5 group focus-within:border-pink-500/50 transition-all">
                  <div className="flex flex-col gap-0.5 pr-3 border-r border-white/10 text-[#9BA9B9]">
                    <div className="w-2.5 px-0.5 hover:text-white cursor-pointer transition-colors"><ChevronDown className="w-full rotate-180" /></div>
                    <div className="w-2.5 px-0.5 hover:text-white cursor-pointer transition-colors"><ChevronDown className="w-full" /></div>
                  </div>
                  <input 
                    placeholder="Bottom text"
                    value={bottomText}
                    onChange={(e) => setBottomText(e.target.value)}
                    className="flex-1 bg-transparent border-none focus:outline-none text-xs font-bold placeholder:text-[#4A5D71]"
                  />
                  <div className="flex gap-1.5 items-center relative">
                    <div className="relative w-8 h-8 rounded-lg overflow-hidden border border-white/10">
                      <input 
                        type="color" 
                        value={textColor} 
                        onChange={(e) => {
                          const color = e.target.value;
                          setTextColor(color);
                          updateActiveTextProps({ fill: color });
                        }}
                        className="absolute inset-0 w-full h-full bg-transparent border-none cursor-pointer p-0 scale-150"
                      />
                    </div>
                    <button 
                      onClick={() => setShowFontSelector(!showFontSelector)}
                      className="w-8 h-8 bg-pink-500 rounded-lg flex items-center justify-center text-white hover:bg-pink-600 transition-colors"
                    >
                      <CaseSensitive className="w-5 h-5" />
                    </button>
                  </div>
               </div>
            </div>
            
            {/* Font Size slider */}
            <div className="flex items-center gap-4 pt-2">
              <span className="text-[9px] font-black uppercase text-[#4A5D71]">Size</span>
              <input 
                type="range" min="10" max="100" value={fontSize} 
                onChange={(e) => {
                  const size = Number(e.target.value);
                  setFontSize(size);
                  updateActiveTextProps({ fontSize: size });
                }}
                className="flex-1 h-0.5 bg-[#122335] rounded-full appearance-none accent-pink-500 outline-none"
              />
              <span className="text-[9px] font-black text-pink-500 w-10">{fontSize}px</span>
            </div>
          </section>

        </div>
      </main>

      {/* Footer with Share to X */}
      <footer className="mt-6 mb-8 flex justify-center relative z-10 shrink-0">
        <button 
          onClick={shareToX}
          className="flex items-center gap-3 px-8 py-4 bg-pink-500 text-white rounded-full hover:bg-pink-600 transition-all shadow-2xl shadow-pink-500/20 border border-white/10 group active:scale-95"
        >
          <span className="font-black uppercase tracking-[0.2em] text-[11px]">Share to</span>
          <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current transition-transform group-hover:scale-110">
            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.134l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
          </svg>
        </button>
      </footer>
    </div>
  );
}
