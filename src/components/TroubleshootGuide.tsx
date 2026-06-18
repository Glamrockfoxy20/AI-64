/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { HelpCircle, AlertTriangle, Cpu, Keyboard, RefreshCw } from 'lucide-react';

export default function TroubleshootGuide() {
  return (
    <div className="bg-[#0a0a0a] border border-white/10 rounded-2xl p-6 shadow-xl w-full" id="troubleshoot-guide-container">
      <div className="flex items-center gap-3 border-b border-white/10 pb-4 mb-6">
        <div className="p-2 bg-[#FFD700]/10 text-[#FFD700] rounded-lg">
          <HelpCircle size={22} id="troubleshoot-icon" />
        </div>
        <div>
          <h2 className="text-base font-bold text-slate-100 uppercase tracking-tight" id="troubleshoot-title">Guia de Solução de Problemas</h2>
          <p className="text-[11px] text-gray-400">Dicas rápidas para resolver qualquer instabilidade no emulador</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* CORS / Game Loading */}
        <div className="bg-[#030303]/40 p-4 rounded-xl border border-white/10 flex gap-3">
          <div className="text-[#FFD700] mt-1 flex-shrink-0">
            <AlertTriangle size={18} />
          </div>
          <div>
            <h3 className="font-semibold text-slate-200 text-sm mb-1">O jogo remoto não carrega? (Erro de CORS)</h3>
            <p className="text-xs text-gray-400 leading-relaxed">
              Alguns provedores de arquivos bloqueiam conexões externas (CORS). Se o jogo remoto não carregar ou ficar em loop infinito, <strong className="text-white font-medium underline decoration-[#FFD700]/40">baixe o arquivo .z64 desejado no seu PC</strong> e arraste/solte no slot de cartuchos do console. O carregamento de arquivos locais funciona 100% das vezes e roda diretamente no seu navegador de forma segura!
            </p>
          </div>
        </div>

        {/* Keyboard Focus */}
        <div className="bg-[#030303]/40 p-4 rounded-xl border border-white/10 flex gap-3">
          <div className="text-blue-400 mt-1 flex-shrink-0">
            <Keyboard size={18} />
          </div>
          <div>
            <h3 className="font-semibold text-slate-200 text-sm mb-1">Os controles do teclado não respondem?</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Para que os atalhos de teclado (W, A, S, D, X, C, etc.) funcionem, você precisa <strong className="text-white font-medium underline decoration-blue-500/40">dar um clique dentro da área do jogo</strong>. Isso transfere o foco de entrada do navegador para a instância WebAssembly do emulador. Caso abra outro painel, basta clicar no jogo novamente para retroceder o foco.
            </p>
          </div>
        </div>

        {/* WebGL Performance */}
        <div className="bg-[#030303]/40 p-4 rounded-xl border border-white/10 flex gap-3">
          <div className="text-green-400 mt-1 flex-shrink-0">
            <Cpu size={18} />
          </div>
          <div>
            <h3 className="font-semibold text-slate-200 text-sm mb-1">O jogo está lento ou com áudio travando?</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              O núcleo Mupen64Plus exige renderização WebGL 2.0. Verifique se o recurso de <strong className="text-green-400">Aceleração de Hardware por GPU</strong> está ativado nas configurações do seu navegador (Ajustes &gt; Sistema) e se os drivers de placa de vídeo do seu sistema operacional estão devidamente atualizados.
            </p>
          </div>
        </div>

        {/* Refreshing and Saving states */}
        <div className="bg-[#030303]/40 p-4 rounded-xl border border-white/10 flex gap-3">
          <div className="text-violet-405 mt-1 flex-shrink-0">
            <RefreshCw size={18} />
          </div>
          <div>
            <h3 className="font-semibold text-slate-200 text-sm mb-1">Salvando e Recarregando o progresso (Save States)</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              O painel de controles interno do emulador (localizado na barra inferior do jogo) permite criar **Save States** temporários ou fazer o download e upload de arquivos de salvamento no seu computador de forma fácil. Use-os para nunca perder seu progresso!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
