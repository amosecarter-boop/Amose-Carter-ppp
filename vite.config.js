import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  define: {
    'import.meta.env.VITE_GOOGLE_MAPS_API_KEY': JSON.stringify(
      process.env.VITE_GOOGLE_MAPS_API_KEY || 'AIzaSyBvop9YSUtBaBE9C33uo1Youd391_JQvTo'
    ),
  },
  server: {
    host: '0.0.0.0',
    port: 3000,
    strictPort: true,
    allowedHosts: true,
    cors: true,
  },
  build: {
    outDir: 'dist',
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        hrPortal: resolve(__dirname, 'hr-portal.html'),
        idCard: resolve(__dirname, 'id-card.html'),
        attendance: resolve(__dirname, 'attendance.html'),
        leave: resolve(__dirname, 'leave.html'),
        login: resolve(__dirname, 'login.html'),
        translate: resolve(__dirname, 'translate.html'),
        contact: resolve(__dirname, 'contact.html'),
        ourCoffee: resolve(__dirname, 'our-coffee.html'),
        contractDemo: resolve(__dirname, 'contract-demo.html'),
        payslipDemo: resolve(__dirname, 'payslip-demo.html'),
      },
    },
  },
});
