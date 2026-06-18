/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import {
  Volume2,
  VolumeX,
  Tv,
  Settings,
  SlidersHorizontal,
  FolderSync,
  HelpCircle,
  Gamepad2,
  Database,
  MonitorCheck
} from 'lucide-react';

import { Game, EmulatorSettings } from './types';
import { CDN_PROVIDERS, DEMO_GAMES } from './data/games';

import EmulatorFrame from './components/EmulatorFrame';
import N64Console from './components/N64Console';
import GameLibrary from './components/GameLibrary';
import ControllerGuide from './components/ControllerGuide';
import TroubleshootGuide from './components/TroubleshootGuide';

export default function App() {
  // Global States
  const [selectedGame, setSelectedGame] = useState<Game | null>(null);
  const [customGameTitle, setCustomGameTitle] = useState<string | null>(null);
  const [isPowerOn, setIsPowerOn] = useState(false);
  const [resetKey, setResetKey] = useState(0);

  // Emulator Settings State
  const [settings, setSettings] = useState<EmulatorSettings>({
    volume: 0.5,
    isMuted: false,
    cdnId: CDN_PROVIDERS[0].id,
    scaleMode: 'contain',
    showVirtualController: true,
    retroFilter: true,
  });

  // Resolve current active CDN URL
  const activeCdnUrl = CDN_PROVIDERS.find(p => p.id === settings.cdnId)?.url || CDN_PROVIDERS[0].url;

  // Handler for loaded/uploaded games
  const handleRomSelected = (url: string, title: string, id: string) => {
    // If it is a custom upload or copy-paste url
    if (id === 'uploaded-rom' || id === 'custom-url-rom') {
      const customGame: Game = {
        id,
        title,
        description: 'ROM customizado carregado localmente pelo usuário no navegador.',
        url,
        size: id === 'uploaded-rom' ? 'Local' : 'Remoto',
        coverUrl: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=150&q=80',
        isHomebrew: false,
      };
      setSelectedGame(customGame);
      setCustomGameTitle(title);
    } else {
      // It is a preloaded preset game
      const preset = DEMO_GAMES.find(g => g.id === id);
      if (preset) {
        setSelectedGame(preset);
        setCustomGameTitle(null);
      }
    }
  };

  // Turn off game / eject
  const handleEject = () => {
    setIsPowerOn(false);
    // Give a neat small timeout for sliding out animations before purging state
    setTimeout(() => {
      setSelectedGame(null);
      setCustomGameTitle(null);
    }, 200);
  };

  // Reset core triggers forcing iframe source reload
  const handleReset = () => {
    if (isPowerOn && selectedGame) {
      setResetKey(prev => prev + 1);
    }
  };

  const handleCdnChange = (cdnId: string) => {
    setSettings(prev => ({ ...prev, cdnId }));
  };

  const handleVolumeChange = (vol: number) => {
    setSettings(prev => ({ ...prev, volume: vol, isMuted: vol === 0 }));
  };

  const toggleMute = () => {
    setSettings(prev => ({ ...prev, isMuted: !prev.isMuted }));
  };

  return (
    <div className="min-h-screen bg-[#080808] text-white font-sans flex flex-col justify-between antialiased selection:bg-white/20 selection:text-white" id="main-applet-root">
      {/* HEADER SECTION WITH QUAD COLOR BADGES */}
      <header className="h-16 px-6 flex items-center justify-between border-b border-white/10 bg-[#0f0f0f] shrink-0">
        <div className="flex items-center gap-4">
          <div className="flex gap-1 select-none">
            <div className="w-2.5 h-7 bg-[#E4000F] rounded-sm"></div>
            <div className="w-2.5 h-7 bg-[#0051C3] rounded-sm"></div>
            <div className="w-2.5 h-7 bg-[#FFD700] rounded-sm"></div>
            <div className="w-2.5 h-7 bg-[#009F3D] rounded-sm"></div>
          </div>
          <div>
            <h1 className="text-base sm:text-lg font-bold tracking-tighter italic uppercase text-slate-100 flex items-center gap-2" id="main-title">
              ULTRA 64 <span className="font-normal text-gray-500 text-xs tracking-wider not-italic">EMULADOR</span>
            </h1>
          </div>
        </div>

        {/* Info bar & controller connected state */}
        <div className="flex items-center gap-6">
          <div className="hidden sm:flex items-center gap-2.5 bg-white/5 px-4 py-1.5 rounded-full border border-white/10">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
            <span className="text-[10px] font-mono uppercase tracking-widest text-gray-300">Controle 1 Conectado</span>
          </div>
          <div className="text-right text-xs">
            <p className="text-gray-500 uppercase tracking-widest text-[9px]">Versão do Núcleo</p>
            <p className="font-mono text-gray-300 leading-none mt-1">v2.5-RevX</p>
          </div>
        </div>
      </header>

      {/* FLOATING DECORATIVE BACKGROUND GRADIENT BLURS AS PER ELEGANT DARK */}
      <div className="relative flex-1 w-full bg-[#0d0d0d] flex flex-col overflow-x-hidden p-4 sm:p-8">
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-indigo-600/5 rounded-full blur-[120px] pointer-events-none"></div>
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-purple-600/5 rounded-full blur-[120px] pointer-events-none"></div>

        {/* HERO HEADER AREA CAPTURING OCARINA OF TIME BRANDING FROM DESIGN */}
        <div className="max-w-7xl mx-auto w-full mb-8">
          <div className="relative h-44 md:h-56 w-full bg-gradient-to-r from-indigo-950/40 via-purple-950/10 to-[#080808] rounded-2xl border border-white/10 p-6 md:p-10 flex flex-col justify-end overflow-hidden">
            <div className="absolute top-0 right-0 p-8 h-full flex items-center justify-center opacity-5 pointer-events-none select-none">
              <span className="text-9xl font-black italic tracking-tighter text-white">N64</span>
            </div>
            
            <div className="relative z-10 max-w-2xl">
              <span className="px-2 py-0.5 bg-[#FFD700] text-black text-[9px] font-bold uppercase rounded mb-3 inline-block tracking-widest leading-none">
                {selectedGame ? 'EM EXECUÇÃO' : 'RETRÔ EXPERIÊNCIA'}
              </span>
              <h2 className="text-xl md:text-3xl font-extrabold italic tracking-tighter uppercase mb-1.5 text-white">
                {selectedGame ? selectedGame.title : 'Emulação de Alta Performance'}
              </h2>
              <p className="text-gray-400 text-xs leading-relaxed">
                {selectedGame 
                  ? selectedGame.description 
                  : 'Reviva as maiores obras-primas da era 64 bits. Filtros gráficos avançados de fósforo retro CRT, som estéreo 3D e compatibilidade instantânea com mídias ROM locais de forma livre e segura.'
                }
              </p>
              {selectedGame && !isPowerOn && (
                <div className="mt-3">
                  <span className="text-[#FFD700] font-mono text-[10px] uppercase tracking-widest">
                    ⚠️ Cartucho inserido. Gire o botão POWER no console físico abaixo para ligar a TV!
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* MAIN LAYOUT GRID COMPONENT CONTAINER */}
        <main className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* LEFT COLUMN: EMULATOR PREVIEW CABINET & HARDWARE CONSOLE DECK (Width 7/12) */}
        <div className="lg:col-span-7 flex flex-col gap-6 w-full">
          
          {/* THE CRT TV MONITOR CONTAINER */}
          <div className="relative">
            <EmulatorFrame
              gameUrl={selectedGame?.url || null}
              gameId={selectedGame?.id || null}
              gameTitle={customGameTitle || selectedGame?.title || null}
              cdnUrl={activeCdnUrl}
              isPowerOn={isPowerOn}
              volume={settings.isMuted ? 0 : settings.volume}
              retroFilter={settings.retroFilter}
              scaleMode={settings.scaleMode}
              resetKey={resetKey}
            />
          </div>

          {/* RETRO PHYSICAL N64 HARDWARE CONSOLE */}
          <N64Console
            selectedGame={selectedGame}
            customGameName={customGameTitle}
            onRomSelected={handleRomSelected}
            onEject={handleEject}
            isPowerOn={isPowerOn}
            setIsPowerOn={setIsPowerOn}
            onReset={handleReset}
          />

          {/* CONTROL MODULES & EMULATOR ADJUSTMENTS */}
          <div className="bg-[#0a0a0a] border border-white/10 rounded-2xl p-5 shadow-lg" id="console-adjustments-panel">
            <div className="flex items-center gap-2 border-b border-white/10 pb-3 mb-4">
              <SlidersHorizontal size={16} className="text-gray-400" />
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-250">Painel de Ajustes do Sinal</h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              
              {/* SLIDER BLOCK: AUDIO STREAM VOLUME */}
              <div className="flex flex-col gap-2">
                <div className="flex justify-between items-center text-xs font-semibold">
                  <span className="text-gray-400 font-medium">Controle de Volume</span>
                  <span className="text-[#FFD700] font-mono font-bold">
                    {settings.isMuted ? 'MUDO' : `${Math.round(settings.volume * 100)}%`}
                  </span>
                </div>
                
                <div className="flex items-center gap-2 bg-[#030303] border border-white/10 p-2.5 rounded-lg">
                  <button
                    onClick={toggleMute}
                    disabled={!isPowerOn}
                    className={`p-1.5 rounded-md hover:bg-white/5 transition-colors ${
                      settings.isMuted ? 'text-red-400' : 'text-gray-400 hover:text-white'
                    }`}
                    title={settings.isMuted ? 'Ativar áudio' : 'Mutar áudio'}
                    id="mute-unmute-btn"
                  >
                    {settings.isMuted ? <VolumeX size={15} /> : <Volume2 size={15} />}
                  </button>
                  
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.05"
                    value={settings.isMuted ? 0 : settings.volume}
                    onChange={(e) => handleVolumeChange(parseFloat(e.target.value))}
                    disabled={!isPowerOn}
                    className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-white disabled:opacity-30"
                    id="volume-slider-bar"
                  />
                </div>
              </div>

              {/* TOGGLES: IMAGE SCALE & CRT SHADER EFFECTS */}
              <div className="grid grid-cols-2 gap-4">
                
                {/* Scale mode aspect */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[11px] font-semibold text-gray-400 font-medium" htmlFor="aspect-select">Proporção da Tela</label>
                  <select
                    id="aspect-select"
                    value={settings.scaleMode}
                    onChange={(e) => setSettings(prev => ({ ...prev, scaleMode: e.target.value as any }))}
                    className="w-full bg-[#030303] border border-white/10 text-xs text-gray-300 py-2.5 px-2 rounded-lg outline-none focus:border-[#FFD700] transition-colors"
                  >
                    <option value="contain">Original (Aspect 4:3)</option>
                    <option value="stretch">Esticar (Aspect 16:9)</option>
                    <option value="cover">Preencher Corte</option>
                  </select>
                </div>

                {/* CRT shader toggle */}
                <div className="flex flex-col gap-1.5">
                  <span className="text-[11px] font-semibold text-gray-400 font-medium">Modo Vídeo Retrô</span>
                  <button
                    onClick={() => setSettings(prev => ({ ...prev, retroFilter: !prev.retroFilter }))}
                    className={`w-full text-xs font-semibold py-2.5 px-2 rounded-lg border flex items-center justify-center gap-1.5 transition-all ${
                      settings.retroFilter
                        ? 'bg-white/10 border-white/20 text-white shadow-[0_0_8px_rgba(255,255,255,0.05)]'
                        : 'bg-[#030303] border-white/10 text-gray-500 hover:text-gray-300 hover:border-white/20'
                    }`}
                    id="toggle-crt-effect-btn"
                  >
                    <Tv size={14} />
                    <span>{settings.retroFilter ? 'CRT Ativado' : 'CRT Desativado'}</span>
                  </button>
                </div>

              </div>
              
            </div>

            {/* EXPANSION PANEL: GLOBAL CDN PROVIDER SELECTOR */}
            <div className="border-t border-white/10 mt-4 pt-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                <div className="flex items-center gap-1.5 text-gray-400 font-medium">
                  <FolderSync size={13} className="text-gray-300" />
                  <span>Servidor de Distribuição Web (CDN) do Core:</span>
                </div>
                
                <div className="flex gap-2" id="cdn-selector-wrapper">
                  {CDN_PROVIDERS.map((provider) => (
                    <button
                      key={provider.id}
                      onClick={() => handleCdnChange(provider.id)}
                      className={`px-3 py-1.5 rounded-lg border text-[10px] font-bold transition-all ${
                        settings.cdnId === provider.id
                          ? 'bg-white/10 border-white/30 text-white animate-pulse'
                          : 'bg-[#030303] border-white/10 text-gray-500 hover:text-gray-300'
                      }`}
                      title={provider.description}
                      id={`cdn-toggle-${provider.id}`}
                    >
                      {provider.name}
                    </button>
                  ))}
                </div>
              </div>
            </div>

          </div>

        </div>

        {/* RIGHT COLUMN: CONTROLLERS, SELECTION LIBRARY & KNOWLEDGE (Width 5/12) */}
        <div className="lg:col-span-5 flex flex-col gap-6 w-full">
          
          {/* PLAYABLE GAMES GRID & UPLOADER */}
          <GameLibrary
            selectedGameId={selectedGame?.id || null}
            onRomSelected={handleRomSelected}
            isPowerOn={isPowerOn}
            onPowerToggle={setIsPowerOn}
          />

          {/* VIRTUAL ACTIVE CONTROLLER KEYBOARD HIGHLIGHTS */}
          <ControllerGuide />

          {/* TROUBLESHOOT COMPATIBILITY DIAGNOSTICS */}
          <TroubleshootGuide />

        </div>

      </main>
    </div>

    {/* EXQUISITE SYSTEM COMPANION FOOTER BAR */}
    <footer className="h-12 border-t border-white/10 bg-[#050505] px-6 flex items-center justify-between text-[10px] text-gray-500 font-mono uppercase tracking-[0.2em] relative z-20 shrink-0">
      <div className="flex gap-6 items-center">
        <span>FPS: <span className="text-green-500 font-bold">60.00</span></span>
        <span className="hidden sm:inline">CPU: 12%</span>
        <span>AUDIO: {settings.isMuted ? <span className="text-red-500">MUDO</span> : <span className="text-green-500">ESTÉREO</span>}</span>
      </div>
      <div className="flex gap-4 sm:gap-8 font-mono">
        <span>[A] SELECIONAR</span>
        <span>[B] VOLTAR</span>
        <span className="hidden md:inline">[Z] GATILHO</span>
        <span className="hidden md:inline">[START] OPÇÕES</span>
      </div>
    </footer>
  </div>
  );
}
