const {test} = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const {File} = require("node:buffer");
const source = fs.readFileSync(path.resolve(__dirname, "../js/dish-export.js"), "utf8");
const exporter = vm.runInNewContext(source + "\ndishExport", {
  File, URL, TextEncoder, location: new URL("https://example.org/dish_menu.html?private=1")
});

test("Shared links preserve ordered portions and contain no pantry or query data", () => {
  const dishes = new Map([[10,{}], [47,{}]]);
  const items = [{id:47, serves:2, private:"hidden"}, {id:10, serves:3}];
  const url = new URL(exporter.link(items, 5));
  assert.equal(url.href, "https://example.org/dish_menu.html#menu=5,47-2,10-3");
  const plan = exporter.readLink(url.hash,dishes);
  assert.equal(plan.people,5);
  assert.equal(plan.items.map(x=>x.id + "-" + x.serves).join(","),"47-2,10-3");
  for (const bad of ["", "#menu=3", "#menu=1,10-0", "#menu=7,10-1", "#menu=2,10-2,10-3", "#menu=1,7-1", "#menu=2,10-1<script>"]) {
    assert.equal(exporter.readLink(bad,dishes),null);
  }
});

test("Every PDF image page has a valid binary cross-reference offset", async () => {
  const binary = new File([new Uint8Array([255,216,255,0,12,225,255,217])], "test.jpg");
  const file = exporter.pdf([binary,binary]);
  assert.equal(file.type,"application/pdf");
  const pdf = Buffer.from(await file.arrayBuffer()).toString("latin1");
  assert.match(pdf, /^%PDF-1\.4/);
  assert.match(pdf, /\/Count 2/);
  const start = Number(pdf.match(/startxref\n(\d+)\n/)[1]);
  const xref = pdf.slice(start).split("\n");
  assert.deepEqual(xref.slice(0,2),["xref","0 9"]);
  for (let i=1;i<=8;i++) {
    const offset = Number(xref[i+2].slice(0,10));
    assert.ok(pdf.slice(offset).startsWith(i+" 0 obj"));
  }
});
