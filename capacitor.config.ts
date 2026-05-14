import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId:   'com.ecotrack.app',
  appName: 'EcoTrack',
  webDir:  'dist/ecotrack/browser',
  server: {
    androidScheme: 'https',
  },
  plugins: {
    SplashScreen: {
      launchShowDuration: 2000,
      backgroundColor: '#0a0f0a',
      showSpinner: false,
    },
  },
};

export default config;
