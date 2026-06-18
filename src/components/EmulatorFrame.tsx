/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from 'react';
import { Power, HelpCircle, Loader2 } from 'lucide-react';

interface EmulatorFrameProps {
  gameUrl: string | null;
  gameId: string | null;
  gameTitle: string | null;
  cdnUrl: string;
  isPowerOn: boolean;
  volume: number;
  retroFilter: boolean;
  scaleMode: 'contain' | 'stretch' | 'cover';
  resetKey: number;
}

export default function EmulatorFrame({
  gameUrl,
  gameId,
  gameTitle,
  cdnUrl,
  isPowerOn,
  volume,
  retroFilter,
  scaleMode,
  resetKey,
}: EmulatorFrameProps) {
  const [iframeLoaded, setIframeLoaded] = useState(false);
  const [isBooting, setIsBooting] = useState(false);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  // Trigger a boot loader cycle when power turns on with a game
  useEffect(() => {
    if (isPowerOn && gameUrl) {
      setIsBooting(true);
      const timer = setTimeout(() => {
        setIsBooting(false);
      }, 1500); // Simulated CRT degauss and core load latency
      return () => clearTimeout(timer);
    } else {
      setIsBooting(false);
    }
  }, [isPowerOn, gameUrl, gameId, resetKey]);

  // Construct srcDoc content dynamically based on props
  const getEmulatorHtml = () => {
    if (!gameUrl) return '';

    // Clean any single quotes to prevent injection breakages
    const safeCdnUrl = cdnUrl.replace(/'/g, "\\'");
    const safeGameUrl = gameUrl.replace(/'/g, "\\'");

    return `
      <!DOCTYPE html>
      <html lang="pt-BR">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <style>
          html, body {
            margin: 0;
            padding: 0;
            width: 100%;
            height: 100%;
            background-color: #09090b;
            overflow: hidden;
            display: flex;
            align-items: center;
            justify-content: center;
          }
          #game {
            width: 100% !important;
            height: 100% !important;
          }
          /* Custom overrides for EmulatorJS HUD */
          .canvas {
            image-rendering: pixelated;
            image-rendering: crisp-edges;
            object-fit: ${scaleMode === 'contain' ? 'contain' : scaleMode === 'stretch' ? 'fill' : 'cover'} !important;
          }
        </style>
      </head>
      <body>
        <div id="game"></div>
        <script>
          window.EJS_player = '#game';
          window.EJS_gameUrl = '${safeGameUrl}';
          window.EJS_core = 'n64';
          window.EJS_pathtodata = '${safeCdnUrl}';
          window.EJS_startOnLoaded = true;
          window.EJS_volume = ${volume};
          window.EJS_gameID = '${gameId || 'custom-game'}';
          
          window.EJS_DEBUG_XX = true;
        </script>
        <script src="${safeCdnUrl}loader.js"></script>
      </body>
      </html>
    `;
  };

  const handleIframeLoad = () => {
    setIframeLoaded(true);
  };

  return (
    <div className="relative w-full aspect-[4/3] max-w-4xl mx-auto rounded-3xl overflow-hidden bg-[#030303] border-8 border-[#0f0f0f] ring-1 ring-white/15 shadow-2xl transition-all duration-300" id="emulator-screen-outer">
      {/* Glossy Curved CRT screen overlay */}
      <div className="absolute inset-0 pointer-events-none z-20 bg-radial-vignette opacity-30" />
      
      {/* Glare effect on screens */}
      <div className="absolute inset-0 pointer-events-none z-20 bg-gradient-to-tr from-transparent via-white/5 to-white/10" />

      {/* Retro scanlines and flickering Filter if enabled */}
      {retroFilter && isPowerOn && (
        <div className="absolute inset-0 pointer-events-none z-10 select-none bg-scanlines opacity-[0.25] mix-blend-overlay animate-flicker" />
      )}

      {/* Screen Frame Content depending on power and disk */}
      {!isPowerOn ? (
        // 📺 CONSOLE POWER OFF SCREEN
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#070707]" id="screen-power-off">
          <div className="relative w-16 h-16 rounded-full flex items-center justify-center bg-[#151515] border border-white/10 animate-pulse mb-4 shadow-[0_4px_10px_rgba(0,0,0,0.8)]">
            <Power className="text-gray-600" size={24} />
          </div>
          <span className="text-gray-500 text-xs font-mono tracking-wider uppercase">Console Desconectado</span>
          <span className="text-gray-600 text-[10px] font-mono mt-1">Gire a Chave POWER para rodar</span>
        </div>
      ) : !gameUrl ? (
        // 💿 NO CARTRIDGE INSERTED (No Signal / Static effect)
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-retro-static animate-static-noise" id="screen-no-cartridge">
          <div className="bg-[#0a0a0a]/95 border border-white/15 p-6 rounded-xl flex flex-col items-center max-w-xs text-center backdrop-blur-md shadow-2xl relative z-10 m-4">
            <span className="w-3 h-3 bg-red-500 rounded-full animate-ping mb-4 shadow-[0_0_8px_#ef4444]" />
            <h3 className="text-slate-200 font-bold text-sm uppercase tracking-wide">Sem Sinal</h3>
            <p className="text-gray-400 text-xs mt-2 leading-relaxed">
              Insira um cartucho de jogo da biblioteca abaixo ou envie seu próprio arquivo <code className="text-white bg-white/10 px-1 py-0.5 rounded">.z64</code> para iniciar a emulação.
            </p>
          </div>
        </div>
      ) : isBooting ? (
        // 🔄 BOOT LOADER DEGAUSS EFFECT
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-black" id="screen-booting">
          <div className="flex flex-col items-center gap-4">
            <Loader2 className="text-[#FFD700] animate-spin" size={32} />
            <div className="flex flex-col items-center text-center">
              <span className="text-gray-400 text-xs font-mono uppercase tracking-widest animate-pulse">Lendo Cartucho...</span>
              <span className="text-gray-500 font-mono text-[10px] mt-1 max-w-xs truncate">{gameTitle}</span>
            </div>
          </div>
        </div>
      ) : (
        // 🎮 LIVING EMULATION CANVAS (IFRAME)
        <div className="w-full h-full" id="emulator-iframe-wrapper">
          <iframe
            key={`${gameId}-${resetKey}-${cdnUrl}`}
            ref={iframeRef}
            srcDoc={getEmulatorHtml()}
            title="Nintendo 64 Web Emulator Canvas"
            className="w-full h-full border-none select-none"
            allow="autoplay; gamepad; fullscreen; cross-origin-isolated; keyboard"
            onLoad={handleIframeLoad}
            id="emulator-core-iframe"
          />
        </div>
      )}

      {/* Absolute floating volume / state overlays to guide first-time players */}
      {isPowerOn && gameUrl && !isBooting && (
        <div className="absolute top-4 left-4 z-30 pointer-events-auto bg-black/85 hover:bg-black border border-white/10 rounded-full px-3 py-1 flex items-center gap-1.5 backdrop-blur-sm shadow-md transition-all group cursor-help">
          <HelpCircle size={12} className="text-[#FFD700]" />
          <span className="text-[10px] font-bold text-gray-300 font-mono tracking-wide uppercase max-w-[200px] truncate">
            Clique na área para capturar teclado!
          </span>
        </div>
      )}
    </div>
  );
}
