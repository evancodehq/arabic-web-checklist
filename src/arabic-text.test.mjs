import assert from "node:assert/strict";
import { test } from "node:test";
import { arabicCount, searchKey, toLatinDigits, yemenMobile } from "./arabic-text.mjs";

test("digits", () => {
  assert.equal(toLatinDigits("٠١٢٣٤٥٦٧٨٩"), "0123456789");
  assert.equal(toLatinDigits("۰۱۲۳۴۵۶۷۸۹"), "0123456789");
  assert.equal(toLatinDigits("السعر ٧٩٠"), "السعر 790");
});

test("search key", () => {
  for (const name of ["أحمد", "احمد", "أَحْمَد", " أحـمد "]) assert.equal(searchKey(name), "احمد");
  assert.equal(searchKey("مكتبة"), searchKey("مكتبه"));
  assert.equal(searchKey("مصطفى"), searchKey("مصطفي"));
});

test("Yemeni mobile numbers", () => {
  for (const n of ["712345678", "0712345678", "+967 712 345 678", "00967712345678", "٧١٢٣٤٥٦٧٨"])
    assert.equal(yemenMobile(n), "+967712345678");
  for (const n of ["", "71234567", "512345678", "+20 100 000 0000"]) assert.equal(yemenMobile(n), null);
});

test("plural forms", () => {
  const forms = { zero: "لا طلبات", one: "طلب واحد", two: "طلبان", few: "{n} طلبات", many: "{n} طلبًا", other: "{n} طلب" };
  assert.deepEqual([0, 1, 2, 3, 11, 100].map((n) => arabicCount(n, forms)),
    ["لا طلبات", "طلب واحد", "طلبان", "3 طلبات", "11 طلبًا", "100 طلب"]);
});

test("the Intl results quoted in the README", () => {
  const day = new Date(Date.UTC(2026, 11, 17));
  const f = (l) => new Intl.DateTimeFormat(l, { dateStyle: "long", timeZone: "UTC" }).format(day);
  assert.match(f("ar-YE-u-ca-gregory-nu-latn"), /17.*2026/);
  assert.equal(new Intl.NumberFormat("ar-YE-u-nu-latn").format(12500), "12,500");
  assert.match(new Intl.NumberFormat("ar-YE").format(12500), /[٠-٩]/);
});
