const {test,before,after}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs/promises');
const {chromium}=require('playwright');
const {dismissFolderPrompt}=require('./helpers/folder-prompt.cjs');
let browser;
before(async()=>{browser=await chromium.launch({headless:true,executablePath:process.env.CHROME_PATH||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',args:['--enable-webgl']});});
after(async()=>browser?.close());
const base=process.env.STUDIO_URL||'http://127.0.0.1:8770';
const fixture={version:1,activeTrip:'a',trips:[{id:'a',name:'Scale check',color:'#31765c',items:[{id:'road',kind:'segment',name:'A road',mode:'car',coordinates:[[-120,35],[-110,40]]}]}],visited:[],updatedAt:1};
for(const view of ['2d','3d','globe','canvas'])test('2000% export and current-view framing retain the preview camera ('+view+')',async()=>{
 const context=await browser.newContext({viewport:{width:1360,height:1000}}),page=await context.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));try{
  await page.addInitScript(({data,view})=>{localStorage.setItem('wanderlust-studio-v1',JSON.stringify(data));if(view==='canvas')Object.defineProperty(window,'WebGL2RenderingContext',{value:undefined});window.__maps=[];let lib;Object.defineProperty(window,'maplibregl',{configurable:true,get:()=>lib,set(value){lib=value;const Map=value.Map;value.Map=class extends Map{constructor(options){super(options);window.__maps.push(this);}};}});},{data:fixture,view});
  await page.route('https://tiles.openfreemap.org/**',r=>r.fulfill({json:{version:8,sources:{},layers:[{id:'base',type:'background',paint:{'background-color':'#dfe7df'}}]}}));
  await page.goto(base+'/journey-studio.html');await dismissFolderPrompt(page);
  await page.evaluate(async()=>{const {JourneyPlayback}=await import('/js/journey-playback.mjs'),advance=JourneyPlayback.prototype.advance;JourneyPlayback.prototype.advance=function(...args){window.player=this;return advance.apply(this,args);};document.querySelector('#play-journey').click();player.exit();});
  await page.waitForFunction(()=>(player.map.sketch||player.map.ready)&&!player.map.opening&&!player.map.themeLoading);
  if(['3d','globe'].includes(view)){await page.locator('#open-settings').click();await page.locator('[data-map-view="'+view+'"]').click();await page.locator('[data-close=settings-dialog]').last().click();await page.waitForFunction(()=>!__maps[0].isMoving());}
  const source=await page.evaluate(async view=>{const {cameraOf}=await import('/js/journey-map-export.mjs'),{mercator}=await import('/js/route-data.mjs'),{RouteSketch}=await import('/js/route-sketch.mjs');window.readPrint=()=>{if(window.__printSketch){const s=__printSketch;return {center:[...s.center],scale:s.scale,origin:[...s.origin],width:s.w,height:s.h};}const m=__maps.at(-1);return {center:m.getCenter().toArray(),zoom:m.getZoom(),pitch:m.getPitch(),bearing:m.getBearing(),padding:m.getPadding(),width:m.getContainer().clientWidth,height:m.getContainer().clientHeight};};
   if(view==='canvas'){const s=player.map.sketch;s.center=mercator([-106,40]);s.scale=6000;s.origin=[s.w*.55,s.h*.45];s.free=true;s.draw();const draw=RouteSketch.prototype.draw;RouteSketch.prototype.draw=function(){if(this.canvas.closest('[data-print-map]')){window.__printSketch=this;if(this.dpr===2)window.__exportCamera=readPrint();}return draw.call(this);};}
   else __maps[0].jumpTo({center:[-106,40],zoom:view==='globe'?1.6:5.2,pitch:view==='3d'?35:0,bearing:22,padding:{top:25,bottom:10,left:30,right:5}});
   return cameraOf(player.map);
  },view);
  await page.locator('#open-map-export').click();await page.waitForFunction(()=>!document.querySelector('#download-map-png').disabled);
  assert.equal(await page.locator('#map-compose-zoom').getAttribute('max'),'20');await page.locator('#map-compose-zoom').fill('10');await page.waitForFunction(()=>JSON.parse(document.querySelector('#map-print-canvas').dataset.composition).zoom===10);assert.equal(await page.locator('#map-compose-zoom-value').textContent(),'1000%');
  const percent=page.locator('#map-compose-percent');assert.equal(await percent.inputValue(),'1000');
  await percent.fill('137.5');await page.waitForFunction(()=>JSON.parse(document.querySelector('#map-print-canvas').dataset.composition).zoom===1.375);assert.equal(await page.locator('#map-compose-zoom').inputValue(),'1.375');assert.equal(await page.locator('#map-compose-zoom-value').textContent(),'137.5%');
  await percent.fill('');await percent.press('Tab');assert.equal(await percent.inputValue(),'137.5');
  await percent.fill('5000');await percent.press('Enter');assert.equal(await percent.inputValue(),'2000');assert.equal(await page.locator('#map-compose-zoom').inputValue(),'20');
  await percent.fill('25');await percent.press('Tab');assert.equal(await percent.inputValue(),'50');assert.equal(await page.locator('#map-compose-zoom').inputValue(),'0.5');
  await page.locator('#map-print-current-view').click();await page.waitForFunction(()=>!document.querySelector('#download-map-png').disabled&&document.querySelector('#map-print-canvas').dataset.composition==='{"zoom":1,"x":0,"y":0}');
  assert.equal(await percent.inputValue(),'100');assert.equal(await page.locator('#map-print-extent').inputValue(),'current');assert.ok(await page.locator('#map-print-extent-note').isVisible());
  const current=await page.evaluate(()=>readPrint()),ratio=Math.min(current.width/source.width,current.height/source.height);
  if(view==='canvas'){assert.ok(Math.abs(current.scale-512*2**source.zoom*ratio)<1e-7);for(const [i,side]of ['width','height'].entries())assert.ok(Math.abs(current.origin[i]-((current[side]-source[side]*ratio)/2+source.origin[i]*ratio))<1e-7);}
  else{assert.deepEqual(current.center,source.center);assert.ok(Math.abs(current.zoom-source.zoom-Math.log2(ratio))<1e-7);assert.equal(current.pitch,source.pitch);assert.equal(current.bearing,source.bearing);for(const key of Object.keys(source.padding))assert.ok(Math.abs(current.padding[key]-source.padding[key]*ratio)<1e-7);}
  await percent.fill('2000');assert.equal(await page.locator('#map-compose-zoom').inputValue(),'20');await page.waitForFunction(()=>JSON.parse(document.querySelector('#map-print-canvas').dataset.composition).zoom===20);assert.equal(await page.locator('#map-compose-zoom-value').textContent(),'2000%');
  const high=await page.evaluate(()=>readPrint());if(view==='canvas')assert.ok(Math.abs(high.scale/current.scale-20)<1e-7);else assert.ok(Math.abs(high.zoom-current.zoom-Math.log2(20))<1e-7);
  const frame=await page.locator('#map-print-canvas').evaluate(c=>{const r=c.getBoundingClientRect(),f=c._mapFrame;return {x:r.x+r.width*(f.x+f.w/2),y:r.y+r.height*(f.y+f.h/2)};});await page.mouse.move(frame.x,frame.y);await page.mouse.wheel(0,-300);await page.waitForTimeout(80);assert.equal(await page.locator('#map-compose-zoom-value').textContent(),'2000%');await page.locator('#map-print-viewport').press('-');await page.waitForFunction(()=>JSON.parse(document.querySelector('#map-print-canvas').dataset.composition).zoom===16);await page.locator('#map-print-viewport').press('+');await page.waitForFunction(()=>JSON.parse(document.querySelector('#map-print-canvas').dataset.composition).zoom===20);
  assert.equal(await percent.inputValue(),'2000');
  await page.locator('#map-compose-x').fill('12');await page.locator('#map-compose-y').fill('-8');await page.waitForFunction(()=>JSON.parse(document.querySelector('#map-print-canvas').dataset.composition).y===-8);
  const before=await page.evaluate(()=>{if(!window.__printSketch){const m=__maps.at(-1),set=m.setPixelRatio;m.setPixelRatio=function(ratio){const result=set.call(this,ratio);if(ratio===2)window.__exportCamera=readPrint();return result;};}return readPrint();});
  const download=page.waitForEvent('download');await page.locator('#download-map-png').click();const file=await download,bytes=await fs.readFile(await file.path());assert.deepEqual([bytes.readUInt32BE(16),bytes.readUInt32BE(20)],[4800,6000]);assert.deepEqual(await page.evaluate(()=>__exportCamera),before);
  await page.locator('#map-print-current-view').click();await page.waitForFunction(()=>!document.querySelector('#download-map-png').disabled&&document.querySelector('#map-print-canvas').dataset.composition==='{"zoom":1,"x":0,"y":0}');assert.deepEqual(await page.evaluate(()=>readPrint()),current);
  assert.deepEqual(await page.evaluate(async()=>{const {cameraOf}=await import('/js/journey-map-export.mjs');return cameraOf(player.map);}),source);assert.deepEqual(errors,[]);
 }finally{await context.close();}
});
