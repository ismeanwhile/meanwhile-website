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
const records = await collection.scanItems();
const byPointer = new Map(records.map((record) => [record.pointer, record.data]));
const project = records.find(({ data }) => data.id.value === id)?.data;
assert.equal(records.length, 11);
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

for (const index of collection.indexes) {
  const model = await index.getModel();
  const pointers = model.entries.map(({ pointer }) => pointer.toString());
  assert.equal(pointers.length, records.length);
  assert.equal(new Set(pointers).size, records.length);
  model.sortEntries();
  assert.deepEqual(
    model.entries.map(({ pointer }) => pointer.toString()),
    pointers,
    `Unsorted index: ${model.fieldNames}`,
  );
  for (const { pointer, values } of model.entries) {
    const record = byPointer.get(pointer.toString());
    assert(record, `Invalid pointer: ${pointer}`);
    if (record.id.value !== id) continue;
    for (const [i, field] of model.fieldNames.entries()) {
      const value = record[field];
      const expected = value?.type === "file" && value.value === "" ? null : (value ?? null);
      if (field === "GxTmwxrwO" && value?.value === "" && values[i] === null) continue;
      assert.deepEqual(values[i], expected, field);
    }
  }
}

const locale = { localeId: "default" };
assert.equal(await cms.a.getRecordIdBySlug(slug, locale), id);
assert.equal(await cms.a.getSlugByRecordId(id, locale), slug);
assert.equal(await cms.a.getRecordIdBySlug("theishu", locale), undefined);
console.log(
  "Portfolio CMS: 11 records, 49 sorted indexes, 539 valid pointers, Smart Farm slug and assets OK.",
);
