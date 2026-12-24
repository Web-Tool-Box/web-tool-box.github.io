'use client';

import React, { useState, useMemo } from 'react';
import { Copy, Check, Search, Trash2 } from 'lucide-react';

interface EmojiEntry {
  char: string;
  name: string;
  category: 'Smileys' | 'Gestures' | 'Hearts & Symbols' | 'Tech & Work' | 'Nature & Travel' | 'Celebration & Food';
  keywords: string;
}

const EMOJI_CATALOG: EmojiEntry[] = [
  // Smileys
  { char: '😀', name: 'Grinning Face', category: 'Smileys', keywords: 'happy smile joy grin' },
  { char: '😃', name: 'Grinning Big Eyes', category: 'Smileys', keywords: 'happy smile cheerful' },
  { char: '😄', name: 'Grinning Smiling Eyes', category: 'Smileys', keywords: 'laugh happy smile' },
  { char: '😁', name: 'Beaming Face', category: 'Smileys', keywords: 'grin teeth happy' },
  { char: '😆', name: 'Squinting Laugh', category: 'Smileys', keywords: 'lol haha funny' },
  { char: '😅', name: 'Grinning Sweat', category: 'Smileys', keywords: 'nervous relief haha' },
  { char: '🤣', name: 'Rolling Laughing', category: 'Smileys', keywords: 'rofl lmao hilarious' },
  { char: '😂', name: 'Tears of Joy', category: 'Smileys', keywords: 'laugh cry funny' },
  { char: '🙂', name: 'Slightly Smiling', category: 'Smileys', keywords: 'ok pleasant smile' },
  { char: '😉', name: 'Winking Face', category: 'Smileys', keywords: 'wink flirt joke' },
  { char: '😊', name: 'Smiling Blushing', category: 'Smileys', keywords: 'warm blush happy' },
  { char: '😇', name: 'Smiling Halo', category: 'Smileys', keywords: 'angel innocent good' },
  { char: '🥰', name: 'Smiling Hearts', category: 'Smileys', keywords: 'love adore cute' },
  { char: '😍', name: 'Heart Eyes', category: 'Smileys', keywords: 'love crush wow' },
  { char: '🤩', name: 'Star Struck', category: 'Smileys', keywords: 'excited amazed star' },
  { char: '😘', name: 'Blowing Kiss', category: 'Smileys', keywords: 'kiss love care' },
  { char: '😋', name: 'Savoring Food', category: 'Smileys', keywords: 'yum delicious tasty' },
  { char: '😜', name: 'Winking Tongue', category: 'Smileys', keywords: 'silly playful joke' },
  { char: '🤪', name: 'Zany Face', category: 'Smileys', keywords: 'crazy goofy wild' },
  { char: '🤗', name: 'Hugging Face', category: 'Smileys', keywords: 'hug warm support' },
  { char: '🤭', name: 'Hand Over Mouth', category: 'Smileys', keywords: 'oops giggle secret' },
  { char: '🤔', name: 'Thinking Face', category: 'Smileys', keywords: 'hmm wonder question' },
  { char: '🤫', name: 'Shushing Face', category: 'Smileys', keywords: 'quiet secret shh' },
  { char: '😐', name: 'Neutral Face', category: 'Smileys', keywords: 'meh blank' },
  { char: '😏', name: 'Smirking Face', category: 'Smileys', keywords: 'smug sly clever' },
  { char: '🙄', name: 'Rolling Eyes', category: 'Smileys', keywords: 'annoyed whatever' },
  { char: '😬', name: 'Grimacing Face', category: 'Smileys', keywords: 'awkward cringe yikes' },
  { char: '😴', name: 'Sleeping Face', category: 'Smileys', keywords: 'tired sleep zzz' },
  { char: '🥳', name: 'Partying Face', category: 'Smileys', keywords: 'party celebrate birthday' },
  { char: '😎', name: 'Sunglasses Cool', category: 'Smileys', keywords: 'cool awesome chill' },
  { char: '🤓', name: 'Nerd Face', category: 'Smileys', keywords: 'geek smart glasses' },
  { char: '🤯', name: 'Exploding Head', category: 'Smileys', keywords: 'mindblown shock wow' },
  { char: '😭', name: 'Loudly Crying', category: 'Smileys', keywords: 'sad cry sob' },
  { char: '😤', name: 'Triumph Steam', category: 'Smileys', keywords: 'proud mad determined' },

  // Gestures
  { char: '👍', name: 'Thumbs Up', category: 'Gestures', keywords: 'yes approve like good' },
  { char: '👎', name: 'Thumbs Down', category: 'Gestures', keywords: 'no dislike bad' },
  { char: '👏', name: 'Clapping Hands', category: 'Gestures', keywords: 'bravo applause congrats' },
  { char: '🙌', name: 'Raising Hands', category: 'Gestures', keywords: 'hooray praise celebrate' },
  { char: '🤝', name: 'Handshake', category: 'Gestures', keywords: 'deal agreement partner' },
  { char: '🙏', name: 'Folded Hands', category: 'Gestures', keywords: 'thanks please pray namaste' },
  { char: '👋', name: 'Waving Hand', category: 'Gestures', keywords: 'hello hi bye' },
  { char: '👌', name: 'OK Hand', category: 'Gestures', keywords: 'ok perfect nice' },
  { char: '✌️', name: 'Victory Peace', category: 'Gestures', keywords: 'peace two win' },
  { char: '🤞', name: 'Crossed Fingers', category: 'Gestures', keywords: 'luck hope wish' },
  { char: '💪', name: 'Flexed Biceps', category: 'Gestures', keywords: 'strong gym power' },
  { char: '🫡', name: 'Saluting Face', category: 'Gestures', keywords: 'respect yes sir' },
  { char: '🫶', name: 'Heart Hands', category: 'Gestures', keywords: 'love care support' },
  { char: '☝️', name: 'Pointing Up', category: 'Gestures', keywords: 'note idea attention' },
  { char: '👉', name: 'Pointing Right', category: 'Gestures', keywords: 'next link arrow' },
  { char: '👇', name: 'Pointing Down', category: 'Gestures', keywords: 'below look check' },

  // Hearts & Symbols
  { char: '❤️', name: 'Red Heart', category: 'Hearts & Symbols', keywords: 'love like heart' },
  { char: '🧡', name: 'Orange Heart', category: 'Hearts & Symbols', keywords: 'love warm' },
  { char: '💛', name: 'Yellow Heart', category: 'Hearts & Symbols', keywords: 'friendship happy' },
  { char: '💚', name: 'Green Heart', category: 'Hearts & Symbols', keywords: 'nature health' },
  { char: '💙', name: 'Blue Heart', category: 'Hearts & Symbols', keywords: 'trust calm' },
  { char: '💜', name: 'Purple Heart', category: 'Hearts & Symbols', keywords: 'love magic' },
  { char: '✨', name: 'Sparkles', category: 'Hearts & Symbols', keywords: 'magic shine new clean' },
  { char: '🔥', name: 'Fire', category: 'Hearts & Symbols', keywords: 'hot lit trending awesome' },
  { char: '💯', name: 'Hundred Points', category: 'Hearts & Symbols', keywords: '100 perfect agree' },
  { char: '⭐', name: 'Star', category: 'Hearts & Symbols', keywords: 'favorite rating highlight' },
  { char: '🌟', name: 'Glowing Star', category: 'Hearts & Symbols', keywords: 'featured shine' },
  { char: '⚡', name: 'High Voltage', category: 'Hearts & Symbols', keywords: 'fast lightning speed power' },
  { char: '✅', name: 'Check Mark Button', category: 'Hearts & Symbols', keywords: 'done yes verified' },
  { char: '❌', name: 'Cross Mark', category: 'Hearts & Symbols', keywords: 'no error delete wrong' },
  { char: '⚠️', name: 'Warning Sign', category: 'Hearts & Symbols', keywords: 'alert caution danger' },
  { char: '❓', name: 'Question Mark', category: 'Hearts & Symbols', keywords: 'help faq ask' },
  { char: '♾️', name: 'Infinity', category: 'Hearts & Symbols', keywords: 'forever endless loop' },
  { char: '🚀', name: 'Rocket', category: 'Hearts & Symbols', keywords: 'launch ship fast growth' },

  // Tech & Work
  { char: '💻', name: 'Laptop Computer', category: 'Tech & Work', keywords: 'code dev work pc' },
  { char: '🖥️', name: 'Desktop Computer', category: 'Tech & Work', keywords: 'screen monitor dev' },
  { char: '📱', name: 'Mobile Phone', category: 'Tech & Work', keywords: 'smartphone app ios android' },
  { char: '⌨️', name: 'Keyboard', category: 'Tech & Work', keywords: 'type input shortcut' },
  { char: '🛠️', name: 'Hammer and Wrench', category: 'Tech & Work', keywords: 'tools build fix settings' },
  { char: '⚙️', name: 'Gear', category: 'Tech & Work', keywords: 'settings config options' },
  { char: '🔒', name: 'Locked Padlock', category: 'Tech & Work', keywords: 'security privacy password' },
  { char: '🔑', name: 'Key', category: 'Tech & Work', keywords: 'auth token password' },
  { char: '📦', name: 'Package', category: 'Tech & Work', keywords: 'npm box release bundle' },
  { char: '📄', name: 'Page Facing Up', category: 'Tech & Work', keywords: 'doc file pdf text' },
  { char: '📊', name: 'Bar Chart', category: 'Tech & Work', keywords: 'analytics stats data' },
  { char: '📈', name: 'Chart Increasing', category: 'Tech & Work', keywords: 'growth seo traffic stonks' },
  { char: '🔍', name: 'Magnifying Glass', category: 'Tech & Work', keywords: 'search find inspect' },
  { char: '💡', name: 'Light Bulb', category: 'Tech & Work', keywords: 'idea tip insight' },
  { char: '🐛', name: 'Bug', category: 'Tech & Work', keywords: 'issue error debug' },
  { char: '🔗', name: 'Link', category: 'Tech & Work', keywords: 'url chain anchor' },
  { char: '📌', name: 'Pushpin', category: 'Tech & Work', keywords: 'pin note bookmark' },
  { char: '🕒', name: 'Clock', category: 'Tech & Work', keywords: 'time schedule deadline' },

  // Nature & Travel
  { char: '🌍', name: 'Earth Globe', category: 'Nature & Travel', keywords: 'world web global' },
  { char: '🌈', name: 'Rainbow', category: 'Nature & Travel', keywords: 'color pride sky' },
  { char: '☀️', name: 'Sun', category: 'Nature & Travel', keywords: 'light day bright weather' },
  { char: '🌙', name: 'Crescent Moon', category: 'Nature & Travel', keywords: 'dark night theme' },
  { char: '🌊', name: 'Water Wave', category: 'Nature & Travel', keywords: 'ocean sea flow' },
  { char: '🌱', name: 'Seedling', category: 'Nature & Travel', keywords: 'growth eco green' },
  { char: '🌸', name: 'Cherry Blossom', category: 'Nature & Travel', keywords: 'flower spring pink' },
  { char: '✈️', name: 'Airplane', category: 'Nature & Travel', keywords: 'flight travel trip' },
  { char: '🚗', name: 'Automobile', category: 'Nature & Travel', keywords: 'car drive road' },
  { char: '🏠', name: 'House', category: 'Nature & Travel', keywords: 'home real estate' },

  // Celebration & Food
  { char: '🎉', name: 'Party Popper', category: 'Celebration & Food', keywords: 'celebrate launch yay' },
  { char: '🎊', name: 'Confetti Ball', category: 'Celebration & Food', keywords: 'party celebration' },
  { char: '🏆', name: 'Trophy', category: 'Celebration & Food', keywords: 'win award first' },
  { char: '🎯', name: 'Direct Hit Bullseye', category: 'Celebration & Food', keywords: 'goal target focus' },
  { char: '🎨', name: 'Artist Palette', category: 'Celebration & Food', keywords: 'design color art css' },
  { char: '💎', name: 'Gem Stone', category: 'Celebration & Food', keywords: 'premium diamond jewel' },
  { char: '☕', name: 'Hot Beverage Coffee', category: 'Celebration & Food', keywords: 'coffee tea break' },
  { char: '🍕', name: 'Pizza Slice', category: 'Celebration & Food', keywords: 'food lunch dinner' },
  { char: '🍔', name: 'Hamburger', category: 'Celebration & Food', keywords: 'food burger' },
  { char: '🍰', name: 'Shortcake', category: 'Celebration & Food', keywords: 'cake birthday dessert' },
];

