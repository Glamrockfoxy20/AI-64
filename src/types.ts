/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Game {
  id: string;
  title: string;
  description: string;
  url: string;
  size: string;
  coverUrl: string;
  isHomebrew: boolean;
  author?: string;
  releaseYear?: string;
}

export interface CdnProvider {
  id: string;
  name: string;
  url: string;
  description: string;
}

export interface EmulatorSettings {
  volume: number;
  isMuted: boolean;
  cdnId: string;
  scaleMode: 'contain' | 'stretch' | 'cover';
  showVirtualController: boolean;
  retroFilter: boolean;
}

export interface KeyMapping {
  keyboardKey: string;
  n64Button: string;
  description: string;
  category: 'Direcional' | 'Analógico' | 'Botões Principais' | 'Especiais' | 'Menu';
}
