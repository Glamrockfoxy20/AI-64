/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useRef, DragEvent, ChangeEvent } from 'react';
import { Power, RotateCcw, Upload, FolderOpen, ArrowUpRight } from 'lucide-react';
import { Game } from '../types';

interface N64ConsoleProps {
  selectedGame: Game | null;
  customGameName: string | null;
  onRomSelected: (url: string, title: string, id: string) => void;
  onEject: () => void;
  isPowerOn: boolean;
  setIsPowerOn: (isOn: boolean) => void;
  onReset: () => void;
}

export default function N64Console({
  selectedGame,
  customGameName,
  onRomSelected,
  onEject,
  isPowerOn,
  setIsPowerOn,
  onReset,
}: N64ConsoleProps) {
  const [isDraggingOver, setIsDraggingOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // File Upload Handlers
  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      loadLocalRom(file);
    }
  };

  const loadLocalRom = (file: File) => {
    const extension = file.name.split('.').pop()?.toLowerCase();
    if (['z64', 'n64', 'v64'].includes(extension || '')) {
      const romBlobUrl = URL.createObjectURL(file);
      const cleanName = file.name.replace(/\.[^/.]+$/, ""); // Strip extension
      onRomSelected(romBlobUrl, cleanName, 'uploaded-rom');
    } else {
      alert('Por favor, selecione um arquivo de ROM válido de Nintendo 64 (.z64, .n64 ou .v64).');
    }
  };

  // Drag and Drop Handlers
  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDraggingOver(true);
  };

  const handleDragLeave = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDraggingOver(false);
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDraggingOver(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      loadLocalRom(file);
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  return (
    <div
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className={`relative bg-[#0a0a0a] border rounded-3xl p-6 shadow-2xl transition-all duration-300 ${
        isDraggingOver
          ? 'border-white/40 ring-4 ring-white/10 bg-[#0d0d0d]/95 scale-[1.01]'
          : 'border-white/10 bg-[#0a0a0a]/90'
      }`}
      id="n64-hardware-console"
    >
      {/* Drag Over Overlay Alert */}
      {isDraggingOver && (
        <div className="absolute inset-0 z-30 bg-black/90 backdrop-blur-sm rounded-3xl border-2 border-dashed border-white/30 flex flex-col items-center justify-center text-center animate-fade-in">
          <Upload className="text-white animate-bounce mb-3" size={48} />
          <h3 className="text-lg font-bold text-white">Solte seu ROM aqui!</h3>
          <p className="text-sm text-gray-400 mt-1 max-w-sm">Suporta arquivos .z64, .n64 e .v64 de alta fidelidade</p>
        </div>
      )}

      {/* Header Badge */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          {/* Virtual N badge logo style */}
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#E4000F] via-[#0051C3] to-[#FFD700] p-[2px]">
            <div className="w-full h-full bg-[#050505] rounded-[6px] flex items-center justify-center font-black text-white text-xs tracking-tighter">
              64
            </div>
          </div>
          <div>
            <h2 className="text-sm font-bold tracking-widest text-slate-100 uppercase" id="hardware-console-badge-title">Console Físico</h2>
            <p className="text-[10px] font-mono text-[#FFD700] uppercase tracking-widest leading-none">Chassis Rev. Wasm</p>
          </div>
        </div>

        {/* LED Indicator Light */}
        <div className="flex items-center gap-2 bg-white/5 border border-white/10 px-3 py-1 rounded-full">
          <span className="text-[9px] font-mono text-gray-400 uppercase">LED STATUS</span>
          <div className="relative flex h-2 w-2">
            {isPowerOn && (
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
            )}
            <span
              className={`relative inline-flex rounded-full h-2 w-2 transition-colors duration-300 ${
                isPowerOn ? 'bg-red-500 shadow-[0_0_8px_#ef4444]' : 'bg-red-950 border border-red-900'
              }`}
            />
          </div>
        </div>
      </div>

      {/* Main Console Deck structure */}
      <div className="bg-[#030303]/90 rounded-2xl border border-white/10 p-6 flex flex-col gap-6">
        
        {/* CARTRIDGE SLOT AREA */}
        <div className="relative flex flex-col items-center">
          <div className="w-full h-11 bg-[#090909] border border-white/10 rounded-xl relative shadow-inner overflow-visible flex items-center justify-center">
            {/* The actual insertion slit */}
            <div className="w-[96%] h-2 bg-black rounded-full shadow-[0_4px_10px_rgba(0,0,0,0.9)] relative z-10 overflow-hidden" />
            
            {/* Dynamic Sliding Cartridge component */}
            {selectedGame ? (
              <div className="absolute -top-[52px] z-20 w-44 h-16 bg-neutral-400/95 border border-neutral-500 rounded-t-xl rounded-b-sm shadow-[0_10px_15px_rgba(0,0,0,0.5)] flex flex-col items-center justify-between pb-1 transition-all duration-300 animate-slide-down">
                {/* Cartridge Sticker label */}
                <div className="w-[90%] h flex-grow bg-[#050505] border border-white/10 rounded mt-1.5 overflow-hidden flex flex-col relative justify-center">
                  {/* Decorative stripe */}
                  <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-red-500 via-yellow-500 to-blue-500" />
                  <div className="text-[9px] font-bold text-slate-100 truncate px-2 text-center select-none font-sans tracking-tight leading-normal mt-0.5" title={customGameName || selectedGame.title}>
                    {customGameName || selectedGame.title}
                  </div>
                  <div className="text-[7px] text-gray-500 text-center uppercase tracking-widest select-none leading-none mb-0.5">
                    {selectedGame.isHomebrew ? 'Homebrew' : 'Original ROM'}
                  </div>
                </div>
                {/* Cartridge details handle */}
                <div className="flex gap-2 text-[7px] text-gray-600 font-mono select-none px-2 justify-between w-full">
                  <span>{selectedGame.size}</span>
                  <span>PAL/NTSC</span>
                </div>
              </div>
            ) : (
              // Prompt helper when empty
              <button
                onClick={triggerFileInput}
                className="absolute inset-x-0 inset-y-0 z-10 flex items-center justify-center gap-1.5 text-xs text-gray-500 hover:text-gray-300 font-mono uppercase tracking-wider transition-colors"
                id="insert-cartridge-btn"
              >
                <FolderOpen size={14} />
                <span>Inserir Cartucho</span>
              </button>
            )}

            {/* Behind Cartridge eject buttons if installed */}
            {selectedGame && (
              <button
                onClick={onEject}
                className="absolute -right-3 top-[-10px] z-30 p-1.5 bg-[#1a1a1a] hover:bg-red-950 border border-white/15 hover:border-red-600 text-gray-450 hover:text-red-200 rounded-full transition-colors font-mono shadow-md"
                title="Ejetar Cartucho"
                id="eject-cartridge-icon-btn"
              >
                <ArrowUpRight size={14} />
              </button>
            )}
          </div>
          <span className="text-[9px] font-mono text-gray-650 mt-2 tracking-wide uppercase">Slot de Entrada de Cartuchos</span>
        </div>

        {/* CONTROLS BAR: POWER AND RESET */}
        <div className="grid grid-cols-2 gap-4 items-center">
          
          {/* SLIDER 1: POWER SWITCH */}
          <div className="bg-[#090909] border border-white/10 p-3 rounded-xl flex items-center justify-between">
            <div className="flex flex-col">
              <span className="text-[10px] font-mono text-gray-400 uppercase leading-none font-bold">Power</span>
              <span className="text-[8px] font-mono text-gray-650 mt-0.5 leading-none uppercase">Interruptor</span>
            </div>
            
            {/* Custom Interactive Switch Slider */}
            <button
              onClick={() => setIsPowerOn(!isPowerOn)}
              className={`w-14 h-7 rounded-full p-1 transition-colors duration-300 outline-none flex items-center ${
                isPowerOn ? 'bg-red-600 shadow-[inset_0_2px_4px_rgba(0,0,0,0.4)]' : 'bg-black'
              }`}
              id="power-switch-button"
            >
              <div
                className={`w-5 h-5 rounded-full bg-neutral-300 border border-neutral-400 shadow-md transform transition-transform duration-300 flex items-center justify-center ${
                  isPowerOn ? 'translate-x-7 bg-white' : 'translate-x-0'
                }`}
              >
                <Power size={10} className={isPowerOn ? 'text-red-600 font-bold' : 'text-gray-650'} />
              </div>
            </button>
          </div>

          {/* BUTTON 2: CRITICAL RESET */}
          <div className="bg-[#090909] border border-white/10 p-3 rounded-xl flex items-center justify-between">
            <div className="flex flex-col">
              <span className="text-[10px] font-mono text-gray-400 uppercase leading-none font-bold">Reset</span>
              <span className="text-[8px] font-mono text-gray-650 mt-0.5 leading-none uppercase">Reinicializar</span>
            </div>

            {/* Clickable Action Button */}
            <button
              onClick={onReset}
              disabled={!isPowerOn || !selectedGame}
              className={`w-11 h-11 rounded-full flex items-center justify-center border transition-all duration-100 ${
                isPowerOn && selectedGame
                  ? 'bg-white/5 hover:bg-white/10 active:scale-90 border-white/20 text-[#FFD700] shadow-[0_0_10px_rgba(255,255,255,0.05)]'
                  : 'bg-black border-white/5 text-gray-750 cursor-not-allowed opacity-50'
              }`}
              title="Reiniciar jogo carregado"
              id="reset-console-trigger-btn"
            >
              <RotateCcw size={18} className={isPowerOn && selectedGame ? 'animate-none' : ''} />
            </button>
          </div>

        </div>

      </div>

      {/* Hidden File uploads inputs */}
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        accept=".z64,.n64,.v64"
        className="hidden"
        id="hidden-rom-file-picker"
      />

      {/* Small informative baseline footer */}
      <div className="mt-4 flex items-center justify-between text-[10px] text-gray-500 font-mono px-2">
        <span className="flex items-center gap-1.5">
          <Upload size={12} className="text-white" />
          <span>Arraste ou selecione arquivos locais .z64</span>
        </span>
        <span className="text-[9px] uppercase border border-white/10 rounded px-1.5 py-0.5 max-w-[120px] truncate" title={customGameName || selectedGame?.title || 'Esperando'}>
          {customGameName ? 'Upload Ativo' : selectedGame ? 'Cartucho Inserido' : 'Sem Jogo'}
        </span>
      </div>
    </div>
  );
}
