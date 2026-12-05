import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";

const id = "EUa6_FEc1";
const slug = "smart-farm-intelligence";
const root = new URL("../public/", import.meta.url);
const bundle = new URL(
  "mirror-assets/framerusercontent.com/sites/4Txmcbcepuaft1baxWUW9z/qOQe0xwFx.CgZlbBu5.mjs",
  root,
);

// Run the site's own CMS reader against local files. No server or network needed.
globalThis.location = new URL("http://localhost");
globalThis.fetch = async (input) => {
  const { origin, pathname } = new URL(input);
  assert.equal(origin, location.origin);
  assert.match(pathname, /^\/mirror-assets\/framerusercontent\.com\/cms\/[\w/-]+\.framercms$/);
  return new Response(await readFile(new URL(pathname.slice(1), root)));
};

const cms = await import(bundle);
cms.r();
const collection = cms.i.collectionByLocaleId.default;
const idIndex = await collection.indexes[0].getModel();
assert.deepEqual(idIndex.fieldNames, ["id"]);
const coldRecords = await collection.resolveItems(
  idIndex.entries.map(({ pointer }) => pointer.toString()),
);
const records = await collection.scanItems();
const byPointer = new Map(records.map((record) => [record.pointer, record.data]));
assert.deepEqual(new Map(coldRecords.map(({ pointer, data }) => [pointer, data])), byPointer);
const project = records.find(({ data }) => data.id.value === id)?.data;
assert.equal(records.length, 11);
const copyFields = {
  fN1vxOGGZ: /<div class="framer-14z51j"[^>]*><p[^>]*>([^<]+)<\/p>/g,
  Vw26E5dd3: /<title>([^<]+)<\/title>/g,
  Vl015ZreV: /<meta name="description" content="([^"]+)"[^>]*>/g,
};
for (const { data } of records) {
  const slug = data.PaLGDVV0Z.value;
  const html = await readFile(
    new URL(`../content/mirror-pages/work/${slug}/index.html`, root),
    "utf8",
  );
  const labels = [...html.matchAll(/<div class="framer-qxb6zg"[^>]*><p[^>]*>([^<]+)<\/p>/g)];
  assert.ok(labels.length, `${slug}: missing service labels`);
  for (const [, label] of labels) {
    assert.equal(label.replaceAll("&amp;", "&"), data.GIXLnDmCT.value, `${slug}: service label`);
  }

  // ponytail: read the exported query map; switch to the native decoder if its format changes.
  const handover = html.match(/<script type="framer\/handover"[^>]*>([^<]+)<\/script>/)?.[1];
  assert.ok(handover, `${slug}: missing handover`);
  const pool = JSON.parse(handover);
  const [kind, ...queryMap] = pool[pool[0]["0"]];
  assert.equal(kind, "Map");
  const detail = queryMap
    .filter((_, i) => i % 2 === 1)
    .flatMap((index) => pool[index].map((rowIndex) => pool[rowIndex]))
    .find((row) => Object.keys(copyFields).every((field) => Object.hasOwn(row, field)));
  assert.ok(detail, `${slug}: missing handover detail`);
  for (const [field, pattern] of Object.entries(copyFields)) {
    const matches = [...html.matchAll(pattern)];
    assert.equal(matches.length, 1, `${slug}: ${field} snapshot source`);
    const expected = matches[0][1].replaceAll("&amp;", "&");
    assert.equal(data[field].value, expected, `${slug}: ${field} CMS copy`);
    assert.equal(pool[pool[detail[field]].value], expected, `${slug}: ${field} handover copy`);
  }
}
assert.equal(collection.indexes.length, 49);
assert.equal(project.nWGsIqAb2.value, "gh");
assert.equal(project.qwRo24m8D.value, "");
assert.equal(project.Ak8hpUkis.value, "Smart Farm Intelligence");
assert.equal(project.ePveuLXb2.value, "Web Platform");
assert.equal(project.GoMV7FgAu.value.pixelWidth, 1140);
assert(!/prototipe|prototype|simulasi|simulated|demo setting/i.test(JSON.stringify(project)));
const gallery = JSON.parse(await readFile(new URL("portfolio/gallery.json", root), "utf8"))[slug];
assert.deepEqual(
  ["DkWhLNwBN", "B50I7Yc8O", "KlocO0FSN"].map((key) => project[key].value.src),
  gallery.map(({ file }) => file),
);
for (const { src } of Object.values(project)
  .filter((field) => field?.type === "responsiveimage")
  .map((field) => field.value)) {
  assert(src.startsWith(`/portfolio/${slug}-`), src);
  await access(new URL(src.slice(1), root));
}

const indexUrl = collection.indexes[0].options.url;
const indexBytes = Buffer.from(await (await fetch(indexUrl)).arrayBuffer());
let end = 0;
for (const index of collection.indexes) {
  const { from, to } = index.options.range;
  assert.equal(index.options.url, indexUrl);
  assert.equal(from, end, "Index ranges must be contiguous");
  end = to;
  const model = await index.getModel();
  const pointers = model.entries.map(({ pointer }) => pointer.toString());
  assert.equal(pointers.length, records.length);
  assert.equal(new Set(pointers).size, records.length);
  assert.deepEqual(Buffer.from(model.serialize()), indexBytes.subarray(from, to));
  assert.deepEqual(
    model.entries.map(({ pointer }) => pointer.toString()),
    pointers,
    `Unsorted index: ${model.fieldNames}`,
  );
  for (const { pointer, values } of model.entries) {
    const record = byPointer.get(pointer.toString());
    assert(record, `Invalid pointer: ${pointer}`);
    for (const [i, field] of model.fieldNames.entries()) {
      const value = record[field];
      const expected = value?.type === "file" && value.value === "" ? null : (value ?? null);
      if (field === "GxTmwxrwO" && value?.value === "" && values[i] === null) continue;
      assert.deepEqual(values[i], expected, field);
    }
  }
}
assert.equal(end, indexBytes.length);

const locale = { id: "default", code: "en", slug: "" };
for (const { data } of records) {
  assert.equal(await cms.a.getRecordIdBySlug(data.PaLGDVV0Z.value, locale), data.id.value);
  assert.equal(await cms.a.getSlugByRecordId(data.id.value, locale), data.PaLGDVV0Z.value);
}
assert.equal(await cms.a.getRecordIdBySlug("theishu", locale), undefined);
console.log(
  "Portfolio CMS: 11 records, 33 matched snapshot and handover fields, 49 sorted indexes, 539 valid pointers.",
);
