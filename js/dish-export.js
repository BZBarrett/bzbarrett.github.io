// Menu posters are rendered on this device. The same JPEGs are used for
// preview, image sharing and each A4 page, including the Chinese lettering.
const dishExport = (() => {
  const width = 1584, height = 2240;
  const serif = '"Songti SC","STSong","Noto Serif CJK SC",serif';
  const sans = '"PingFang SC","Microsoft YaHei",sans-serif';
  const pad = n => String(n).padStart(2, "0");

  async function photo(id) {
    const image = new Image();
    image.src = `images/dish-menu/${id}.webp`;
    try {
      await image.decode();
      return image;
    } catch { return null; }
  }

  async function render(items, people) {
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

    for (let p = 0; p < count; p++) {
      const group = items.slice(p*9, (p+1)*9);
      const photos = await Promise.all(group.map(d => photo(d.id)));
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
      text("今日菜单",78,208,133,"#fffaf0",760,serif,"left",700);
      text(`${kind}    /    ${people} 人    /    ${items.length} 道`,86,337,39,"#fff1d2",790);
      const n = group.length;
      const list = n === 2 || n === 3;
      const cols = n <= 3 ? 1 : n <= 6 ? 2 : 3;
      const rows = Math.ceil(n / cols), gutter = 32;
      const cardW = (width-140-gutter*(cols-1))/cols;
      const cardH = (1612-gutter*(rows-1))/rows;
      group.forEach((d, i) => {
        const row = Math.floor(i/cols);
        const rowCount = Math.min(cols,n-row*cols);
        const x = 70 + (i%cols+(cols-rowCount)/2)*(cardW+gutter);
        const y = 470 + row*(cardH+gutter);
        box(x,y,cardW,cardH,32,"#fffef9");
        const imageH = list ? cardH-40 : cardH-(n===1?312:164);
        const imageW = list ? Math.min(630,imageH) : cardW-40;
        dishPhoto(photos[i],x+20,y+20,imageW,imageH,21);
        const tx = list ? x+imageW+76 : x+cardW/2;
        const ty = list ? y+cardH/2-18 : y+imageH+(n===1?115:74);
        const align = list ? "left" : "center";
        const limit = list ? cardW-imageW-110 : cardW-56;
        if (list) text(pad(p*9+i+1)+"   /   "+d.cat,tx,ty-105,36,accent,limit,"Georgia, "+serif);
        text(d.name,tx,ty,n===1?90:list?72:cols===2?54:46,"#32271f",limit,serif,align,700);
        const meta = list ? `${d.serves} 人份${d.mins ? "    ·    约 " + d.mins + " 分钟" : ""}` :
          `${d.cat}    ·    ${d.serves} 人份`;
        text(meta,tx,ty+(n<=3?104:56),n<=3?42:31,accent,limit,sans,align);
      });
      box(70,2132,width-140,2,0,"#dac9ae");
      text(date,72,2186,29,"#776551",360,"Georgia");
      text("配图由 AI 生成，仅供参考",width/2,2186,26,"#776551",680,sans,"center");
      text(`${pad(p+1)}    /    ${pad(count)}`,width-72,2186,32,accent,300,"Georgia","right");
      const blob = await new Promise(resolve => canvas.toBlob(resolve, "image/jpeg", .94));
      if (!blob) throw new Error("无法生成菜单图片");
      pages.push(new File([blob], `Barrett-菜单-${pad(p+1)}.jpg`, {type: "image/jpeg"}));
    }
    canvas.width = canvas.height = 1;
    return pages;
  }

  // Minimal PDF with one DCT image per page. Offsets are byte positions,
  // not string lengths. Each original photo page is embedded without recompression.
  function pdf(pages) {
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
    return new File(parts, "Barrett-菜单.pdf", {type:"application/pdf"});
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
  return {render, pdf, link, readLink};
})();