const CATEGORIES = ['All', 'Smileys', 'Gestures', 'Hearts & Symbols', 'Tech & Work', 'Nature & Travel', 'Celebration & Food'] as const;

export default function EmojiPicker() {
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState<(typeof CATEGORIES)[number]>('All');
  const [copiedEmoji, setCopiedEmoji] = useState<string | null>(null);
  const [tray, setTray] = useState('');
  const [copiedTray, setCopiedTray] = useState(false);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return EMOJI_CATALOG.filter((item) => {
      const catMatch = activeCategory === 'All' || item.category === activeCategory;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.keywords.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.char === q
      );
    });
  }, [search, activeCategory]);

  const handleCopy = (emoji: string) => {
    navigator.clipboard.writeText(emoji);
    setCopiedEmoji(emoji);
    setTray((prev) => prev + emoji);
    setTimeout(() => setCopiedEmoji(null), 1500);
  };

  const handleCopyTray = () => {
    if (!tray) return;
    navigator.clipboard.writeText(tray);
    setCopiedTray(true);
    setTimeout(() => setCopiedTray(false), 1500);
  };

  return (
    <div className="space-y-5">
      {/* Search + Category Filter */}
      <div className="space-y-3">
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search emojis by keyword (e.g. fire, heart, rocket, code, check)..."
            aria-label="Search emojis"
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-sm text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        <div className="flex items-center gap-1.5 flex-wrap">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                activeCategory === cat
                  ? 'bg-indigo-600 text-white border-indigo-600'
                  : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Quick Emoji Composer Tray */}
      <div className="flex items-center gap-2 p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
        <input
          type="text"
          value={tray}
          onChange={(e) => setTray(e.target.value)}
          placeholder="Click emojis below to copy individually or build a combo here..."
          className="flex-1 bg-transparent text-base outline-none text-slate-800 dark:text-slate-200"
        />
        <button
          onClick={handleCopyTray}
          disabled={!tray}
          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold bg-indigo-600 hover:bg-indigo-700 text-white disabled:opacity-40"
        >
          {copiedTray ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
          <span>{copiedTray ? 'Copied!' : 'Copy All'}</span>
        </button>
        {tray && (
          <button
            onClick={() => setTray('')}
            aria-label="Clear emoji tray"
            className="p-1.5 rounded-lg text-slate-400 hover:text-rose-500"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Emoji Grid */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-6 sm:grid-cols-9 md:grid-cols-12 gap-2.5 p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
          {filtered.map((item) => (
            <button
              key={item.name}
              onClick={() => handleCopy(item.char)}
              title={`${item.name} (${item.category})`}
              aria-label={`Copy ${item.name} emoji`}
              className="h-11 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-indigo-500 hover:scale-110 transition-all flex items-center justify-center text-xl shadow-sm relative"
            >
              <span>{item.char}</span>
              {copiedEmoji === item.char && (
                <span className="absolute -top-6 bg-slate-900 text-white text-[10px] px-1.5 py-0.5 rounded shadow whitespace-nowrap z-10">
                  Copied!
                </span>
              )}
            </button>
          ))}
        </div>
      ) : (
        <div className="p-8 text-center text-xs text-slate-500 rounded-2xl border border-slate-200 dark:border-slate-800">
          No emojis matched &ldquo;{search}&rdquo;. Try another keyword like &ldquo;fire&rdquo;, &ldquo;heart&rdquo;, or &ldquo;code&rdquo;.
        </div>
      )}
    </div>
  );
}
