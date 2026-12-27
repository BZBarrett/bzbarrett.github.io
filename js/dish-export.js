// Menu posters are rendered on this device. The same JPEGs are used for
// preview, image sharing and each A4 page in the selected language.
const dishExport = (() => {
  const {t, lang, dishes, serves, recipe, amount} = typeof dishLanguage === "undefined"
    ? {t: s => s, lang: zh => zh, dishes: n => n + " 道", serves: n => n + " 人份",
      recipe: d => d, amount: s => s} : dishLanguage;
  const width = 1584, height = 2240;
  const serif = '"Songti SC","STSong","Noto Serif CJK SC",serif';
  const sans = '"PingFang SC","Microsoft YaHei",sans-serif';
  const pad = n => String(n).padStart(2, "0");

  async function photo(id) {
    const image = new Image();
    image.src = `images/dish-menu/${id}.webp${String(id).startsWith("week-") ? "?v=2" : ""}`;
    try {
      await image.decode();
      return image;
    } catch { return null; }
  }

  async function render(items, people, active = () => true, week = null) {
    const pages = [];
    const count = Math.ceil(items.length / 9);
    const west = items.every(d => d.cuisine === "西餐");
    const kind = west ? "西式餐桌" : items.every(d => d.cuisine === "中餐") ? "中式家宴" : "中西合席";
    const accent = west ? "#394f34" : "#98291f";
    const now = new Date();
    const date = [now.getFullYear(), pad(now.getMonth()+1), pad(now.getDate())].join(" . ");
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d");
    ctx.imageSmoothingQuality = "high";
    const text = (str, x, y, size, color, max, font = sans, align = "left", weight = 500) => {
      ctx.fillStyle = color;
      ctx.textAlign = align;
      ctx.textBaseline = "middle";
      ctx.font = `${weight} ${size}px ${font}`;
      ctx.fillText(str, x, y, max);
    };
    const box = (x, y, w, h, r, color) => {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.roundRect(x, y, w, h, r);
      ctx.fill();
    };
    function dishPhoto(image, x, y, w, h, radius) {
      if (!image) {
        box(x,y,w,h,radius,"#f5ecdd");
        text("Barrett", x+w/2, y+h/2, 45, accent, w, "Georgia", "center");
        return;
      }
      const scale = Math.max(w / image.width, h / image.height);
      ctx.save();
      ctx.beginPath();
      ctx.roundRect(x,y,w,h,radius);
      ctx.clip();
      ctx.drawImage(image, x+(w-image.width*scale)/2, y+(h-image.height*scale)/2, image.width*scale, image.height*scale);
      ctx.restore();
    }

    if (week) {
      const green = "#254836", cream = "#fff9e9", sage = "#e9efe2", muted = "#635c4c";
      const photos = await Promise.all(items.map(d => photo(d.id)));
      if (!active()) return [];
      box(0,0,width,height,0,"#fbf8ef");
      box(0,0,width,476,0,green);
      text("B A R R E T T ’ S    K I T C H E N",80,75,29,"#ffdfaa",700,"Georgia","left",600);
      text(dishWeek.title(),76,177,86,cream,880,serif,"left",700);
      text(week.caption,width-80,182,35,cream,530,sans,"right");
      text(dishWeek.dailyNote(),80,316,34,"#ffdfaa",300,sans,"left",600);
      const values = dishWeek.amounts(week.daily);
      dishWeek.nutrients().forEach((label,i) => {
        const x = 512 + i*218;
        text(label,x,304,29,"#d9e6d8",200,sans,"center");
        text(values[i],x,367,43,cream,208,sans,"center",650);
      });
      items.forEach((m,i) => {
        const x = 80+i*484+(3-items.length)*242;
        dishPhoto(photos[i],x,526,456,456,28);
        text(m.name,x+228,1048,37,green,450,sans,"center",700);
        text(dishWeek.amounts(m.macros)[0]+"  ·  "+lang("蛋白质 ","")+Math.round(m.macros[1])+lang(" 克"," g protein")+"  ·  "+lang(m.serves+" 份",serves(m.serves)),x+228,1110,30,muted,446,sans,"center");
      });
      const cell = (width-328)/week.perDay;
      const column = j => 248+(j+0.5)*cell;
      const rowH = 610/week.dayCount;
      box(80,1190,width-160,98,18,green);
      text(lang("日期","Day"),164,1239,36,cream,150,sans,"center",600);
      dishWeek.times(week).forEach((name,i) => text(name,column(i),1239,36,cream,cell-12,sans,"center",600));
      week.days.forEach(({label,meals},i) => {
        const y = 1288 + i*rowH;
        if (i%2 === 0) box(80,y,width-160,rowH,10,sage);
        text(label,164,y+rowH/2,38,green,156,sans,"center",650);
        meals.forEach((m,j) => text(m.short,column(j),y+rowH/2,week.perDay>4 ? 30 : 36,"#342e24",cell-12,sans,"center"));
      });
      const allocation = week.legacy ? lang("原版餐表","Original schedule") : week.breakfast ? lang("早餐单独安排","Separate breakfast") : lang("各餐均分目标","Equal meal targets");
      text(dishWeek.themes()[week.plan]+"  ·  "+allocation+"  ·  "+lang(`每天 ${week.perDay} 餐，共备 ${week.totalBoxes} 盒`,`${week.perDay} per day · ${week.totalBoxes} boxes total`),
        80,1987,33,green,width-160,sans,"left",600);
      const goals = dishWeek.amounts(week.target).map((v,i) => dishWeek.nutrients()[i]+" "+v).join("  ·  ");
      text(week.auto ? lang("每日目标  ·  ","Daily targets  ·  ")+goals :
        lang("营养为每人估算值，请根据体重、训练量和目标调整。","Estimates per person. Adjust portions to your weight, training and goals."),80,2065,32,muted,width-160);
      box(80,2130,width-160,2,0,"#d6cebb");
      text("USDA FoodData Central    /    SR Legacy",80,2184,27,muted,950);
      text(date,width-80,2184,30,muted,420,"Georgia","right");
      const blob = await new Promise(resolve => canvas.toBlob(resolve, "image/jpeg", .94));
      if (!blob) throw new Error("无法生成餐表图片");
      canvas.width = canvas.height = 1;
      return [new File([blob],`Barrett-${dishWeek.title()}.jpg`,{type:"image/jpeg"})];
    }

    for (let p = 0; p < count; p++) {
      const group = items.slice(p*9, (p+1)*9);
      const photos = await Promise.all(group.map(d => photo(d.id)));
      if (!active()) return [];
      ctx.fillStyle = "#f9f4ea";
      ctx.fillRect(0,0,width,height);
      box(0,0,width,406,0,accent);
      ctx.save();
      ctx.beginPath();
      ctx.rect(0,0,width,406);
      ctx.clip();
      ctx.strokeStyle = "#fee5a566";
      ctx.lineWidth = 3;
      for (let r = 285; r <= 635; r += 24) {
        ctx.beginPath();
        ctx.arc(1300,164,r,0,Math.PI*2);
        ctx.stroke();
      }
      const featured = group.findIndex(d => ["海鲜", "主菜", "鸡肉", "猪肉", "牛肉", "蛋豆"].includes(d.cat));
      dishPhoto(photos[featured] || photos.find(Boolean),1020,-108,554,554,277);
      ctx.restore();
      text("B A R R E T T ’ S   K I T C H E N", 84, 82, 29, "#ffe3ac", 710, "Georgia", "left", 600);
      text(t("今日菜单"),78,208,lang(133,108),"#fffaf0",760,serif,"left",700);
      text(lang(`${kind}    /    ${people} 人    /    ${items.length} 道`, `${t(kind)}    /    Table for ${people}    /    ${dishes(items.length)}`),86,337,39,"#fff1d2",790);
      const n = group.length;
      const list = n === 2 || n === 3;
      const cols = n <= 3 ? 1 : n <= 6 ? 2 : 3;
      const rows = Math.ceil(n / cols), gutter = 32;
      const cardW = (width-140-gutter*(cols-1))/cols;
      const cardH = (1612-gutter*(rows-1))/rows;
      group.forEach((source, i) => {
        const d = recipe(source);
        const row = Math.floor(i/cols);
        const rowCount = Math.min(cols,n-row*cols);
        const x = 70 + (i%cols+(cols-rowCount)/2)*(cardW+gutter);
        const y = 470 + row*(cardH+gutter);
        box(x,y,cardW,cardH,32,"#fffef9");
        const imageH = list ? cardH-40 : cardH-(n===1?312:lang(164,196));
        const imageW = list ? Math.min(630,imageH) : cardW-40;
        dishPhoto(photos[i],x+20,y+20,imageW,imageH,21);
        const tx = list ? x+imageW+76 : x+cardW/2;
        const ty = list ? y+cardH/2-18 : y+imageH+(n===1?115:74);
        const align = list ? "left" : "center";
        const limit = list ? cardW-imageW-110 : cardW-56;
        const size = n===1?90:list?72:cols===2?54:46;
        ctx.font = `700 ${size}px ${serif}`;
        const lines = [d.name];
        const words = d.name.split(" ");
        if (words.length > 1 && ctx.measureText(d.name).width > limit) {
          let split = 1, shortest = Infinity;
          for (let k = 1; k < words.length; k++) {
            const a = words.slice(0,k).join(" "), b = words.slice(k).join(" ");
            const larger = Math.max(ctx.measureText(a).width, ctx.measureText(b).width);
            if (larger < shortest) { shortest = larger; split = k; }
          }
          lines.splice(0,1,words.slice(0,split).join(" "),words.slice(split).join(" "));
        }
        const offset = lines.length === 2 ? size * .55 : 0;
        if (list) text(pad(p*9+i+1)+"   /   "+d.cat,tx,ty-105-offset,36,accent,limit,"Georgia, "+serif);
        lines.forEach((label,j)=>text(label,tx,ty-offset+j*size*1.1,size,"#32271f",limit,serif,align,700));
        const meta = list ? serves(d.serves) + (d.mins ? lang("    ·    约 " + d.mins + " 分钟","    ·    " + d.mins + " min") : "") :
          d.cat + "    ·    " + serves(d.serves);
        text(meta,tx,ty+(n<=3?104:56)+offset,n<=3?42:31,accent,limit,sans,align);
      });
      box(70,2132,width-140,2,0,"#dac9ae");
      text(date,72,2186,29,"#776551",360,"Georgia");
      text(t("配图由 AI 生成，仅供参考"),width/2,2186,26,"#776551",680,sans,"center");
      text(`${pad(p+1)}    /    ${pad(count)}`,width-72,2186,32,accent,300,"Georgia","right");
      const blob = await new Promise(resolve => canvas.toBlob(resolve, "image/jpeg", .94));
      if (!blob) throw new Error("无法生成菜单图片");
      pages.push(new File([blob], `Barrett-${titles.menu}-${pad(p+1)}.jpg`, {type: "image/jpeg"}));
    }
    canvas.width = canvas.height = 1;
    return pages;
  }

  const titles = {
    get menu() { return t("菜单"); },
    get list() { return t("食材清单"); },
    get buy() { return t("补买清单"); },
    get steps() { return t("制作步骤"); },
    get all() { return t("完整菜单"); }
  };
  async function sheets(kind, items, people, lists, active, week) {
    const result = [];
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d");
    const accent = week || items.every(d => d.cuisine === "西餐") ? "#395537" : "#98291f";
    const ink = "#30241c", muted = "#736355";
    const bottom = height - 140;
    const line = (s, x, y, size, color = ink, max = width-200, weight = 500, align = "left", font = sans) => {
      ctx.font = `${weight} ${size}px ${font}`;
      ctx.fillStyle = color;
      ctx.textBaseline = "middle";
      ctx.textAlign = align;
      ctx.fillText(s,x,y,max);
    };
    const rule = y => {
      ctx.fillStyle = "#ded4c3";
      ctx.fillRect(88,y,width-176,2);
    };
    function wrap(s,size,limit) {
      ctx.font = `500 ${size}px ${sans}`;
      const lines = [];
      let row = "";
      for (const ch of s.match(/[A-Za-z0-9][A-Za-z0-9’.,°–%-]*|./gu) || []) {
        if (row && ctx.measureText(row + ch).width > limit && !/[。！？，、）℃]/.test(ch)) {
          lines.push(row.trimEnd());
          row = "";
        }
        if (row || ch.trim()) row += ch;
      }
      if (row) lines.push(row);
      return lines;
    }
    let y = 0;
    function page(title, caption) {
      if (!active()) throw new Error("已关闭导出");
      ctx.fillStyle = "#fffcf6";
      ctx.fillRect(0,0,width,height);
      ctx.fillStyle = accent;
      ctx.fillRect(0,0,width,272);
      line("B A R R E T T ’ S    K I T C H E N",90,67,28,"#ffdfaa",680,600,"left","Georgia");
      line(title,86,173,lang(86,Math.min(80, 1850 / title.length)),"#fffdf5",935,700,"left",serif);
      line(caption,width-92,180,38,"#fff5db",425,500,"right");
      y = 330;
    }
    async function finish() {
      rule(height-102);
      line(titles[kind]+"    /    "+(week ? week.caption : lang(people+" 人桌","Table for "+people)),92,height-54,30,muted);
      line(pad(result.length+1),width-92,height-54,38,accent,320,600,"right","Georgia");
      const blob = await new Promise(resolve => canvas.toBlob(resolve,"image/jpeg",.94));
      if (!blob) throw new Error("生成图片失败");
      result.push(new File([blob],`Barrett-${titles[kind]}-${pad(result.length+1)}.jpg`,{type:"image/jpeg"}));
    }
    if (kind === "steps") {
      for (const source of week ? dishWeek.cookingSheets(week) : items) {
        const d = week ? source : recipe(source);
        const steps = week ? d.steps : dishPlanner.directions(d.steps);
        const start = continued => page(d.name,serves(d.serves)+"   /   "+(continued ? t("接上页") : steps.length + lang(" 步"," steps")));
        start(false);
        const blocks = steps.map((s,i) => {
          const [body, ...notes] = s.split("【要点】");
          return {number:i+1, body, note:notes.join(" ")};
        });
        if (d.tip) blocks.push({number:0,body:t("厨房笔记"),note:d.tip});
        for (const block of blocks) {
          const rows = [
            ...wrap(block.body,43,1240).map(text=>({text, size:43, h:65, color:ink})),
            ...wrap(block.note ? (block.number ? t("要点")+"  " : "") + block.note : "",37,1240)
              .map(text=>({text,size:37,h:56,color:muted}))
          ];
          const blockHeight = rows.reduce((sum,r)=>sum+r.h,0) + 43;
          if (y > 330 && y + Math.min(blockHeight, bottom-330) > bottom) {
            await finish();
            start(true);
          }
          for (let i=0; i<rows.length; i++) {
            const r = rows[i];
            const overflow = y+r.h > bottom;
            if (overflow) { await finish(); start(true); }
            if (!i || overflow) {
              ctx.fillStyle = block.number ? accent : "#9e7b44";
              ctx.beginPath();
              ctx.arc(130,y+32,35,0,Math.PI*2);
              ctx.fill();
              line(block.number ? String(block.number) : lang("记","i"),130,y+33,34,"white",59,650,"center");
            }
            line(r.text,204,y+r.h/2,r.size,r.color,1280);
            y += r.h;
          }
          y += 20;
          if (y<bottom) rule(y);
          y += 23;
        }
        await finish();
      }
    } else {
      const groups = [[lists.need, "需要补买"]];
      if (kind === "list") groups.push([lists.have,week ? "已有食材 · 本周用量" : "已有食材 · 本桌用量"],[lists.optional,"可选配料"]);
      const start = () => {
        page(titles[kind],week ? week.caption : lang(`${items.length} 道菜   /   ${people} 人`, `${dishes(items.length)}   /   For ${people}`));
        if (week) {
          for (const note of wrap(dishWeek.weightNote(week),31,width-184)) {
            line(note,92,y,31,muted);
            y += 43;
          }
        }
      };
      start();
      const formatAmount = (row, buy) => amount(dishPlanner.amount(row, buy));
      const nonempty = groups.filter(([rows]) => rows.length);
      const entries = nonempty.flatMap(([rows]) => rows);
      const annotated = entries.filter(row => row.marked || (kind==="list" && row.used && lists.need.includes(row))).length;
      const spacing = week ? Math.min(69,Math.max(58,Math.floor(
        (bottom-y-87*nonempty.length-44*annotated) / Math.max(1,entries.length)))) : 93;
      for (const [rows, label] of groups) {
        if (!rows.length) continue;
        const buying = rows === lists.need;
        const heading = () => {
          line(t(label)+"   ·   "+rows.length+lang(" 种",""),92,y+28,44,accent,1190,650);
          y += week ? 71 : 86;
        };
        const firstNote = rows[0].marked || (buying && kind==="list" && rows[0].used);
        if (y+(week ? 71+spacing+(firstNote ? 44 : 0) : 220) > bottom) { await finish(); start(); }
        heading();
        for (const row of rows) {
          const notes = [];
          if (kind !== "buy" && buying && row.used) notes.push(lang("总需 ","Total ")+formatAmount({...row,amount:row.total})+lang("，已备 ",", on hand ")+formatAmount({...row,amount:row.used}));
          if (row.frying && rows !== lists.optional) notes.push(t("含备炸油"));
          if (row.marked) notes.push(t("已购齐"));
          const rowH = spacing + (notes.length ? 44 : 0);
          if (y+rowH > bottom) { await finish(); start(); heading(); }
          const center = y + (week ? spacing/2 : 45);
          if (buying) {
            ctx.strokeStyle = "#bba98f";
            ctx.lineWidth = 3;
            ctx.strokeRect(99,center-18,36,36);
          }
          line(t(row.name),buying ? 168 : 99,center,week ? 38 : 43,ink,810);
          line(formatAmount(row,buying),width-100,center,week ? 38 : 43,accent,500,600,"right");
          if (notes.length) line(notes.join("   ·   "),buying ? 168 : 99,center+(week ? 49 : 56),32,muted);
          y += rowH;
          rule(y);
        }
        y += week ? 16 : 38;
      }
      if (!groups.some(([rows]) => rows.length)) line(t("必需食材已备齐"),92,y+48,48,accent);
      await finish();
    }
    canvas.width = canvas.height = 1;
    return result;
  }

  async function documentPages(kind, items, people, lists, active = () => true, week = null) {
    if (kind === "menu") return render(items,people,active,week);
    if (kind !== "all") return sheets(kind,items,people,lists,active,week);
    const pages = await render(items,people,active,week);
    for (const section of ["list","steps"]) {
      if (!active()) return [];
      pages.push(...await sheets(section,items,people,lists,active,week));
    }
    return pages;
  }

  // Minimal PDF with one DCT image per page. Offsets are byte positions,
  // not string lengths. Each original photo page is embedded without recompression.
  function pdf(pages, kind = "menu") {
    const parts = [], offsets = [0], encoder = new TextEncoder();
    let size = 0;
    function append(content) {
      const bytes = typeof content === "string" ? encoder.encode(content) : content;
      parts.push(bytes);
      size += bytes.size ?? bytes.byteLength;
    }
    function object(number, body, stream) {
      offsets[number] = size;
      append(`${number} 0 obj\n<<${body}>>\n`);
      if (stream) {
        append("stream\n");
        append(stream);
        append("\nendstream\n");
      }
      append("endobj\n");
    }
    append("%PDF-1.4\n%âãÏÓ\n");
    object(1, "/Type /Catalog /Pages 2 0 R");
    const kids = pages.map((_,i)=>`${3+i*3} 0 R`).join(" ");
    object(2, `/Type /Pages /Count ${pages.length} /Kids [${kids}]`);
    pages.forEach((image,i) => {
      const k = 3+i*3;
      object(k, `/Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /XObject << /Poster ${k+1} 0 R >> >> /Contents ${k+2} 0 R`);
      object(k+1, `/Type /XObject /Subtype /Image /Width ${width} /Height ${height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${image.size}`, image);
      const commands = encoder.encode("q 595 0 0 842 0 0 cm /Poster Do Q");
      object(k+2, "/Length "+commands.length, commands);
    });
    const start = size;
    append(`xref\n0 ${offsets.length}\n0000000000 65535 f \n`);
    for (const offset of offsets.slice(1)) append(String(offset).padStart(10,"0")+" 00000 n \n");
    append(`trailer\n<< /Size ${offsets.length} /Root 1 0 R >>\nstartxref\n${start}\n%%EOF\n`);
    return new File(parts, "Barrett-" + titles[kind] + ".pdf", {type:"application/pdf"});
  }

  function link(items, people) {
    const url = new URL(location.pathname, location.origin);
    url.hash = "menu=" + people + "," + items.map(d => d.id + "-" + d.serves).join(",");
    return url.href;
  }

  function readLink(hash, byId) {
    if (!hash.startsWith("#menu=")) return null;
    const [count, ...rows] = hash.slice(6).split(",");
    if (!/^[1-6]$/.test(count) || !rows.length || rows.length > byId.size) return null;
    const seen = new Set(), items = [];
    for (const row of rows) {
      const match = /^([1-9]\d*)-([1-6])$/.exec(row);
      if (!match || !byId.has(+match[1]) || seen.has(+match[1])) return null;
      seen.add(+match[1]);
      items.push({id:+match[1], serves:+match[2]});
    }
    return {people:+count, items};
  }
  return {render, pdf, link, readLink, documentPages, titles};
})();
