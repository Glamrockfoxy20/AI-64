/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, FormEvent } from 'react';
import { Play, Check, Search, Globe, ChevronRight } from 'lucide-react';
import { Game } from '../types';
import { DEMO_GAMES } from '../data/games';

interface GameLibraryProps {
  selectedGameId: string | null;
  onRomSelected: (url: string, title: string, id: string) => void;
  isPowerOn: boolean;
  onPowerToggle: (isOn: boolean) => void;
}

export default function GameLibrary({
  selectedGameId,
  onRomSelected,
  isPowerOn,
  onPowerToggle,
}: GameLibraryProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [customUrl, setCustomUrl] = useState('');
  const [customTitle, setCustomTitle] = useState('');

  // Sift down demo games list
  const filteredGames = DEMO_GAMES.filter((game) =>
    game.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    game.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleCustomUrlSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!customUrl) return;

    // Direct url load
    const gameName = customTitle.trim() || 'Link URL Customizado';
    onRomSelected(customUrl, gameName, 'custom-url-rom');
    // Fast boot power on if off
    if (!isPowerOn) {
      onPowerToggle(true);
    }
  };

  const selectGame = (game: Game) => {
    onRomSelected(game.url, game.title, game.id);
    if (!isPowerOn) {
      onPowerToggle(true);
    }
  };

  return (
    <div className="bg-[#0a0a0a] border border-white/10 rounded-2xl p-6 shadow-xl w-full" id="game-library-section">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-4 mb-6">
        <div>
          <h2 className="text-base font-bold text-slate-100 uppercase tracking-tight" id="library-section-title">Biblioteca de Jogos</h2>
          <p className="text-[11px] text-gray-400">Escolha um clássico incluído, envie arquivos locais ou insira um endereço remoto</p>
        </div>
        
        {/* Simple search bar */}
        <div className="relative max-w-xs w-full">
          <Search className="absolute left-3 top-2.5 text-gray-500" size={16} />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Pesquisar clássicos..."
            className="w-full bg-[#030303] border border-white/10 focus:border-white/30 text-xs text-white placeholder-gray-650 rounded-lg py-2 pl-9 pr-4 outline-none transition-colors"
            id="search-library-input"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        {filteredGames.map((game) => {
          const isSelected = selectedGameId === game.id;
          return (
            <div
              key={game.id}
              className={`relative flex flex-col sm:flex-row gap-4 bg-[#030303]/40 hover:bg-[#030303]/80 border rounded-xl p-4 transition-all duration-250 group ${
                isSelected
                  ? 'border-white/35 ring-4 ring-white/5'
                  : 'border-white/10 hover:border-white/20'
              }`}
              id={`game-card-${game.id}`}
            >
              {/* Cover Artwork Image/Visual representation */}
              <div className="w-full sm:w-28 aspect-[4/3] sm:aspect-square rounded-lg overflow-hidden bg-[#090909] border border-white/10 flex-shrink-0 relative">
                <img
                  src={game.coverUrl}
                  alt={game.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 pointer-events-none"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                {game.isHomebrew && (
                  <span className="absolute top-1.5 left-1.5 text-[8px] font-bold tracking-widest bg-white/10 border border-white/25 text-white px-1 py-0.5 rounded uppercase">
                    Homebrew
                  </span>
                )}
              </div>

              {/* Game Metadata Details */}
              <div className="flex flex-col justify-between flex-grow">
                <div>
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <h3 className="text-sm font-bold text-slate-200 group-hover:text-white transition-colors leading-tight">{game.title}</h3>
                    <span className="text-[9px] font-mono font-bold text-gray-500">{game.size}</span>
                  </div>
                  
                  <p className="text-[11px] text-gray-400 leading-relaxed mb-3 line-clamp-2">
                    {game.description}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-3 border-t border-white/5 pt-2.5">
                  <div className="text-[10px] text-gray-500 font-mono">
                    {game.author && <span className="block truncate max-w-[120px]">De: {game.author}</span>}
                    {game.releaseYear && <span>Ano: {game.releaseYear}</span>}
                  </div>

                  <button
                    onClick={() => selectGame(game)}
                    className={`flex items-center gap-1 text-xs py-1.5 px-3 rounded-lg font-semibold transition-all ${
                      isSelected
                        ? 'bg-green-600/10 text-green-400 border border-green-500/30 cursor-default'
                        : 'bg-white text-black hover:bg-gray-200 active:scale-95 shadow-md font-bold'
                    }`}
                    disabled={isSelected}
                    id={`select-game-btn-${game.id}`}
                  >
                    {isSelected ? (
                      <>
                        <Check size={12} />
                        <span>Inserido</span>
                      </>
                    ) : (
                      <>
                        <Play size={12} fill="currentColor" />
                        <span>Jogar</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          );
        })}

        {filteredGames.length === 0 && (
          <div className="col-span-1 md:col-span-2 text-center py-10 border border-dashed border-white/10 rounded-xl bg-white/5">
            <span className="text-gray-500 text-xs">Nenhum jogo pré-instalado corresponde ao filtro de busca.</span>
          </div>
        )}
      </div>

      {/* PASTE ROM URL SUB-SECTION */}
      <div className="border-t border-white/10 pt-6">
        <div className="flex items-center gap-2 mb-4">
          <Globe className="text-white" size={16} />
          <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-300">Carregar de URL Remota (CORS Habilitado)</h3>
        </div>

        <form onSubmit={handleCustomUrlSubmit} className="grid grid-cols-1 sm:grid-cols-12 gap-3" id="custom-url-form">
          <div className="sm:col-span-4">
            <input
              type="text"
              value={customTitle}
              onChange={(e) => setCustomTitle(e.target.value)}
              placeholder="Nome opcional (Ex: Mario Bros)"
              className="w-full bg-[#030303] border border-white/10 focus:border-white/30 text-xs text-white placeholder-gray-600 rounded-lg px-3 py-2.5 outline-none transition-colors"
              id="custom-game-title-input"
            />
          </div>
          <div className="sm:col-span-6">
            <input
              type="url"
              value={customUrl}
              onChange={(e) => setCustomUrl(e.target.value)}
              placeholder="Cole a URL direta do arquivo .z64"
              required
              className="w-full bg-[#030303] border border-white/10 focus:border-white/30 text-xs text-white placeholder-gray-650 rounded-lg px-3 py-2.5 outline-none transition-colors"
              id="custom-game-url-input"
            />
          </div>
          <div className="sm:col-span-2">
            <button
              type="submit"
              className="w-full bg-[#151515] hover:bg-[#202020] active:scale-95 text-white border border-white/10 font-bold py-2.5 px-3 rounded-lg text-xs flex justify-center items-center gap-1 transition-all shadow-md"
              id="load-custom-url-btn"
            >
              <span>Carregar</span>
              <ChevronRight size={14} className="mt-0.5" />
            </button>
          </div>
        </form>
        <p className="text-[10px] text-gray-500 mt-2 leading-relaxed">
          💡 <strong className="text-gray-400">Nota técnica:</strong> A URL informada precisa apontar para um arquivo binário bruto de ROM de Nintendo 64 (extensões `.z64`, `.n64` ou `.v64`) e suportar cabeçalhos de compartilhamento Cross-Origin (CORS). Se o jogo falhar em servidores externos públicos, use o envio de arquivo local acima para contornar restrições.
        </p>
      </div>
    </div>
  );
}
