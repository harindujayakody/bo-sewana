import type { StyleSpecification } from '@maplibre/maplibre-gl-style-spec';

import palette from './palette.json';

export const TILES_URL = 'https://tiles.openfreemap.org/planet';

/**
 * A plain base map in the app's colours: land, water, roads and towns.
 * Town names are in English because MapLibre cannot draw joined Sinhala letters.
 */
export function mapStyle(scheme: 'light' | 'dark'): StyleSpecification {
  const colors = palette[scheme];
  const water = scheme === 'dark' ? '#16243F' : '#BFE0F5';
  const wood = scheme === 'dark' ? '#172119' : '#DDF0DA';
  const source = 'openmaptiles';

  return {
    version: 8,
    sources: { [source]: { type: 'vector', url: TILES_URL } },
    glyphs: 'https://tiles.openfreemap.org/fonts/{fontstack}/{range}.pbf',
    layers: [
      { id: 'land', type: 'background', paint: { 'background-color': colors.background } },
      {
        id: 'wood',
        type: 'fill',
        source,
        'source-layer': 'landcover',
        filter: ['==', ['get', 'class'], 'wood'],
        paint: { 'fill-color': wood },
      },
      {
        id: 'water',
        type: 'fill',
        source,
        'source-layer': 'water',
        paint: { 'fill-color': water },
      },
      {
        id: 'rivers',
        type: 'line',
        source,
        'source-layer': 'waterway',
        paint: { 'line-color': water, 'line-width': 1.2 },
      },
      {
        id: 'small-roads',
        type: 'line',
        source,
        'source-layer': 'transportation',
        minzoom: 11,
        filter: ['in', ['get', 'class'], ['literal', ['secondary', 'tertiary', 'minor', 'service']]],
        paint: { 'line-color': colors.border, 'line-width': 1.2 },
      },
      {
        id: 'main-roads',
        type: 'line',
        source,
        'source-layer': 'transportation',
        filter: ['in', ['get', 'class'], ['literal', ['motorway', 'trunk', 'primary']]],
        paint: {
          'line-color': colors.border,
          'line-width': ['interpolate', ['linear'], ['zoom'], 6, 0.8, 12, 3.5],
        },
      },
      {
        id: 'towns',
        type: 'symbol',
        source,
        'source-layer': 'place',
        filter: ['in', ['get', 'class'], ['literal', ['city', 'town']]],
        layout: {
          'text-field': ['coalesce', ['get', 'name:en'], ['get', 'name:latin']],
          'text-font': ['Noto Sans Regular'],
          'text-size': 14,
        },
        paint: {
          'text-color': colors['muted-foreground'],
          'text-halo-color': colors.background,
          'text-halo-width': 1.5,
        },
      },
    ],
  };
}
