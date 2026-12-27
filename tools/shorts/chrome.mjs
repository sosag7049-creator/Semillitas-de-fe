// Busca Chrome o Chromium. Se puede fijar con la variable CHROME=/ruta/al/navegador
import fs from 'fs';
const c=[process.env.CHROME,'/opt/pw-browsers/chromium','/usr/bin/google-chrome','/usr/bin/chromium','/usr/bin/chromium-browser','/Applications/Google Chrome.app/Contents/MacOS/Google Chrome','C:/Program Files/Google/Chrome/Application/chrome.exe'];
export default c.find(p=>p&&fs.existsSync(p))||(()=>{throw Error('No encontré Chrome: define CHROME=/ruta')})();
