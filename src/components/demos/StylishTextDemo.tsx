import React, { useState } from 'react';
import { Type, Copy, Check, Sparkles, Share2, Trash2 } from 'lucide-react';

// Character maps for unicode stylish fonts
const FONT_TRANSFORMS: { [key: string]: (text: string) => string } = {
  'Cursive Script': (text) => {
    const normal = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    const script = '𝒶𝒷𝒸𝒹ℯ𝒻ℊ𝒽𝒾𝒿𝓀𝓁𝓂𝓃ℴ𝓅𝓆𝓇𝓈𝓉𝓊𝓋𝓌𝓍𝓎𝓏𝒜ℬ𝒞𝒟ℰℱ𝒢ℋℐ𝒥𝒦ℒℳ𝒩𝒪𝒫𝒬ℛ𝒮𝒯𝒰𝒱𝒲𝒳𝒴𝒵𝟢𝟣𝟤𝟥𝟦𝟧𝟨𝟩𝟪𝟫';
    return text.split('').map((c) => {
      const idx = normal.indexOf(c);
      return idx !== -1 ? Array.from(script)[idx] : c;
    }).join('');
  },
  'Gothic Fraktur': (text) => {
    const normal = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    const gothic = '𝔞𝔟𝔠𝔡𝔢𝔣𝔤𝔥𝔦𝔧𝔨𝔩𝔪𝔫𝔬𝔭𝔮𝔯𝔰𝔱𝔲𝔳𝔴𝔵𝔶𝔷𝔄𝔅ℭ𝔇𝔈𝔉𝔊ℌℑ𝔍𝔎𝔏𝔐𝔑𝔒𝔓𝔔ℜ𝔖𝔗𝔘𝔙𝔚𝔛𝔜ℨ0123456789';
    return text.split('').map((c) => {
      const idx = normal.indexOf(c);
      return idx !== -1 ? Array.from(gothic)[idx] : c;
    }).join('');
  },
  'Double Struck': (text) => {
    const normal = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    const dbl = '𝕒𝕓𝕔𝕕𝕖𝕗𝕘𝕙𝕚𝕛𝕜𝕝𝕞𝕟𝕠𝕡𝕢𝕣𝕤𝕥𝕦𝕧𝕨𝕩𝕪𝕫𝔸𝔹ℂ𝔻𝔼𝔽𝔾ℍ𝕀𝕁𝕂𝕃𝕄ℕ𝕆ℙℚℝ𝕊𝕋𝕌𝕍𝕎𝕏𝕐ℤ𝟘𝟙𝟚𝟛𝟜𝟝𝟞𝟟𝟠𝟡';
    return text.split('').map((c) => {
      const idx = normal.indexOf(c);
      return idx !== -1 ? Array.from(dbl)[idx] : c;
    }).join('');
  },
  'Bold Serif': (text) => {
    const normal = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    const bold = '𝐚𝐛𝐜𝐝𝐞𝐟𝐠𝐡𝐢𝐣𝐤𝐥𝐦𝐧𝐨𝐩𝐪𝐫𝐬𝐭𝐮𝐯𝐰𝐱𝐲𝐳𝐀𝐁𝐂𝐃𝐄𝐅𝐆𝐇𝐈𝐉𝐊𝐋𝐌𝐍𝐎𝐏𝐐𝐑𝐒𝐓𝐔𝐕𝐖𝐗𝐘𝐙𝟎𝟏𝟐𝟑𝟒𝟓𝟔𝟕𝟖𝟗';
    return text.split('').map((c) => {
      const idx = normal.indexOf(c);
      return idx !== -1 ? Array.from(bold)[idx] : c;
    }).join('');
  },
  'Bubble Circles': (text) => {
    const normal = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    const bubble = 'ⓐⓑⓒⓓⓔⓕⓖⓗⓘⓙⓚⓛⓜⓝⓞⓟⓠⓡⓢⓣⓤⓥⓦⓧⓨⓩⒶⒷⒸⒹⒺⒻⒼⒽⒾⒿⓀⓁⓂⓃⓄⓅⓆⓇⓈⓉⓊⓋⓌⓍⓎⓏ⓪①②③④⑤⑥⑦⑧⑨';
    return text.split('').map((c) => {
      const idx = normal.indexOf(c);
      return idx !== -1 ? Array.from(bubble)[idx] : c;
    }).join('');
  },
  'Typewriter Mono': (text) => {
    const normal = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    const mono = '𝚊𝚋𝚌𝚍𝚎𝚏𝚐𝚑𝚒𝚓𝚔𝚕𝚖𝚗𝚘𝚙𝚚𝚛𝚜𝚝𝚞𝚟𝚠𝚡𝚢𝚣𝙰𝙱𝙲𝙳𝙴𝙵𝙶𝙷𝙸𝙹𝙺𝙻𝙼𝙽𝙾𝙿𝚀𝚁𝚂𝚃𝚄𝚅𝚆𝚇𝚈𝚉𝟶𝟷𝟸𝟹𝟺𝟻𝟼𝟽𝟾𝟿';
    return text.split('').map((c) => {
      const idx = normal.indexOf(c);
      return idx !== -1 ? Array.from(mono)[idx] : c;
    }).join('');
  },
  'Aesthetic Framing': (text) => `【★】 ${text} 【★】`,
  'Star Wings': (text) => `꧁༺ ${text} ༻꧂`,
  'Heart Borders': (text) => `ღ(¯v¯)ღ ${text} ღ(¯v¯)ღ`,
  'Vaporwave Spaced': (text) => text.split('').join(' '),
};

