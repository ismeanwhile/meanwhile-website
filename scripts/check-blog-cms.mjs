import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { access, readFile, readdir } from "node:fs/promises";

const root = new URL("../public/", import.meta.url);
const pages = new URL("../content/mirror-pages/blog/", import.meta.url);
const bundles = new URL("mirror-assets/framerusercontent.com/sites/4Txmcbcepuaft1baxWUW9z/", root);
const prefix =
  "/mirror-assets/framerusercontent.com/cms/mRIXaS4UlqB0MzOr2fgU/FzPvuTRvn99zWLOJ4Nbw/";
const indexPath = `${prefix}k8eb6OYNe-indexes-default-0.framercms`;
const chunkPath = `${prefix}k8eb6OYNe-chunk-default-0.framercms`;
const files = new Map(
  await Promise.all(
    [indexPath, chunkPath].map(async (path) => [
      path,
      await readFile(new URL(path.slice(1), root)),
    ]),
  ),
);

// Next serves complete public files; do not emulate CDN range responses or allow live fetches.
globalThis.location = new URL("http://localhost");
globalThis.fetch = async (input) => {
  const { origin, pathname, search } = new URL(input);
  assert.equal(origin, location.origin);
  assert.equal(search, "");
  assert(files.has(pathname), pathname);
  return new Response(files.get(pathname));
};

const cms = await import(new URL("k8eb6OYNe.CQzUFR8N.mjs", bundles));
cms.r();
const { w: QueryEngine } = await import(new URL("framer.CmssEtNn.mjs", bundles));
const collection = cms.i.collectionByLocaleId.default;
const cmsIndex = collection.indexes[0];
const idIndex = await cmsIndex.getModel();
assert.deepEqual(idIndex.fieldNames, ["id"]);
const pointers = idIndex.entries.map(({ pointer }) => pointer).sort((a, b) => a.compare(b));
const cold = await collection.resolveItems([pointers[2].toString(), pointers[0].toString()]);
const records = await collection.scanItems();
const byPointer = new Map(records.map(({ pointer, data }) => [pointer, data]));
assert.deepEqual(
  cold.map(({ pointer, data }) => data),
  cold.map(({ pointer }) => byPointer.get(pointer)),
);
assert.equal(records.length, 9);
let chunkEnd = 4;
for (const { pointer } of records) {
  const [chunk, offset, length] = pointer.split("/").map(Number);
  assert.equal(chunk, 0);
  assert.equal(offset, chunkEnd);
  assert(length > 0);
  chunkEnd += length;
}
assert.equal(chunkEnd, files.get(chunkPath).length);

const indexBytes = files.get(indexPath);
assert.equal(collection.indexes.length, 17);
let end = 0;
for (const index of collection.indexes) {
  const { from, to } = index.options.range;
  assert.equal(new URL(index.options.url).pathname, indexPath);
  assert.equal(from, end);
  end = to;
  const model = await index.getModel();
  assert.deepEqual(model.fieldNames, index.options.fieldNames);
  const order = model.entries.map(({ pointer }) => pointer.toString());
  assert.deepEqual(new Set(order), new Set(byPointer.keys()));
  assert.equal(order.length, records.length);
  assert.deepEqual(Buffer.from(model.serialize()), indexBytes.subarray(from, to));
  assert.deepEqual(
    model.entries.map(({ pointer }) => pointer.toString()),
    order,
  );
  for (const { pointer, values } of model.entries) {
    const record = byPointer.get(pointer.toString());
    assert.deepEqual(
      values,
      model.fieldNames.map((field) => record[field] ?? null),
    );
  }
}
assert.equal(end, indexBytes.length);
const invalid = new cmsIndex.constructor({ ...cmsIndex.options, range: { from: 0, to: end + 1 } });
await assert.rejects(invalid.getModel(), /Unexpected response length/);

// ponytail: parse this export's handover map; use the native handover decoder if the format changes.
async function readHandover(path) {
  const html = await readFile(new URL(path, pages), "utf8");
  const raw = html.match(/<script type="framer\/handover"[^>]*>([^<]+)<\/script>/)?.[1];
  assert(raw, path);
  const pool = JSON.parse(raw);
  const unpack = (i) => {
    assert(Number.isInteger(i) && i >= 0 && i < pool.length, path);
    const v = pool[i];
    if (v === null || typeof v !== "object") return v;
    if (Array.isArray(v)) return v.map(unpack);
    return Object.fromEntries(Object.entries(v).map(([k, ref]) => [k, unpack(ref)]));
  };
  const [kind, ...entries] = pool[pool[0][0]];
  assert.equal(kind, "Map");
  return {
    html,
    queries: new Map(
      entries.flatMap((ref, i) => (i % 2 ? [] : [[pool[ref], unpack(entries[i + 1])]])),
    ),
  };
}

