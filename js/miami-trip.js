(() => {
  'use strict';
  const $ = s => document.querySelector(s);
  const $$ = s => [...document.querySelectorAll(s)];
  const icons = {
    heart: '<path d="M20.8 4.8a5.5 5.5 0 0 0-7.8 0l-1 1-1-1A5.5 5.5 0 1 0 3.2 12.6L12 21l8.8-8.4a5.5 5.5 0 0 0 0-7.8Z"/>',
    calendar: '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4m10-4v4M3 10h18M7 14h2m3 0h1m3 0h1M7 17h2m3 0h1"/>',
    car: '<path d="m3 10 2-5q.5-1 2-1h10q1.5 0 2 1l2 5m-19-1 2 1h16l2-1M4 10q-2 1-2 4v5q0 1 1 1h2q1 0 1-1v-2h12v2q0 1 1 1h2q1 0 1-1v-5q0-3-2-4M5 13l3 1m8 0 3-1"/>',
    park: '<path d="m7 3-4 7h2l-4 6h12l-4-6h2L7 3Zm0 13v5m5-14 4-6 4 7h-2l5 8h-7m0 0v5M3 21h18"/>',
    globe: '<circle cx="12" cy="12" r="9.5"/><ellipse cx="12" cy="12" rx="4.5" ry="9.5"/><path d="M3 12h18"/>',
    pin: '<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.8"/>',
    prev: '<path d="m14.5 5.5-6.5 6.5 6.5 6.5"/>', next: '<path d="m9.5 5.5 6.5 6.5-6.5 6.5"/>',
    map: '<path d="m2 5 6-2.5L16 5l6-2.5V19l-6 2.5L8 19l-6 2.5V5Zm6-2.5V19m8-14v16.5"/>',
    palm: '<path d="M10 20q5-6 2-13m0 0q-5-8-10 1 5-2 10-1Zm0 0q4-8 10-2-6 0-10 2Zm0 0Q3 7 5 15q3-6 7-8Zm0 0q9-2 8 7-3-5-8-7ZM3 22q6-4 13-1m1-3h5m-3 3h3"/>',
    sail: '<path d="M12 2v13H3Zm3 4v9h6ZM2 18h20l-3 3H5Z"/>',
    close:'<path d="m6 6 12 12M6 18 18 6"/>',
    fit:'<path d="M3 9V4h5m8 0h5v5M3 15v5h5m8 0h5v-5"/><circle cx="12" cy="12" r="3"/>',
    route:'<path d="M21 3 3 10l8 3 3 8Z"/>',
    photo:'<rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="9" cy="9" r="1.5"/><path d="m4 18 5-5 3 3 4-5 5 5"/>',
    info:'<circle cx="12" cy="12" r="9.5"/><path d="M12 11v5m0-9v.5"/>',
    expand:'<path d="M9 4H4v5m0 6v5h5m6 0h5v-5M15 4h5v5"/>'
  };
  const icon = name => '<svg class="icon" aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.75" fill="none" stroke-linecap="round" stroke-linejoin="round">'+icons[name]+'</svg>';
  $$('[data-icon]').forEach(el=>el.outerHTML=icon(el.dataset.icon));
  const photo = (id,small=false) => 'images/miami-trip/'+id+(small?'-sm':'')+'.webp';
  const external = (href, label, cls='') => '<a class="'+cls+'" href="'+href+'" target="_blank" rel="noopener noreferrer">'+label+'</a>';
  const all = tripDays.flatMap((group,i)=>group.places.map(p=>({...p,day:i+1})));
  const find = id => all.find(p=>p.id===id);
  const storage = 'wanderlust.miami.';
  function read(key, fallback) {
    try { return JSON.parse(localStorage.getItem(storage+key)) ?? fallback; } catch { return fallback; }
  }
  function save(key, value) {
    try { localStorage.setItem(storage+key, JSON.stringify(value)); }
    catch { toast(t('当前浏览器只能在本次访问中记住选择','Changes will last for this visit only.')); }
  }
  let english = read('language','zh')==='en';
  const t = (zh,en) => english ? en : zh;
  const tr = pair => t(...pair);
  const previous=read('saved',[]);
  const saved=new Set(Array.isArray(previous)?previous.filter(find):[]);
  const close = () => '<button type="button" class="close" data-close aria-label="'+t('关闭','Close')+'">'+icon('close')+'</button>';
  const regionFor = n => n>4?'key-west':'miami';
  const dayName = n => t('第 '+n+' 天','Day '+n);
  const placeDay = p => (p.day<5?'Miami':'Key West')+' · '+ dayName(p.day);
  const coverPhotos = [['miami','Miami Beach'],['drive','Ocean Drive'],['marsh','Everglades National Park'],['bridge','Seven Mile Bridge'],['mallory','Key West']];
  let currentSlide=0, currentRegion='miami', toastTimer;
  function toast(message) {
    clearTimeout(toastTimer);
    $('#notice').textContent=message;
    toastTimer=setTimeout(()=>$('#notice').textContent='',2500);
  }
  function translate() {
    document.documentElement.lang=t('zh-Hans','en');
    $$('[data-zh]').forEach(el=>el.textContent=t(el.dataset.zh,el.dataset.en));
    $('#language span').textContent=t('EN','中文');
    const labels = {'#prev':t('上一张照片','Previous photo'),'#next':t('下一张照片','Next photo'),
      '#language':t('Switch to English','切换到中文'),'#show-saved':t('我的收藏','Saved places'),'#fit':t('显示全部标记','Fit visible places'),
      '#atlas [data-close]':t('关闭地图','Close map'),'#map':t('景点分布地图','Map of places'),
      '#plan':t('旅行目的地','Destinations')};
    for (const [s,label] of Object.entries(labels)) $(s).setAttribute('aria-label',label);
    $('#slide-links').innerHTML=coverPhotos.map(([,name],i)=>'<button type="button" aria-label="'+name+'" aria-pressed="'+(i===currentSlide)+'" data-slide="'+i+'"></button>').join('');
  }
  function slide(n) {
    currentSlide=(n+coverPhotos.length)%coverPhotos.length;
    const [id,name]=coverPhotos[currentSlide];
    if($("#scenery").getAttribute("src")===photo(id))return;
    const img=new Image();
    img.alt='';
    img.onload=()=>{
      if(coverPhotos[currentSlide][0]!==id)return;
      const old=$('#scenery');
      old.removeAttribute('id');
      img.id='scenery';
      old.after(img);
      setTimeout(()=>old.remove(),500);
      $('#location').textContent=name;
      $$('[data-slide]').forEach(b=>b.setAttribute('aria-pressed',Number(b.dataset.slide)===currentSlide));
    };
    img.src=photo(id);
  }
  $('#prev').onclick=()=>slide(currentSlide-1);
  $('#next').onclick=()=>slide(currentSlide+1);
  $('#slide-links').onclick=e=>{const b=e.target.closest('[data-slide]');if(b)slide(+b.dataset.slide);};
  let swipe;
  $('.cover').addEventListener('touchstart',e=>swipe=e.touches.length===1?e.touches[0]:null,{passive:true});
  $('.cover').addEventListener('touchend',e=>{
    if(!swipe)return;
    const dx=swipe.clientX-e.changedTouches[0].clientX,dy=swipe.clientY-e.changedTouches[0].clientY;
    if(Math.abs(dx)>60&&Math.abs(dx)>Math.abs(dy)*2)slide(currentSlide+Math.sign(dx));
    swipe=null;
  },{passive:true});

  function heart(p) {
    const marked=saved.has(p.id);
    return '<button class="save circle" type="button" data-save="'+p.id+'" aria-pressed="'+marked+'" aria-label="'+t('收藏 ','Save ')+p.name+'">'+icon('heart')+'</button>';
  }
  function card(p,n) {
    return `<article class="place-card">
      <button type="button" class="open-place" data-place="${p.id}">
        <span class="picture"><img src="${photo(p.id,true)}" loading="${n===1?'eager':'lazy'}" alt="" width="830" height="610"></span>
        <span class="place-name" lang="en">${p.name}</span>
        <span class="lead">${tr(p.lead)}</span>
      </button>
      ${heart(p)}
    </article>`;
  }
  function render(region) {
    currentRegion=region;
    $$('[data-region]').forEach(link=>{
      if(link.dataset.region===region)link.setAttribute('aria-current','page');
      else link.removeAttribute('aria-current');
    });
    const days=tripDays.map((data,i)=>{
      const n=i+1;
      if(regionFor(n)!==region)return '';
      return `<section class="day" id="day-${n}">
        <div class="day-heading">
          <div class="day-number" lang="en">Day ${String(n).padStart(2,'0')}</div>
          <div class="day-label">
            <h2>${tr(data.title)}${data.optional?'<small>'+t('可选','Optional')+'</small>':''}</h2>
            <p>${icon('car')}${tr(data.drive)}</p>
          </div>
          <button class="day-map" type="button" data-mapday="${n}" aria-label="${t('在地图上查看第 '+n+' 天','Map for day '+n)}">${icon('pin')}${t('当天地图','Day map')}</button>
        </div>
        <div class="cards">${data.places.map(p=>card(p,n)).join('')}</div>
      </section>`;
    }).join('');
    const second=region==='key-west';
    const next=second?'miami':'key-west';
    $('#days').innerHTML=days+`<a class="chapter" href="#${next}">
      <img src="${photo(second?'drive':'bridge')}" loading="lazy" alt="">
      <span>${second?t('回看前 4 天','Revisit days 1–4'):t('接下来 · 第 5–7 天','Up next · Days 5–7')}</span>
      <strong>${second?'Miami':'Key West'}</strong></a>`;
    $('#saved-count').textContent=saved.size;
  }
  function navigate(initial=false) {
    const hash=location.hash.slice(1),match=/^day-([1-7])$/.exec(hash);
    const place=find(hash);
    const region=match?regionFor(+match[1]):place?regionFor(place.day):hash==='key-west'?'key-west':'miami';
    if(hash==='top'||hash==='plan')return;
    if(region!==currentRegion)render(region);
    if(!hash)return;
    const section=match?$('#'+hash):place?$('#day-'+place.day):$('#plan');
    section.scrollIntoView({behavior:initial||matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
    if(place)showPlace(place);
  }
  window.addEventListener('hashchange',()=>navigate());
  $('#language').onclick=()=>{
    english=!english;
    save('language',t('zh','en'));
    translate();render(currentRegion);
  };
  function show(dialog) {
    if(!dialog.open)dialog.showModal();
    dialog.scrollTop=0;
  }
  function credit(id) {
    const [name,link,license,licenseUrl]=tripPhotos[id];
    return external(link,name)+(licenseUrl?' · '+external(licenseUrl,license):'');
  }
  function showPlace(p) {
    const dialog=$('#place');
    const images='https://www.google.com/search?tbm=isch&q='+encodeURIComponent(p.name+' '+(tripDays[p.day-1].park|| (p.day<5?'Miami':'Florida Keys'))+' Florida');
    const directions='https://www.google.com/maps/dir/?api=1&travelmode=driving&destination='+encodeURIComponent(p.target);
    const nav=t(p.transfer?'导航到码头':'驾车导航',p.transfer?'Drive to dock':'Directions');
    dialog.innerHTML=`<div class="feature-image">
      <a href="${photo(p.id)}" class="full-photo" target="_blank" rel="noopener" aria-label="${t('打开大图','Open full photo')} · ${p.name}">
        <img src="${photo(p.id)}" alt="${p.name}"><span>${icon('expand')}${t('查看大图','Full photo')}</span>
      </a>
      ${close()}${heart(p)}
    </div>
    <div class="info">
      <div class="place-meta"><span>${placeDay(p)}</span>
      <span>${p.illustrative?t('活动示意图','Illustrative photo')+' · ':''}${credit(p.id)}</span></div>
      <h2 id="place-title" lang="en">${p.name}</h2>
      <p>${tr(p.lead)} ${tr(p.detail)}</p>
      <div class="address">${icon('pin')}<span>${p.target}</span></div>
      <div class="actions">
        ${external(p.url,icon('info')+t('景点与活动详情','Visit website'),'primary')}
        ${external(images,icon('photo')+t('更多图片','More photos'))}
        ${external(directions,icon('route')+nav)}
        ${p.extra?external(p.extra[2],icon('sail')+tr(p.extra)):''}
      </div>
    </div>`;
    show(dialog);
  }
  function savedPlaces() {
    const savedList=all.filter(p=>saved.has(p.id));
    const dialog=$('#collection');
    dialog.dataset.mode='saved';
    dialog.innerHTML=`<div class="dialog-head"><h2 id="collection-title">${t('我的收藏','Saved places')} (${saved.size})</h2>${close()}</div>
      <div class="saved-list">${savedList.length?savedList.map(p=>`<div class="saved-row">
      <button type="button" data-place="${p.id}"><img src="${photo(p.id,true)}" alt=""><span><small>${placeDay(p)}</small>${p.name}</span></button>${heart(p)}</div>`).join(''):'<div class="empty">'+icon('heart')+'<p>'+t('点照片上的爱心，把想去的地方放在这里。','Tap the heart on a photo to save a place here.')+'</p></div>'}</div>`;
    show(dialog);
  }
  $('#show-saved').onclick=savedPlaces;
  $('#credits').onclick=()=>{
    const dialog=$('#collection');
    dialog.dataset.mode='credits';
    dialog.innerHTML='<div class="dialog-head"><h2 id="collection-title">'+t('图片来源','Photo credits')+'</h2>'+close()+'</div><div class="attribution"><p>'+
      t('照片均经压缩，部分缩略图有裁切。除单独标明外，均来自 ','Photos are compressed and thumbnails may be cropped. Except where credited separately, images are from ')+external('https://unsplash.com/license','Unsplash')+'.</p>'+
      Object.keys(tripPhotos).map(id=>'<p><b>'+(find(id)?.name||coverPhotos.find(s=>s[0]===id)[1])+'</b> '+credit(id)+'</p>').join('')+'</div>';
    show(dialog);
  };
  document.addEventListener('click',e=>{
    const b=e.target.closest('button,a');
    if(!b)return;
    if(b.hasAttribute('data-close'))b.closest('dialog').close();
    if(b.dataset.place)showPlace(find(b.dataset.place));
    if(b.dataset.save){
      const id=b.dataset.save;
      if(saved.has(id))saved.delete(id);else saved.add(id);
      save('saved',[...saved]);
      $('#saved-count').textContent=saved.size;
      $$('[data-save="'+id+'"]').forEach(button=>button.setAttribute('aria-pressed',saved.has(id)));
      if($('#collection').open&&$('#collection').dataset.mode==='saved'){
        const row=$('#collection [data-save="'+id+'"]')?.closest('.saved-row');
        if(!saved.size)savedPlaces();
        else if(row&&!saved.has(id)){
          const next=row.nextElementSibling||row.previousElementSibling;
          row.remove();
          $('#collection-title').textContent=t('我的收藏','Saved places')+' ('+saved.size+')';
          if(!$('#place').open)next?.querySelector('button')?.focus();
        }else if(!row&&saved.has(id))savedPlaces();
      }
    }
    if(b.dataset.mapday)openAtlas(+b.dataset.mapday);
    if(b.tagName==='A'&&b.hash&&b.hash===location.hash&&b.pathname===location.pathname&&b.hash!=='#top'){
      e.preventDefault();navigate();
    }
  });
  $$('dialog').forEach(d=>d.addEventListener('click',e=>{
    if(e.target!==d)return;
    const r=d.getBoundingClientRect();
    if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close();
  }));

  // Load the slippy map only if someone wants to see it. The place list and
  // directions remain usable if the browser cannot reach the tile service.
  let map, pins, mapLoading, shown=[], selectedDay=0;
  const mapDialog=$('#atlas');
  const groupColor=p=>p.day>4?'keys':'miami';
  const zoomToAll=()=>{
    if(!map)return;
    map.closePopup();
    map.fitBounds(shown.map(p=>p.coords),{padding:[44,44],maxZoom:15,animate:false});
    drawPins();
  };
  function focusPlace(p) {
    if(!map)return showPlace(p);
    map.setView(p.coords,Math.max(15,map.getZoom()),{animate:false});
    const popup='<button type="button" class="popup-card" data-place="'+p.id+'"><img src="'+photo(p.id,true)+'" alt=""><span>'+p.name+'<small>'+t('查看详情','See details')+'</small></span></button>';
    L.popup({offset:[0,-17],closeButton:false,minWidth:190,maxWidth:238,autoPanPadding:[12,12]})
      .setLatLng(p.coords).setContent(popup).openOn(map);
    $$('#map-places .spot').forEach(el=>el.classList.toggle('chosen',el.dataset.focus===p.id));
  }
  function drawPins() {
    pins.clearLayers();
    const groups=[];
    for(const p of shown){
      const pos=map.project(p.coords);
      const near=groups.find(g=>g.pos.distanceTo(pos)<39);
      if(near)near.points.push(p);else groups.push({points:[p],pos});
    }
    for(const {points} of groups){
      const p=points[0],many=points.length>1;
      const bounds=L.latLngBounds(points.map(place=>place.coords));
      const marker=L.marker(many?bounds.getCenter():p.coords,{
        title:many?points.map(item=>item.name).join(', '):p.name,
        icon:L.divIcon({className:'marker '+groupColor(p)+(many?' grouped':''),iconSize:[34,34],
          html:many?String(points.length):icon('pin')})
      }).addTo(pins);
      marker.on('click',()=>{
        if(many)map.fitBounds(bounds,{padding:[48,48],maxZoom:18});
        else focusPlace(p);
      });
    }
  }
  function initMap() {
    if(mapLoading)return mapLoading;
    mapLoading=new Promise((resolve,reject)=>{
      const lib=document.createElement('script');
      lib.src='js/vendor/leaflet/leaflet.js';
      lib.onerror=reject;
      lib.onload=()=>{
        map=L.map('map',{minZoom:5,maxZoom:19,zoomControl:false,attributionControl:true});
        map.attributionControl.setPrefix(false);
        L.control.zoom({position:'topright',zoomInTitle:t('放大','Zoom in'),zoomOutTitle:t('缩小','Zoom out')}).addTo(map);
        pins=L.layerGroup().addTo(map);
        const tiles=L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{
          maxZoom:19,attribution:'© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> contributors'
        }).addTo(map);
        let loaded=false;
        tiles.on('tileload',()=>{loaded=true;$('#map-error').hidden=true;});
        tiles.on('tileerror',()=>{if(!loaded)mapUnavailable();});
        map.on('zoomend',drawPins);
        map.on('popupclose',()=>$$('.spot.chosen').forEach(el=>el.classList.remove('chosen')));
        new ResizeObserver(()=>{if(mapDialog.open)map.invalidateSize();}).observe($('#map'));
        resolve();
      };
      document.head.append(lib);
    });
    return mapLoading;
  }
  function mapUnavailable() {
    $('#map-error').textContent=t('底图暂时无法加载，仍可从列表查看景点和导航。','Map tiles are unavailable. Use the list for place details and directions.');
    $('#map-error').hidden=false;
  }
  async function openAtlas(n) {
    selectedDay=n;
    shown=all.filter(p=>!n||p.day===n);
    $('#map-days').innerHTML=[0,1,2,3,4,5,6,7].map(i=>'<button type="button" aria-pressed="'+(n===i)+'" data-filter="'+i+'">'+(i?dayName(i):t('全部','All'))+'</button>').join('');
    $('#map-places').innerHTML=shown.map(p=>`<div class="spot" data-focus="${p.id}">
      <button type="button" data-center="${p.id}"><img alt="" src="${photo(p.id,true)}"><span><small class="${groupColor(p)}">${placeDay(p)}</small>${p.name}</span></button>
      <button type="button" data-place="${p.id}" aria-label="${p.name} · ${t('查看详情','See details')}">${icon('info')}</button></div>`).join('');
    $('#map-places').scrollTop=0;
    show(mapDialog);
    const active=$('#map-days [aria-pressed=true]');
    $('#map-days').scrollLeft=active.offsetLeft-$('#map-days').clientWidth/2+active.clientWidth/2;
    try {await initMap();}catch {mapLoading=null;mapUnavailable();return;}
    if(!mapDialog.open||n!==selectedDay)return;
    map.invalidateSize();
    const plus=$('#map .leaflet-control-zoom-in'),minus=$('#map .leaflet-control-zoom-out');
    plus.title=t('放大','Zoom in');minus.title=t('缩小','Zoom out');
    plus.setAttribute('aria-label',plus.title);minus.setAttribute('aria-label',minus.title);
    zoomToAll();
  }
  $('#show-map').onclick=()=>openAtlas(0);
  $('#map-days').onclick=e=>{
    const b=e.target.closest('[data-filter]');
    if(b){openAtlas(+b.dataset.filter);$('#map-days [aria-pressed=true]').focus({preventScroll:true});}
  };
  $('#map-places').onclick=e=>{
    const b=e.target.closest('[data-center]');
    if(b)focusPlace(find(b.dataset.center));
  };
  $('#fit').onclick=zoomToAll;
  translate();
  render(currentRegion);
  if(location.hash)navigate(true);
})();
