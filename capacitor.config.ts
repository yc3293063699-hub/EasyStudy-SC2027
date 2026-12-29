import type { CapacitorConfig } from '@capacitor/cli';

// Capacitor 6 Android 打包配置
const config: CapacitorConfig = {
  appId: 'com.easystudy.sc2027',
  appName: '川升工科',
  webDir: 'dist',
  android: {
    allowMixedContent: false,
    backgroundColor: '#EEF4FB',
  },
};

export default config;
