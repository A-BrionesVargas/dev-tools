import { test } from "node:test";
import assert from "node:assert/strict";
import { JSDOM } from "jsdom";
import { initCategorySearch } from "../src/scripts/categorySearch.ts";

function setup() {
  const dom = new JSDOM(`
    <input data-tool-search><input data-tool-search>
    <section data-tool-category><button data-category-toggle aria-expanded="false" aria-controls="json">JSON <span>2</span></button>
      <ul id="json" hidden><li data-tool-item data-search="json formatter"><span class="sidebar-label">JSON Formatter</span></li><li data-tool-item data-search="json parser"><span class="sidebar-label">JSON Parser</span></li></ul></section>
    <section data-tool-category><button data-category-toggle aria-expanded="false" aria-controls="web">Web <span>1</span></button>
      <ul id="web" hidden><li data-tool-item data-search="url encoder"><span class="sidebar-label">URL Encoder</span></li></ul></section>
    <p data-no-results hidden>No se encontraron herramientas.</p>`);
  const doc = dom.window.document;
  initCategorySearch(doc);
  const inputs = [...doc.querySelectorAll("input")];
  const categories = [...doc.querySelectorAll("section")];
  const buttons = [...doc.querySelectorAll("button")];
  const search = (index, value) => {
    inputs[index].value = value;
    inputs[index].dispatchEvent(new dom.window.Event("input"));
  };
  return { doc, inputs, categories, buttons, search };
}

test("categories start closed and toggle independently", () => {
  const { categories, buttons } = setup();
  assert.ok(
    buttons.every((button) => button.getAttribute("aria-expanded") === "false"),
  );
  assert.ok(
    categories.every((category) => category.querySelector("ul").hidden),
  );
  buttons[0].click();
  assert.equal(buttons[0].getAttribute("aria-expanded"), "true");
  assert.equal(categories[0].querySelector("ul").hidden, false);
  assert.equal(categories[1].querySelector("ul").hidden, true);
  buttons[0].click();
  assert.equal(categories[0].querySelector("ul").hidden, true);
});

test("both searches open matches, update highlights and restore previous expansion", () => {
  const { doc, inputs, categories, buttons, search } = setup();
  buttons[1].click();
  search(0, "formatter");
  assert.equal(inputs[1].value, "formatter");
  assert.equal(buttons[0].getAttribute("aria-expanded"), "true");
  assert.equal(categories[1].hidden, true);
  assert.equal(doc.querySelectorAll(".search-match").length, 1);
  assert.equal(doc.querySelector(".search-match").textContent, "Formatter");
  search(1, "encoder");
  assert.equal(inputs[0].value, "encoder");
  assert.equal(categories[0].hidden, true);
  assert.equal(doc.querySelector(".search-match").textContent, "Encoder");
  search(1, "missing");
  assert.ok(categories.every((category) => category.hidden));
  assert.equal(doc.querySelector("[data-no-results]").hidden, false);
  assert.equal(doc.querySelectorAll(".search-match").length, 0);
  search(0, "");
  assert.ok(categories.every((category) => !category.hidden));
  assert.equal(buttons[0].getAttribute("aria-expanded"), "false");
  assert.equal(buttons[1].getAttribute("aria-expanded"), "true");
  assert.equal(doc.querySelector("[data-no-results]").hidden, true);
  assert.equal(doc.querySelectorAll(".search-match").length, 0);
});

test("underlines only each matching fragment and treats search text literally", () => {
  const { doc, search } = setup();
  search(0, "json");
  assert.deepEqual(
    [...doc.querySelectorAll("mark")].map((mark) => mark.textContent),
    ["JSON", "JSON"],
  );
  assert.equal(
    doc.querySelector(".sidebar-label").textContent,
    "JSON Formatter",
  );
  search(0, "form");
  assert.equal(doc.querySelector("mark").textContent, "Form");
  search(0, ".*");
  assert.equal(doc.querySelectorAll("mark").length, 0);
  search(0, "");
  assert.equal(doc.querySelectorAll("mark").length, 0);
  assert.equal(
    doc.querySelector(".sidebar-label").textContent,
    "JSON Formatter",
  );
});
