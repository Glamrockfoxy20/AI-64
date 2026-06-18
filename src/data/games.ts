/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Game, CdnProvider, KeyMapping } from '../types';

// Curated selection of lightweight, safe, public domain or open source N64 ROMs.
// Since these are hosted on public open github repos, they are fast to load.
export const DEMO_GAMES: Game[] = [
  {
    id: 'n64-diagnostic-test',
    title: 'N64 Diagnostic Test ROM',
    description: 'Um utilitário de diagnóstico clássico usado para testar botões do controle, joystick analógico, canais de áudio estéreo, preenchimento de tela e cores da GPU do Nintendo 64. Ideal para verificar o emulador e calibrar seus botões!',
    url: 'https://raw.githubusercontent.com/sanni/cartreader/master/pkgs/n64_test_rom.z64',
    size: '1.0 MB',
    coverUrl: 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=450&auto=format&fit=crop&q=80', // Retro gaming aesthetic
    isHomebrew: true,
    author: 'sanni (Hardware/Software Dev)',
    releaseYear: '2018'
  },
  {
    id: 'flappy-bird-64',
    title: 'Flappy Bird 64',
    description: 'A clássica recriação em homebrew do famoso jogo Flappy Bird, compilada nativamente para a arquitetura do Nintendo 64 usando o kit de desenvolvimento de código aberto libdragon. Viciante e perfeito para jogatinas rápidas!',
    url: 'https://raw.githubusercontent.com/Gistrecly/N64-Emulators-Roms/main/FlappyBird64.z64',
    size: '150 KB',
    coverUrl: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=450&auto=format&fit=crop&q=80', // Classic console vibes
    isHomebrew: true,
    author: 'Shonumi',
    releaseYear: '2014'
  }
];

// EmulatorJS public CDNs configuration. This allows the user to switch if one is slow or blocked.
export const CDN_PROVIDERS: CdnProvider[] = [
  {
    id: 'emulatorjs-org',
    name: 'EmulatorJS Oficial (Recomendado)',
    url: 'https://cdn.emulatorjs.org/stable/data/',
    description: 'Servidor CDN oficial da comunidade EmulatorJS. Oferece a melhor compatibilidade e as últimas correções de bugs.'
  },
  {
    id: 'data-emulatorjs',
    name: 'EmulatorJS Data Mirror (Alternativo)',
    url: 'https://data.emulatorjs.org/stable/data/',
    description: 'Servidor mirror alternativo de alta velocidade para quando a rede principal estiver instável.'
  }
];

// Standard keyboard layout mapped to physical N64 buttons.
export const KEYBOARD_MAPPINGS: KeyMapping[] = [
  {
    keyboardKey: 'Setas (↑ ↓ ← →)',
    n64Button: 'D-Pad (Direcional)',
    description: 'Navegação em menus ou movimento rígido clássico.',
    category: 'Direcional'
  },
  {
    keyboardKey: 'W / S / A / D',
    n64Button: 'Alavanca Analógica (3D)',
    description: 'Joystick analógico principal. Movimentação suave em 3D.',
    category: 'Analógico'
  },
  {
    keyboardKey: 'X',
    n64Button: 'Boão A (Azul)',
    description: 'Ação principal, confirmar decisões ou pular.',
    category: 'Botões Principais'
  },
  {
    keyboardKey: 'C',
    n64Button: 'Botão B (Verde)',
    description: 'Ação secundária, cancelar, correr ou atacar.',
    category: 'Botões Principais'
  },
  {
    keyboardKey: 'Z',
    n64Button: 'Gatilho Z (Traseiro)',
    description: 'Gatilho traseiro inferior do controle, agachar ou atirar.',
    category: 'Especiais'
  },
  {
    keyboardKey: 'Enter',
    n64Button: 'START',
    description: 'Pausa o jogo, acessa o menu interno ou inicia a partida.',
    category: 'Especiais'
  },
  {
    keyboardKey: 'A',
    n64Button: 'Botão L',
    description: 'Botão de ombro esquerdo clássico do controle.',
    category: 'Especiais'
  },
  {
    keyboardKey: 'S',
    n64Button: 'Botão R',
    description: 'Botão de ombro direito, mirar ou defender.',
    category: 'Especiais'
  },
  {
    keyboardKey: 'I / K / J / L',
    n64Button: 'Botões C (Amarelos: C-Up, C-Down, C-Left, C-Right)',
    description: 'Controle de câmera, itens secundários ou ações de ângulo de visão.',
    category: 'Direcional'
  },
  {
    keyboardKey: 'F',
    n64Button: 'Militar Tela Inteira (Fullscreen)',
    description: 'Amplia a área de simulação para cobrir toda a tela.',
    category: 'Menu'
  },
  {
    keyboardKey: 'P',
    n64Button: 'Menu do Emulador',
    description: 'Pausa a emulação e abre as configurações do núcleo.',
    category: 'Menu'
  }
];
