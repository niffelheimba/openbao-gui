import {defineConfig} from "vite";
import tailwindcss from "@tailwindcss/vite";
import {fileURLToPath} from "node:url";
export default defineConfig({
  plugins:[tailwindcss()],
  resolve:{alias:{"@":fileURLToPath(new URL("./src",import.meta.url))}},
  build:{outDir:"../src/ssh-ui",emptyOutDir:true,lib:{entry:"src/ssh.tsx",formats:["es"],fileName:()=>"ssh.js",cssFileName:"ssh"},define:undefined},
  define:{"process.env.NODE_ENV":JSON.stringify("production")}
});
