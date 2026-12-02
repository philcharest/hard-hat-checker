import { readFile } from "node:fs/promises";
import { test } from "node:test";
import assert from "node:assert/strict";

const guide = JSON.parse(await readFile(new URL("../data/guide.json", import.meta.url), "utf8"));
const products = JSON.parse(await readFile(new URL("../data/products.json", import.meta.url), "utf8"));

test("guide has unique categories with complete English and French content", () => {
  assert.equal(guide.country.id, "ca");
  assert.deepEqual(guide.organizations.map((item) => item.id), ["general", "ccq"]);
  const ids = new Set();
  for (const item of guide.equipment) {
    assert.ok(item.id && !ids.has(item.id));
    ids.add(item.id);
    for (const locale of ["en", "fr"]) {
      for (const field of ["category", "title", "description", "check"]) {
        assert.ok(item[locale][field], `${item.id} ${locale}.${field}`);
      }
    }
  }
  assert.equal(ids.size, 5);
  for (const source of guide.sources) {
    assert.equal(new URL(source.url).protocol, "https:");
  }
});

test("product configuration contains valid trade groupings and unique ASINs for known categories", () => {
  assert.equal(products.marketplace, "www.amazon.ca");
  const categories = new Set(guide.equipment.map((item) => item.id));
  const tradeIds = new Set();
  for (const trade of products.trades) {
    assert.ok(trade.id && !tradeIds.has(trade.id));
    tradeIds.add(trade.id);
    assert.ok(trade.en && trade.fr);
    for (const [category, asins] of Object.entries(trade.categories)) {
      assert.ok(categories.has(category), `Unknown category: ${category}`);
      assert.ok(Array.isArray(asins));
      assert.equal(new Set(asins).size, asins.length);
      for (const asin of asins) assert.match(asin, /^[A-Z0-9]{10}$/);
    }
  }
  assert.deepEqual([...tradeIds], ["electrician", "plumber"]);
});
