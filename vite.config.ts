import path from 'path';
import { defineConfig } from 'vite';

export default defineConfig(() => {
  return {
    build: {
      rollupOptions: {
        input: {
          main: path.resolve(__dirname, 'index.html'),
          indexv2: path.resolve(__dirname, 'indexv2.html'),
          about: path.resolve(__dirname, 'about.html'),
          team: path.resolve(__dirname, 'team.html'),
          services: path.resolve(__dirname, 'services.html'),
          businessLoan: path.resolve(__dirname, 'business-loan.html'),
          collateralFree: path.resolve(__dirname, 'collateral-free-loan.html'),
          workingCapital: path.resolve(__dirname, 'working-capital.html'),
          projectLoan: path.resolve(__dirname, 'project-loan.html'),
          equityFunding: path.resolve(__dirname, 'equity-funding.html'),
          loanTakeover: path.resolve(__dirname, 'loan-takeover.html'),
          howItWorks: path.resolve(__dirname, 'how-it-works.html'),
          banks: path.resolve(__dirname, 'banking-partners.html'),
          contact: path.resolve(__dirname, 'contact.html'),
          privacy: path.resolve(__dirname, 'privacy-policy.html'),
          notFound: path.resolve(__dirname, '404.html'),
        },
      },
    },
    server: {
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
