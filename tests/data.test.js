import test from "node:test";
import assert from "node:assert/strict";
import { brands } from "../data/brands.js";

test("les marques possèdent un identifiant unique", () => {
  const ids = brands.map((brand) => brand.id);
  assert.ok(ids.length > 0);
  assert.equal(new Set(ids).size, ids.length);
});

test("les champs de chaque marque sont renseignés", () => {
  for (const brand of brands) {
    assert.ok(Number.isInteger(brand.id) && brand.id > 0);
    for (const key of ["name", "website", "country", "category"]) {
      assert.equal(typeof brand[key], "string", key);
      assert.ok(brand[key].trim().length > 0, key);
    }
    assert.match(brand.website, /^https?:\/\//);
  }
});
