const chunk = (items, size) =>
  Array.from({ length: Math.ceil(items.length / size) }, (_, index) =>
    items.slice(index * size, index * size + size),
  );

const ignoredRoots = ["content/mirror-pages/", "public/mirror-assets/", "docs/"];

const lintStagedConfig = {
  "*.{ts,tsx,js,mjs,json,md}": (files) =>
    chunk(
      files.filter((file) => !ignoredRoots.some((root) => file.includes(root))),
      20,
    ).map((files) => `prettier --write ${files.map((file) => `"${file}"`).join(" ")}`),
};

export default lintStagedConfig;
