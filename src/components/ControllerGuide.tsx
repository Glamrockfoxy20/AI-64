/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Gamepad2, Info } from 'lucide-react';
import { KEYBOARD_MAPPINGS } from '../data/games';

export default function ControllerGuide() {
  const [activeControls, setActiveControls] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't register gameplay keys if user is focused on typing a URL or uploading files
      if (
        document.activeElement?.tagName === 'INPUT' ||
        document.activeElement?.tagName === 'TEXTAREA'
      ) {
        return;
      }

      const key = e.key.toLowerCase();
      const code = e.code;

      let buttonId = '';

      // Map to controller button IDs
      if (key === 'arrowup') buttonId = 'dpad-up';
      else if (key === 'arrowdown') buttonId = 'dpad-down';
      else if (key === 'arrowleft') buttonId = 'dpad-left';
      else if (key === 'arrowright') buttonId = 'dpad-right';
      else if (key === 'w') buttonId = 'analog-up';
      else if (key === 's') buttonId = 'analog-down';
      else if (key === 'a') buttonId = 'analog-left';
      else if (key === 'd') buttonId = 'analog-right';
      else if (key === 'x') buttonId = 'btn-a';
      else if (key === 'c') buttonId = 'btn-b';
      else if (key === 'z') buttonId = 'btn-z';
      else if (key === 'enter') buttonId = 'btn-start';
      else if (key === 'q') buttonId = 'btn-l';
      else if (key === 'e') buttonId = 'btn-r';
      else if (key === 'i') buttonId = 'c-up';
      else if (key === 'k') buttonId = 'c-down';
      else if (key === 'j') buttonId = 'c-left';
      else if (key === 'l') buttonId = 'c-right';

      if (buttonId) {
        // Prevent default browser scrolling when using game keys
        if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' '].includes(e.key)) {
          e.preventDefault();
        }
        setActiveControls((prev) => ({ ...prev, [buttonId]: true }));
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      const key = e.key.toLowerCase();
      let buttonId = '';

      if (key === 'arrowup') buttonId = 'dpad-up';
      else if (key === 'arrowdown') buttonId = 'dpad-down';
      else if (key === 'arrowleft') buttonId = 'dpad-left';
      else if (key === 'arrowright') buttonId = 'dpad-right';
      else if (key === 'w') buttonId = 'analog-up';
      else if (key === 's') buttonId = 'analog-down';
      else if (key === 'a') buttonId = 'analog-left';
      else if (key === 'd') buttonId = 'analog-right';
      else if (key === 'x') buttonId = 'btn-a';
      else if (key === 'c') buttonId = 'btn-b';
      else if (key === 'z') buttonId = 'btn-z';
      else if (key === 'enter') buttonId = 'btn-start';
      else if (key === 'q') buttonId = 'btn-l';
      else if (key === 'e') buttonId = 'btn-r';
      else if (key === 'i') buttonId = 'c-up';
      else if (key === 'k') buttonId = 'c-down';
      else if (key === 'j') buttonId = 'c-left';
      else if (key === 'l') buttonId = 'c-right';

      if (buttonId) {
        setActiveControls((prev) => ({ ...prev, [buttonId]: false }));
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, []);

  return (
    <div className="bg-[#0a0a0a] border border-white/10 rounded-2xl p-6 shadow-xl w-full" id="controller-guide-container">
      <div className="flex items-center gap-3 border-b border-white/10 pb-4 mb-6">
        <div className="p-2 bg-[#FFD700]/10 text-[#FFD700] rounded-lg">
          <Gamepad2 size={22} id="guide-icon" />
        </div>
        <div>
          <h2 className="text-base font-bold text-slate-100 uppercase tracking-tight" id="controls-title">Controle Interativo de Teste</h2>
          <p className="text-[11px] text-gray-400">Pressione as teclas do seu teclado para ver os botões correspondentes acenderem!</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* N64 SVG Controller Graphic */}
        <div className="lg:col-span-5 flex justify-center items-center py-4 bg-[#030303]/40 rounded-xl border border-white/10 relative">
          <svg
            viewBox="0 0 300 280"
            className="w-full max-w-[260px] drop-shadow-[0_0_15px_rgba(255,255,255,0.02)]"
            id="n64-controller-svg"
          >
            {/* Left Wing / Handle */}
            <path
              d="M30,100 C35,170 65,220 75,230 C85,240 100,240 100,210 C100,180 82,130 80,100 Z"
              fill="#52397a" /* Semi Atomic Purple */
              stroke="#6d28d9"
              strokeWidth="2"
            />
            {/* Right Wing / Handle */}
            <path
              d="M270,100 C265,170 235,220 225,230 C215,240 200,240 200,210 C200,180 218,130 220,100 Z"
              fill="#52397a"
              stroke="#6d28d9"
              strokeWidth="2"
            />
            {/* Middle Prong Handle */}
            <path
              d="M135,110 C135,190 140,255 150,260 C160,255 165,190 165,110 Z"
              fill="#432c63"
              stroke="#6d28d9"
              strokeWidth="2"
            />

            {/* Central Round Hub */}
            <path
              d="M60,100 Q150,55 240,100 C240,130 220,165 180,165 L120,165 C80,165 60,130 60,100 Z"
              fill="#5e418c"
              stroke="#6d28d9"
              strokeWidth="2"
            />

            {/* Top L and R shoulder Bumpers */}
            <rect
              x="50"
              y="60"
              width="50"
              height="15"
              rx="4"
              fill={activeControls['btn-l'] ? '#10b981' : '#2e1e3f'}
              stroke="#6d28d9"
              strokeWidth="1.5"
              className="transition-all duration-100"
            />
            <text x="75" y="70" fill="#f8fafc" fontSize="8" fontWeight="bold" textAnchor="middle">L</text>

            <rect
              x="200"
              y="60"
              width="50"
              height="15"
              rx="4"
              fill={activeControls['btn-r'] ? '#10b981' : '#2e1e3f'}
              stroke="#6d28d9"
              strokeWidth="1.5"
              className="transition-all duration-100"
            />
            <text x="225" y="70" fill="#f8fafc" fontSize="8" fontWeight="bold" textAnchor="middle">R</text>

            {/* START BUTTON (Red in center) */}
            <circle
              cx="150"
              cy="110"
              r="10"
              fill={activeControls['btn-start'] ? '#ef4444' : '#b91c1c'}
              stroke="#7f1d1d"
              strokeWidth="1"
              id="start-button-svg"
              className="transition-all duration-100 cursor-pointer"
            />
            <text x="150" y="128" fill="#f8fafc" fontSize="7" fontWeight="bold" textAnchor="middle">START</text>

            {/* D-PAD (On the left prong) */}
            <g transform="translate(85, 115)">
              {/* Backing circle */}
              <circle cx="0" cy="0" r="22" fill="#201533" />
              {/* Vertical bar */}
              <rect
                x="-6"
                y="-18"
                width="12"
                height="36"
                rx="2"
                fill="#150f24"
              />
              {/* Horizontal bar */}
              <rect
                x="-18"
                y="-6"
                width="36"
                height="12"
                rx="2"
                fill="#150f24"
              />
              {/* Dpad Directions indicators */}
              <path
                d="M -5 -12 L 0 -17 L 5 -12 Z"
                fill={activeControls['dpad-up'] ? '#38bdf8' : '#64748b'}
              />
              <path
                d="M -5 12 L 0 17 L 5 12 Z"
                fill={activeControls['dpad-down'] ? '#38bdf8' : '#64748b'}
              />
              <path
                d="M -12 -5 L -17 0 L -12 5 Z"
                fill={activeControls['dpad-left'] ? '#38bdf8' : '#64748b'}
              />
              <path
                d="M 12 -5 L 17 0 L 12 5 Z"
                fill={activeControls['dpad-right'] ? '#38bdf8' : '#64748b'}
              />
            </g>

            {/* ANALOG STICK (Center horn) */}
            <g transform="translate(150, 160)">
              {/* Base plate */}
              <circle cx="0" cy="0" r="24" fill="#201533" stroke="#4c1d95" strokeWidth="1" />
              {/* Internal ridges for grip */}
              <circle cx="0" cy="0" r="16" fill="none" stroke="#251a3d" strokeWidth="1.5" strokeDasharray="3 3" />
              
              {/* The dynamic grey joystick */}
              <g
                transform={`translate(
                  ${activeControls['analog-left'] ? -10 : activeControls['analog-right'] ? 10 : 0}, 
                  ${activeControls['analog-up'] ? -10 : activeControls['analog-down'] ? 10 : 0}
                )`}
                className="transition-transform duration-100"
              >
                <circle cx="0" cy="0" r="13" fill="#cbd5e1" stroke="#94a3b8" strokeWidth="1.5" />
                <circle cx="0" cy="0" r="8" fill="#94a3b8" />
                {/* Visual thumb grip lines */}
                <line x1="-5" y1="0" x2="5" y2="0" stroke="#cbd5e1" strokeWidth="1" />
                <line x1="0" y1="-5" x2="0" y2="5" stroke="#cbd5e1" strokeWidth="1" />
              </g>
            </g>

            {/* BUTTONS A (Blue) and B (Green) */}
            {/* Button B */}
            <circle
              cx="198"
              cy="135"
              r="9"
              fill={activeControls['btn-b'] ? '#34d399' : '#059669'}
              stroke="#065f46"
              strokeWidth="1"
            />
            <text x="198" y="138" fill="#f8fafc" fontSize="8" fontWeight="bold" textAnchor="middle">B</text>

            {/* Button A */}
            <circle
              cx="214"
              cy="151"
              r="9"
              fill={activeControls['btn-a'] ? '#60a5fa' : '#2563eb'}
              stroke="#1e40af"
              strokeWidth="1"
            />
            <text x="214" y="154" fill="#f8fafc" fontSize="8" fontWeight="bold" textAnchor="middle">A</text>

            {/* C-BUTTONS YELOW ONES */}
            <g transform="translate(225, 108)">
              {/* Back plate */}
              <circle cx="0" cy="0" r="21" fill="#201533" />
              
              {/* C-Up */}
              <circle
                cx="0"
                cy="-11"
                r="6.5"
                fill={activeControls['c-up'] ? '#fbbf24' : '#b45309'}
                stroke="#d97706"
                strokeWidth="0.5"
              />
              <path d="M -3 -10 L 0 -13 L 3 -10 Z" fill="#150f24" />

              {/* C-Down */}
              <circle
                cx="0"
                cy="11"
                r="6.5"
                fill={activeControls['c-down'] ? '#fbbf24' : '#b45309'}
                stroke="#d97706"
                strokeWidth="0.5"
              />
              <path d="M -3 10 L 0 13 L 3 10 Z" fill="#150f24" />

              {/* C-Left */}
              <circle
                cx="-11"
                cy="0"
                r="6.5"
                fill={activeControls['c-left'] ? '#fbbf24' : '#b45309'}
                stroke="#d97706"
                strokeWidth="0.5"
              />
              <path d="M -10 -3 L -13 0 L -10 3 Z" fill="#150f24" />

              {/* C-Right */}
              <circle
                cx="11"
                cy="0"
                r="6.5"
                fill={activeControls['c-right'] ? '#fbbf24' : '#b45309'}
                stroke="#d97706"
                strokeWidth="0.5"
              />
              <path d="M 10 -3 L 13 0 L 10 3 Z" fill="#150f24" />

              <text x="0" y="3" fill="#fbbf24" fontSize="7" fontWeight="bold" textAnchor="middle">C</text>
            </g>

            {/* Back Trigger Indicator (Z) - floating side graphic */}
            <g transform="translate(30, 240)">
              <rect
                x="0"
                y="0"
                width="34"
                height="15"
                rx="3"
                fill={activeControls['btn-z'] ? '#f43f5e' : '#1e1e38'}
                stroke="#e11d48"
                strokeWidth="1.5"
              />
              <text x="17" y="11" fill="#f8fafc" fontSize="8" fontWeight="bold" textAnchor="middle">Trigger Z</text>
            </g>
          </svg>
        </div>

        {/* Dynamic keyboard lookup details */}
        <div className="lg:col-span-7 flex flex-col gap-4">
          <div className="bg-[#030303]/60 p-4 rounded-xl border border-white/10">
            <div className="flex gap-2 items-center text-[#FFD700] mb-2">
              <Info size={16} />
              <span className="text-xs font-semibold uppercase tracking-wider">Como Jogar no Teclado</span>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-sm">
              <div className="flex justify-between border-b border-white/5 py-1">
                <span className="text-slate-400 font-medium">Alavanca 3D (Mover)</span>
                <span className="text-[#FFD700] font-mono font-bold">W, A, S, D</span>
              </div>
              <div className="flex justify-between border-b border-white/5 py-1">
                <span className="text-slate-400 font-medium">Botão A (Ação/Pulo)</span>
                <span className="text-[#FFD700] font-mono font-bold">Teclado X</span>
              </div>
              <div className="flex justify-between border-b border-white/5 py-1">
                <span className="text-slate-400 font-medium">Botão B (Atacar/Correr)</span>
                <span className="text-[#FFD700] font-mono font-bold">Teclado C</span>
              </div>
              <div className="flex justify-between border-b border-white/5 py-1">
                <span className="text-slate-400 font-medium">Gatilho Z (Agachar)</span>
                <span className="text-[#FFD700] font-mono font-bold">Teclado Z</span>
              </div>
              <div className="flex justify-between border-b border-white/5 py-1">
                <span className="text-slate-400 font-medium">Botão START</span>
                <span className="text-[#FFD700] font-mono font-bold">ENTER</span>
              </div>
              <div className="flex justify-between border-b border-white/5 py-1">
                <span className="text-slate-400 font-medium">Triggers L / R</span>
                <span className="text-[#FFD700] font-mono font-bold">Teclado Q / E</span>
              </div>
              <div className="flex justify-between border-b border-white/5 py-1">
                <span className="text-slate-400 font-medium">Direcional Clássico (D-Pad)</span>
                <span className="text-[#FFD700] font-mono font-bold">Setas do Teclado</span>
              </div>
              <div className="flex justify-between border-b border-white/5 py-1">
                <span className="text-slate-400 font-medium">Botões C Amarelos</span>
                <span className="text-[#FFD700] font-mono font-bold">I, K, J, L</span>
              </div>
            </div>
          </div>

          <div className="text-xs text-gray-500 leading-relaxed bg-[#030303]/20 p-3 rounded-lg border border-white/5">
            💡 <strong className="text-gray-400">Dica de Compatibilidade:</strong> O emulador suporta <strong className="text-gray-400">Controles do Xbox/PlayStation</strong> nativamente! Basta plugar via USB ou conectar via Bluetooth, e o navegador detectará automaticamente o Gamepad para jogar!
          </div>
        </div>
      </div>
    </div>
  );
}