export const StylishTextDemo: React.FC = () => {
  const [inputText, setInputText] = useState('Bishnoi App Studio');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const handleCopy = (key: string, textToCopy: string) => {
    navigator.clipboard.writeText(textToCopy);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const handleShareWhatsApp = (textToShare: string) => {
    window.open(`https://wa.me/?text=${encodeURIComponent(textToShare)}`, '_blank');
  };

  return (
    <div className="bg-slate-900 text-white rounded-2xl p-4 sm:p-6 max-w-2xl mx-auto shadow-2xl border border-slate-800 space-y-5">
      {/* Top Header */}
      <div className="flex items-center justify-between pb-3 border-b border-slate-800">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-xl bg-amber-500/10 text-amber-400">
            <Type className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-white">Stylish Text Font Generator</h3>
            <p className="text-xs text-slate-400">Unicode font styles for WhatsApp, Instagram & Bio</p>
          </div>
        </div>

        <span className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-amber-500/20 text-amber-300 font-mono">
          Rate: ₹19/mo
        </span>
      </div>

      {/* Input Box */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between text-xs text-slate-400">
          <label className="font-semibold text-slate-300">Type Your Text Here:</label>
          <div className="flex items-center gap-2">
            <span>{inputText.length} characters</span>
            {inputText && (
              <button
                onClick={() => setInputText('')}
                className="text-slate-400 hover:text-red-400 cursor-pointer"
                title="Clear text"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
        <input
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder="Type words, names, or captions..."
          className="w-full px-4 py-2.5 text-sm sm:text-base bg-slate-800 border border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 text-white font-medium shadow-inner"
        />
      </div>

      {/* Font Output Cards Grid */}
      <div className="space-y-2.5 max-h-[380px] overflow-y-auto pr-1">
        {Object.entries(FONT_TRANSFORMS).map(([styleName, transformFn]) => {
          const styledResult = transformFn(inputText || 'Type something...');
          const isCopied = copiedKey === styleName;

          return (
            <div
              key={styleName}
              className="p-3 bg-slate-800/80 hover:bg-slate-800 rounded-xl border border-slate-700/80 flex flex-col sm:flex-row sm:items-center justify-between gap-2 transition"
            >
              <div className="space-y-0.5 flex-1 min-w-0">
                <span className="text-[10px] font-bold uppercase tracking-wider text-amber-400">
                  {styleName}
                </span>
                <div className="text-base sm:text-lg font-medium text-slate-100 truncate select-all">
                  {styledResult}
                </div>
              </div>

              <div className="flex items-center gap-1.5 shrink-0 self-end sm:self-center">
                <button
                  onClick={() => handleCopy(styleName, styledResult)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1 transition cursor-pointer active:scale-95 ${
                    isCopied
                      ? 'bg-emerald-600 text-white'
                      : 'bg-slate-700 hover:bg-slate-600 text-slate-200'
                  }`}
                >
                  {isCopied ? (
                    <>
                      <Check className="w-3.5 h-3.5" /> Copied!
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" /> Copy
                    </>
                  )}
                </button>

                <button
                  onClick={() => handleShareWhatsApp(styledResult)}
                  className="p-1.5 rounded-lg bg-emerald-600/20 hover:bg-emerald-600 text-emerald-400 hover:text-white transition cursor-pointer"
                  title="Share to WhatsApp"
                >
                  <Share2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
