// import react from '@vitejs/plugin-react'
// import { defineConfig } from 'vite'
// import tailwindcss from '@tailwindcss/vite'

// // https://vite.dev/config/
// export default defineConfig({
//   plugins: [react(), tailwindcss()],
// })

// import react from '@vitejs/plugin-react'
// import { defineConfig } from 'vite'
// import tailwindcss from '@tailwindcss/vite'
// import obfuscator from 'vite-plugin-javascript-obfuscator'

// // https://vite.dev/config/
// export default defineConfig({
//   plugins: [
//     react(),
//     tailwindcss(),
//     obfuscator({
//       compact: true,
//       controlFlowFlattening: true,
//       controlFlowFlatteningThreshold: 0.75,
//       numbersToExpressions: true,
//       simplify: true,
//       stringArray: true,
//       stringArrayThreshold: 0.75,
//       selfDefending: true, // F12/Console ගැහුවොත් සයිට් එක freeze කරනවා
//     }),
//   ],
// })

// import react from "@vitejs/plugin-react";
// import { defineConfig } from "vite";
// import tailwindcss from "@tailwindcss/vite";
// import obfuscator from "vite-plugin-javascript-obfuscator";

// // https://vite.dev/config/
// export default defineConfig({
//   plugins: [
//     react(),
//     tailwindcss(),
//     {
//       ...obfuscator({
//         compact: true,
//         controlFlowFlattening: true,
//         controlFlowFlatteningThreshold: 0.75,
//         numbersToExpressions: true,
//         simplify: true,
//         stringArray: true,
//         stringArrayThreshold: 0.75,
//         selfDefending: true, // Production එකේදී F12/Console ගැහුවොත් සයිට් එක freeze කරනවා
//       }),
//       apply: "build", // Local dev server එකේදී run වෙන එක නවත්තනවා (F12 ඔයාට පාවිච්චි කරන්න පුළුවන්)
//       exclude: [/packsRegistry/], // Dynamic import paths කැඩෙන එක නවත්තනවා (Design files 40ම 100% obfuscate වෙනවා)
//     },
//   ],
// });

import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";
import obfuscator from "vite-plugin-javascript-obfuscator";

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    {
      ...obfuscator({
        compact: true,
        controlFlowFlattening: true,
        controlFlowFlatteningThreshold: 0.75,
        numbersToExpressions: true,
        simplify: true,
        stringArray: true,
        stringArrayThreshold: 0.75,
        selfDefending: true, // DevTools / Console ගැහුවොත් freeze වෙනවා
      }),
      apply: "build", // Production build එකේදී run වෙනවා
      enforce: "post", // Vite imports resolve කළාට පස්සේ obfuscate කරනවා
    },
  ],
});
