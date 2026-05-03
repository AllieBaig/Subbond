import { VersionEntry } from '../types';

export const APP_HISTORY: VersionEntry[] = [
  {
    version: '1.8.2',
    date: '2024-05-24',
    changes: {
      added: [
        'Safe Idle (iOS Heartbeat) stabilizer for background idle',
        'Time-Based Automation Steps editor (Volume/Hz triggers)',
        'AI Node placement rules reconnection',
        'Adaptive Depth Node logic binding'
      ],
      improved: [
        'Audio Engine stability on iOS 16 (iPhone 8 legacy fix)',
        'Intelligence Dashboard state persistence',
        'Service Worker fetch rules exclusion for blobs'
      ],
      fixed: [
        'Orphan feature logic for Time Automation',
        'Heartbeat volume control disconnect',
        'Auto-Organizer UI rule visual feedback'
      ]
    }
  },
  {
    version: '1.8.1',
    date: '2026-05-03',
    changes: {
      added: [
        'Universal Heatmap Tracking for all 12 Parallel Layers',
        'Advanced Recovery Logic for Background Hz Layers (iOS 16)',
        'Enhanced Feature Intelligence Predictor in Auto Organizer'
      ],
      improved: [
        'Improved self-heal timing for frozen audio states on iPhone 8',
        'Optimized parallel audio mix stabilization with safety clipping'
      ]
    }
  },
  {
    version: '1.8.0',
    date: '2026-05-03',
    changes: {
      added: [
        'Advanced Self-Heal Engine for Main Audio (iOS 16 Optimized)',
        'Reactive Stall Detection and Auto-Recovery for iPhone 8',
        'Hardware Buffer Unlocking on first user interaction'
      ],
      improved: [
        'Enhanced background persistence during app suspension',
        'Refined readyState validation for stable track transitions',
        'Optimized Heartbeat logic to prevent iOS audio process sleep'
      ]
    }
  },
  {
    version: '1.7.0',
    date: '2026-05-03',
    changes: {
      added: [
        'Version History Import & Export system',
        'JSON and TXT export support for update logs',
        'Safe merge logic for history imports (Append-only)',
        'Import/Export status tracking with timestamps'
      ],
      improved: [
        'Organized Version History UI with nested tools',
        'Lightweight file parsing for iPhone 8 stability'
      ]
    }
  },
  {
    version: '1.6.0',
    date: '2026-05-03',
    changes: {
      added: [
        'Spatial Layer Depth Engine for 3D positioning',
        'Invisible Session Continuity (State Sync persistence)',
        'Session Heatmap Insights and usage visualization'
      ],
      improved: [
        'Stability Engine integration with Continuity logic',
        'Lightweight tracking for older iOS devices'
      ]
    }
  },
  {
    version: '1.5.0',
    date: '2026-05-03',
    changes: {
      added: [
        'Auto Feature Organizer for intelligent UI scaling',
        'Feature Intelligence placement logic and decision log',
        'Usage Intelligence Dashboard for Audio Intelligence',
        'Feature usage tracking and analytics dashboard',
        'Safe Idle Engine for iOS stability',
        'Automatic audio engine heartbeat when layers are off',
        'Stability Engine emergency recovery protocols'
      ],
      improved: [
        'Advanced Audio Intelligence sorting and filtering',
        'iPhone 8 + iOS 16 UI stability during state transitions',
        'Hz input precision and keyboard behavior'
      ],
      fixed: [
        'UI crash/blank screen when all audio layers are deactivated',
        'Engine collapse on state zero'
      ]
    }
  },
  {
    version: '1.4.0',
    date: '2026-04-22',
    changes: {
      added: [
        'Playback & Control hidden layer in Player',
        'Intelligent Sleep Timer with live countdown',
        'Display Always ON (Wake Lock) support',
        'Dedicated Playback settings section'
      ],
      improved: [
        'Organized settings hierarchy',
        'Adaptive Loop Mode toggles (Single/Playlist)',
        'Screen wake management for uninterrupted sessions'
      ]
    }
  },
  {
    version: '1.3.1',
    date: '2026-04-22',
    changes: {
      added: [
        'Full Apple Native Semantic Color System implementation',
        'Adaptive UI backgrounds (SystemBackground & SecondarySystemBackground)',
        'Refined Soft Dark variants with higher contrast'
      ],
      improved: [
        'Text visibility and accessibility across all themes',
        'Multi-select import stability for large file batches',
        'Icon and control visibility in MiniPlayer & TabBar'
      ],
      fixed: [
        'Color inconsistency in playback controls during theme switch'
      ]
    }
  },
  {
    version: '1.3.0',
    date: '2026-04-22',
    changes: {
      added: [
        'Adaptive Theme System (Light, Dark, System)',
        'Soft Dark Mode styles (Soft Purple & Soft Blue)',
        'Appearance management section in settings'
      ],
      improved: [
        'Color consistency across all UI components',
        'Smooth theme transitions'
      ]
    }
  },
  {
    version: '1.2.0',
    date: '2026-04-22',
    changes: {
      added: [
        'Dynamic App Version History system',
        'Automatic version incrementing logic',
        'Expandable update log UI in settings'
      ],
      improved: [
        'System initialization sequence for PWA stability',
        'Metadata persistence across updates'
      ]
    }
  },
  {
    version: '1.1.0',
    date: '2026-04-21',
    changes: {
      added: [
        'Offline-first PWA conversion',
        'IndexedDB persistent storage for absolute offline reliability',
        'Service Worker with Cache-First strategy',
        'Standalone mode support'
      ],
      improved: [
        'Fast load from cache',
        'Offline Mode UI indicator (floating pill)',
        'Import flow stabilization'
      ]
    }
  },
  {
    version: '1.0.5',
    date: '2026-04-21',
    changes: {
      added: [
        'Smart Grouping by minutes/numbers',
        'Group-level multi-selection in library',
        'Selection count indicator'
      ],
      fixed: [
        'Race condition in multi-file imports',
        'Playlist scroll behavior overlap issue'
      ]
    }
  }
];

export const CURRENT_VERSION = APP_HISTORY[0].version;
