import puppeteer from 'puppeteer-core';
const browser=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',args:['--no-sandbox','--disable-dev-shm-usage','--lang=en-US']});
const p=await browser.newPage();
await p.setViewport({width:390,height:844,deviceScaleFactor:2,isMobile:true,hasTouch:true});
await p.evaluateOnNewDocument(()=>{try{localStorage.setItem('portfolio-theme','dark');}catch(e){}});
await p.goto('https://eman-portofolio.vercel.app/',{waitUntil:'load',timeout:90000});
await new Promise(r=>setTimeout(r,1500));
const files=await p.evaluate(()=>[...document.querySelectorAll('#content-creator button[aria-controls^="file-"]')].map(b=>b.innerText.replace(/\n+/g,' | ')));
console.log('FILES',JSON.stringify(files));
for(const id of ['ecrrm','genome']){
  await p.evaluate((id)=>{const b=document.querySelector(`#content-creator button[aria-controls="file-${id}"]`);if(b)b.click();},id);
  await new Promise(r=>setTimeout(r,1000));
  for(let i=0;i<8;i++){await p.evaluate(()=>window.scrollTo(0, window.scrollY+450));await new Promise(r=>setTimeout(r,180));}
  await p.evaluate(async()=>{await Promise.all([...document.querySelectorAll('#content-creator img')].map(i=>i.decode().catch(()=>{})));});
  await new Promise(r=>setTimeout(r,600));
  const el=await p.$('#content-creator');
  await el.screenshot({path:`/downloads/shots/live-${id}-390.png`});
  await p.evaluate((id)=>{const b=document.querySelector(`#content-creator button[aria-controls="file-${id}"]`);if(b)b.click();},id);
  await new Promise(r=>setTimeout(r,500));
}
await browser.close(); console.log('done');
