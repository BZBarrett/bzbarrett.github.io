const {dismissFolderPrompt}=require('./helpers/folder-prompt.cjs');
const {test,before,after}=require('node:test');
const assert=require('node:assert/strict');
const {chromium}=require('playwright');
let browser;
before(async()=>{browser=await chromium.launch({headless:true,executablePath:process.env.CHROME_PATH||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',args:['--enable-webgl']});});
after(async()=>browser?.close());
const base=process.env.STUDIO_URL||'http://127.0.0.1:8770';
const fixture=(count=3)=>({version:1,activeTrip:'a',trips:[{id:'a',name:'Original journey',color:'#31765c',items:Array.from({length:count},(_,i)=>({id:'leg-'+i,name:'Leg '+i,kind:'segment',mode:'plane',coordinates:Array.from({length:256},(_,j)=>[-120+(i%20)+j/255,35+Math.floor(i/20)+Math.sin(j/255*Math.PI)*.02])}))},{id:'b',name:'Other journey',items:[]}]});
async function setup(fallback,data){
 const context=await browser.newContext({viewport:{width:1360,height:1000}}),page=await context.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.addInitScript(({fallback,data})=>{if(!localStorage.getItem('wanderlust-studio-v1'))localStorage.setItem('wanderlust-studio-v1',JSON.stringify(data));if(fallback)Object.defineProperty(window,'WebGL2RenderingContext',{value:undefined});},{fallback,data});
 await page.route('https://tiles.openfreemap.org/**',r=>r.fulfill({json:{version:8,sources:{},layers:[{id:'base',type:'background',paint:{'background-color':'#e7ede6'}}]}}));
 await page.goto(base+'/journey-studio.html');await dismissFolderPrompt(page);await capture(page);return {context,page,errors};
}
async function capture(page){
 await page.waitForFunction(()=>!document.querySelector('#play-journey').disabled);
 await page.evaluate(async()=>{const {JourneyPlayback}=await import('/js/journey-playback.mjs'),advance=JourneyPlayback.prototype.advance;JourneyPlayback.prototype.advance=function(...args){window.player=this;return advance.apply(this,args);};document.querySelector('#play-journey').click();player.exit();});
 await page.waitForFunction(()=>(player.map.sketch||player.map.ready)&&!player.map.opening&&!player.map.themeLoading);
}
for(const fallback of [false,true])test(`typing, geocoding and route previews reuse saved geometry (${fallback?'canvas':'WebGL'})`,async()=>{
 const {context,page,errors}=await setup(fallback,fixture(300));try{
  await page.locator('#segment-tab').click();
  await page.route('https://photon.komoot.io/**',r=>r.fulfill({json:{features:[{properties:{name:'Knoxville',state:'Tennessee',country:'USA'},geometry:{type:'Point',coordinates:[-83.92,35.96]}}]}}));
  await page.evaluate(()=>{window.work={full:0,sync:0,previews:0,baseUploads:0};const m=player.map,update=m.update.bind(m),options=m.updateOptions.bind(m),sync=player.sync.bind(player);m.update=(...a)=>{work.full++;return update(...a);};m.updateOptions=(...a)=>{work.previews++;return options(...a);};player.sync=(...a)=>{work.sync++;return sync(...a);};const source=m.map?.getSource('studio-data');if(source){const set=source.setData.bind(source);source.setData=(...a)=>{work.baseUploads++;return set(...a);};}window.savedPath=m.sketch?.paths[0];});
  await page.locator('#start-query').pressSequentially('Knoxville',{delay:20});await page.getByRole('option',{name:'Knoxville, Tennessee, USA',exact:true}).click();
  await page.locator('#end-query').fill('36, -82');await page.locator('[data-search=end]').click();
  await page.locator('#segment-mode input[value=plane]').check();await page.locator('#find-routes').click();await page.locator('.route-option').first().waitFor();
  assert.equal(await page.locator('.route-option').count(),1);
  await page.locator('#start-query').fill('Boston');await page.locator('#start-query').pressSequentially(' downtown',{delay:20});
  const result=await page.evaluate(()=>({...work,reused:!player.map.sketch||savedPath===player.map.sketch.paths[0]}));
  assert.equal(result.full,0);assert.equal(result.sync,0);assert.equal(result.baseUploads,0);assert.equal(result.previews,2);assert.equal(result.reused,true);console.log('300-route builder',JSON.stringify(result));assert.deepEqual(errors,[]);
 }finally{await context.close();}
});
test('video title survives editing, reload and KML, and is painted in the exported frame',async()=>{
 const {context,page,errors}=await setup(true,fixture());try{
  const title='春日 <旅途> & "朋友"';
  await page.locator('#trip-video-title').fill(title);await page.waitForFunction(title=>JSON.parse(localStorage.getItem('wanderlust-studio-v1')).trips[0].videoTitle===title,title);
  await page.locator('[data-journey-select=b]').click();assert.equal(await page.locator('#trip-video-title').inputValue(),'');await page.locator('#trip-video-title').fill('Other video');
  await page.locator('[data-journey-select=a]').click();assert.equal(await page.locator('#trip-video-title').inputValue(),title);
  await page.waitForFunction(()=>document.querySelector('#save-status').textContent.startsWith('Saved'));await page.reload();await dismissFolderPrompt(page);await capture(page);assert.equal(await page.locator('#trip-video-title').inputValue(),title);
  const result=await page.evaluate(async()=>{
   const {exportKML,importKML,exportJourneysKML}=await import('/js/journey-kml.mjs'),{captureVideoSettings,JourneyVideoRenderer}=await import('/js/journey-video.mjs'),{subsetTrip}=await import('/js/journey-files.mjs');
   const data=JSON.parse(localStorage.getItem('wanderlust-studio-v1')),trip=data.trips[0],xml=exportKML(subsetTrip(trip,[trip.items[0]])),again=importKML(xml).trip;
   const collection=exportJourneysKML([{...trip,items:[trip.items[0]]},{...trip,id:'other',videoTitle:'Second caption'}]);
   const titles=[...new DOMParser().parseFromString(collection,'application/xml').querySelectorAll('Data[name="journeyVideoTitle"] value')].map(n=>n.textContent);
   player.follow=true;const snapshot=captureVideoSettings(player.map,player,data),renderer=new JourneyVideoRenderer(snapshot,'landscape',{resolution:720});let painted=[],sizes=[];
   try{await renderer.init();const text=renderer.ctx.fillText.bind(renderer.ctx),sprite=renderer.painter.sprite.bind(renderer.painter);renderer.ctx.fillText=(value,...args)=>{painted.push(value);return text(value,...args);};renderer.painter.sprite=(mode,point,angle,size)=>{sizes.push(size);return sprite(mode,point,angle,size);};await renderer.render(snapshot.plan.segments[0].duration*.5);}
   finally{renderer.dispose();}
   data.trips[0].videoTitle='   ';const fallback=captureVideoSettings(player.map,player,data).plan.segments[0].tripVideoTitle;
   return {title:again.videoTitle,name:again.name,items:again.items.length,titles,painted,sizes,fallback};
  });
  assert.equal(result.title,title);assert.equal(result.name,'Original journey');assert.equal(result.items,1);assert.deepEqual(result.titles,[title,'Second caption']);assert.ok(result.painted.includes(title));assert.ok(!result.painted.includes('Original journey'));assert.ok(result.sizes.length);assert.ok(result.sizes.every(n=>Math.abs(n-40.6)<1e-8));assert.equal(result.fallback,'Original journey');assert.deepEqual(errors,[]);
 }finally{await context.close();}
});

test('slow folder saves coalesce edits without retaining a full notebook for every title change',async()=>{
 const {context,page,errors}=await setup(true,fixture());try{
  const result=await page.evaluate(async()=>{
   const {JourneyStore,normalizeWorkspace}=await import('/js/journey-storage.mjs');
   const data=normalizeWorkspace({version:1,trips:[{id:'coalesced',name:'Dense journey',items:Array.from({length:40},(_,i)=>({id:String(i),name:'Route '+i,kind:'segment',mode:'car',coordinates:Array.from({length:1000},(_,j)=>[-120+j/1000,35+i/1000])}))}]});
   const states=[],files=new Map(),store=new JourneyStore(message=>states.push(message));let release,entered,clones=0,writes=0;
   const firstWrite=new Promise(resolve=>entered=resolve),blocked=new Promise(resolve=>release=resolve);
   store.privateFolder={getFileHandle:async name=>({createWritable:async()=>({write:async text=>{writes++;if(writes===1){entered();await blocked;}files.set(name,text);},close:async()=>{},abort:async()=>{}})})};
   const clone=window.structuredClone;window.structuredClone=(value,...args)=>{if(value?.trips?.[0]?.id==='coalesced')clones++;return clone(value,...args);};
   try{
    store.save(data);await firstWrite;for(let i=0;i<30;i++){data.trips[0].videoTitle='Final title '+i;store.save(data);}
    const blockedClones=clones;release();const saved=await store.flush();
    return {blockedClones,clones,writes,saved,states,notebook:JSON.parse(files.get('workspace.json')),kml:files.get('journey-coalesced.kml')};
   }finally{release();await store.flush();window.structuredClone=clone;}
  });
  assert.equal(result.blockedClones,1);assert.equal(result.clones,2);assert.equal(result.writes,4);assert.equal(result.saved,true);
  assert.equal(result.notebook.trips[0].videoTitle,'Final title 29');assert.equal(result.notebook.trips[0].items.length,40);assert.equal(result.notebook.trips[0].items[39].coordinates.length,1000);assert.match(result.kml,/<Data name="journeyVideoTitle"><value>Final title 29<\/value>/);
  assert.equal(result.states.filter(s=>s.startsWith('Saved')).length,1);assert.deepEqual(errors,[]);
 }finally{await context.close();}
});

test('paced title typing and Chinese composition save once without resetting playback or rebuilding maps',async()=>{
 const {context,page,errors}=await setup(true,fixture(300));try{
  await page.evaluate(async()=>{
   const {JourneyStore}=await import('/js/journey-storage.mjs'),write=JourneyStore.prototype.writeSnapshot;window.titleWrites=[];JourneyStore.prototype.writeSnapshot=async function(snapshot,...args){titleWrites.push(snapshot.trips[0].videoTitle);return write.call(this,snapshot,...args);};
   player.play();player.pause();window.titlePlan=player.plan;window.titleFrame=player.frame;window.titleMapUpdates=0;const update=player.map.update.bind(player.map);player.map.update=(...args)=>{titleMapUpdates++;return update(...args);};
  });
  await page.locator('#trip-video-title').pressSequentially('A road trip',{delay:250});
  assert.equal(await page.evaluate(()=>titleWrites.length),0);
  await page.locator('#trip-video-title').evaluate(input=>{input.dispatchEvent(new CompositionEvent('compositionstart',{bubbles:true}));input.value='A road trip · 春日';input.dispatchEvent(new InputEvent('input',{bubbles:true,isComposing:true,data:'春日'}));});
  await page.waitForTimeout(900);assert.equal(await page.evaluate(()=>titleWrites.length),0);
  await page.locator('#trip-video-title').evaluate(input=>input.dispatchEvent(new CompositionEvent('compositionend',{bubbles:true,data:'春日'})));
  await page.waitForFunction(()=>document.querySelector('#save-status').textContent.startsWith('Saved'));
  const result=await page.evaluate(()=>({writes:titleWrites,updates:titleMapUpdates,plan:player.plan===titlePlan,frame:player.frame===titleFrame,state:player.state,title:JSON.parse(localStorage.getItem('wanderlust-studio-v1')).trips[0].videoTitle}));
  assert.deepEqual(result.writes,['A road trip · 春日']);assert.equal(result.updates,0);assert.equal(result.plan,true);assert.equal(result.frame,true);assert.equal(result.state,'paused');assert.equal(result.title,'A road trip · 春日');
  await page.locator('#trip-video-title').fill('Saved on blur');await page.locator('#trip-name').focus();await page.waitForFunction(()=>JSON.parse(localStorage.getItem('wanderlust-studio-v1')).trips[0].videoTitle==='Saved on blur');
  assert.deepEqual(errors,[]);
 }finally{await context.close();}
});

test('map posters and side lists share video titles and retain filename fallbacks when archived routes are hidden',async()=>{
 const data=fixture(1),route={id:'route',kind:'segment',mode:'car',name:'Seattle, Washington, USA → Portland, Oregon, USA',coordinates:[[-122.33,47.61],[-122.68,45.52]]};
 const title='海岸故事 & Friends — '+Array.from({length:12},(_,i)=>'Chapter '+(i+1)).join(' · ');
 data.trips[0].videoTitle=title;data.trips[0].sourceFilename='unseen.kml';
 data.trips[1]={id:'b',name:'Document name',videoTitle:'   ',color:'#3377cc',items:[{id:'archived',kind:'point',name:'Hidden source',visible:false,coordinates:[-122,46],extra:{_sourceArchive:{filename:'old/folder/Original road.kml.zip'}}},{...route,id:'legacy-route'}]};
 data.trips.push({id:'c',name:'Renamed imported journey',sourceFilename:'Railway.kmz',color:'#cc7733',items:[{...route,id:'new-route'}]},{id:'d',name:'Handmade journey',color:'#7733cc',items:[{...route,id:'manual-route'}]});
 const {context,page,errors}=await setup(true,data);try{
  await page.evaluate(()=>{window.__posterText=[];const text=CanvasRenderingContext2D.prototype.fillText;CanvasRenderingContext2D.prototype.fillText=function(value,...args){if(this.canvas.id==='map-print-canvas'||this.canvas.width===4800)__posterText.push({value,width:this.canvas.width});return text.call(this,value,...args);};});
  await page.locator('#open-map-export').click();await page.waitForFunction(()=>!document.querySelector('#download-map-png').disabled);
  assert.equal(await page.locator('#map-print-title').inputValue(),title);
  const expected=[title,'Original road.kml','Railway.kmz','Handmade journey'],painted=await page.evaluate(()=>__posterText.map(t=>t.value));
  for(const name of expected)assert.ok(painted.includes(name),'map legend: '+name);
  const result=await page.evaluate(async()=>{
   const {captureVideoSettings}=await import('/js/journey-video.mjs'),{routeListPlan}=await import('/js/journey-route-list.mjs'),{subsetTrip}=await import('/js/journey-files.mjs'),{exportJourneysKML}=await import('/js/journey-kml.mjs');
   const data=JSON.parse(localStorage.getItem('wanderlust-studio-v1')),snapshot=captureVideoSettings(player.map,player,data),trips=data.trips.map(t=>subsetTrip(t,t.items.filter(i=>i.visible!==false))),rows=routeListPlan(trips,{routeList:'right'},{w:672,h:2420}).rows;
   return {video:snapshot.plan.segments.map(s=>s.tripVideoTitle),itineraries:snapshot.plan.segments.map(s=>s.itineraryLabel),headings:rows.filter(r=>r.kind==='journey').map(r=>r.name),routes:rows.filter(r=>r.kind==='segment').map(r=>r.name),partialArchive:trips[1].items.some(i=>i.extra?._sourceArchive),xmlNames:[...new DOMParser().parseFromString(exportJourneysKML(trips),'application/xml').querySelectorAll('name')].map(n=>n.textContent),names:data.trips.map(t=>t.name)};
  });
  assert.deepEqual(result.video,expected);assert.deepEqual(result.headings,expected);assert.deepEqual(result.routes,result.itineraries);assert.equal(result.routes[1],'Seattle → Portland');assert.equal(result.partialArchive,false);assert.deepEqual(result.names,data.trips.map(t=>t.name));assert.ok(result.xmlNames.includes('Document name'));assert.ok(result.xmlNames.includes(route.name));
  await page.locator('#map-print-route-list').selectOption('right');await page.waitForFunction(()=>!document.querySelector('#download-map-png').disabled&&JSON.parse(document.querySelector('#map-print-canvas').dataset.routeList||'null')?.side==='right');
  await page.evaluate(()=>{__posterText=[];});const downloading=page.waitForEvent('download');await page.locator('#download-map-png').click();await downloading;
  const exported=await page.evaluate(()=>__posterText.filter(t=>t.width===4800).map(t=>t.value));assert.ok(exported.includes(title));assert.ok(exported.includes('Original road.kml'));assert.ok(exported.includes('Railway.kmz'));assert.ok(exported.includes('Seattle → Portland'));
  await page.locator('[data-close=map-export-dialog]').last().click();await page.locator('[data-journey-select=b]').click();await page.locator('#open-map-export').click();assert.equal(await page.locator('#map-print-title').inputValue(),'Original road.kml');
  assert.deepEqual(errors,[]);
 }finally{await context.close();}
});