const expectedCategories = {
  cWbDOeORN: "JTC9S0zj3",
  NMfIphS3f: "OfRV7qT1Z",
  qSRRP9CR2: "OfRV7qT1Z",
  zr4nw_0nj: "ZC53zsyPB",
  elljqIJSh: "ZC53zsyPB",
  hDdpid8KG: "JTC9S0zj3",
  lGH_W4EXo: "sbsKP1Q22",
  sv1CxkG0y: "sbsKP1Q22",
  daeM6NdRh: "sbsKP1Q22",
};
const locale = { id: "default", code: "en", slug: "" };
const slugs = records.map(({ data }) => data.vxlTCs4Pt.value);
const folders = (await readdir(pages, { withFileTypes: true })).filter((entry) =>
  entry.isDirectory(),
);
assert.deepEqual([...slugs].sort(), folders.map(({ name }) => name).sort());
assert.deepEqual(
  records.map(({ data }) => data.id.value),
  Object.keys(expectedCategories),
);
for (const [i, { data }] of records.entries()) {
  const slug = slugs[i];
  const id = data.id.value;
  assert.equal(await cms.a.getRecordIdBySlug(slug, locale), id);
  assert.equal(await cms.a.getSlugByRecordId(id, locale), slug);
  assert.equal(data.GTewd2Q7a.value, true);
  assert.equal(data.vcrs_9kym.value, expectedCategories[id]);
  assert.equal(data.previousItemId?.value, records[i - 1]?.data.id.value);
  assert.equal(data.nextItemId?.value, records[i + 1]?.data.id.value);

  const { html, queries } = await readHandover(`${slug}/index.html`);
  const details = [...queries.values()].filter(([row]) => row?.e9i8qlgFj);
  assert.equal(details.length, 1, slug);
  const [detail] = details[0];
  for (const [key, original] of Object.entries(detail)) {
    let expected = original;
    if (key === "e9i8qlgFj") expected = { ...original, value: original.value.pointer };
    if (key === "eiMuhs8ns" && id === "daeM6NdRh") {
      assert.equal(
        data[key].value.src,
        html.match(/<meta property="og:image" content="([^"]+)"/)?.[1],
      );
      expected = data.Di0jLz3N4;
    }
    assert.deepEqual(data[key], expected, `${slug}: ${key}`);
  }
  assert.equal(data.Lxt9GtUxQ.value.src, data.Di0jLz3N4.value.src);
  for (const key of ["Di0jLz3N4", "Lxt9GtUxQ", "eiMuhs8ns"]) {
    const { src, srcSet } = data[key].value;
    for (const path of [src, ...srcSet.split(",").map((item) => item.trim().split(/\s+/)[0])]) {
      assert.match(path, /^\/mirror-assets\/framerusercontent\.com\/images\/[\w.-]+$/);
      await access(new URL(path.slice(1), root));
    }
  }
}

const { queries } = await readHandover("index.html");
const source = await readFile(
  new URL("JBcGbSkceZd7qqz2HmCpnvjWGKzpVHjpfuZaK3UxznM.CWFy3V2j.mjs", bundles),
  "utf8",
);
assert(
  source.includes("const mirrorBlogLimit={type:`LiteralValue`,value:Number.MAX_SAFE_INTEGER}"),
);
const engine = new QueryEngine();
for (const [key, cached] of queries) {
  const query = JSON.parse(key.replace(/default$/, ""));
  const alias = query.select[0]?.collection;
  if (!alias) continue;
  assert.match(source, new RegExp(`from:\\{alias:\`${alias}\`[^]*?limit:mirrorBlogLimit\\}`));
  const size = query.limit.value;
  assert.equal(size, alias === "DOSNLgnNh" ? 3 : 4);
  const count = {
    ...query,
    select: [],
    limit: { type: "LiteralValue", value: Number.MAX_SAFE_INTEGER },
  };
  assert(!queries.has(`${JSON.stringify(count)}default`));
  const from = { alias, type: "Collection", data: cms.i };
  assert.equal((await engine.query({ ...count, from }, locale)).length, records.length);
  const first = await engine.query({ ...query, from }, locale);
  assert.deepEqual(
    first,
    cached.map((row) =>
      Object.fromEntries(Object.entries(row).map(([field, v]) => [field, v.value])),
    ),
  );
  for (let page = 2; page <= Math.ceil(records.length / size); page++) {
    const limit = { ...query.limit, value: page * size };
    const rows = await engine.query({ ...query, from, limit }, locale);
    assert.deepEqual(
      rows.map((row) => row.vxlTCs4Pt),
      slugs.slice(0, limit.value),
    );
  }
}
const categoryIndex = collection.indexes.find(
  (index) => index.options.fieldNames[0] === "vcrs_9kym",
);
for (const value of new Set(Object.values(expectedCategories))) {
  const rows = await categoryIndex.lookupItems([
    { type: "Equals", value: { type: "enum", value } },
  ]);
  assert.deepEqual(
    new Set(rows.map(({ pointer }) => byPointer.get(pointer).id.value)),
    new Set(Object.keys(expectedCategories).filter((id) => expectedCategories[id] === value)),
  );
}
console.log(
  "Blog CMS: 9 mirror articles, 17 indexes, 153 valid pointers; handover, images, categories, pagination OK.",
);
for (const [path, bytes] of files) {
  console.log(
    `${path.split("/").at(-1)}: ${bytes.length} bytes, SHA-256 ${createHash("sha256").update(bytes).digest("hex")}`,
  );
}
