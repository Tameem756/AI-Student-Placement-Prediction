import {defineConfig} from 'vite';
export default defineConfig({server:{proxy:{'/schema':'http://localhost:5000','/predict':'http://localhost:5000','/health':'http://localhost:5000'}}});
