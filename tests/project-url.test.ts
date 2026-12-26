import assert from "node:assert/strict";
import test from "node:test";
import { normalizeProjectUrl, projectUrlForSave } from "../shared/project-url";

test("normalizes a complete bare hostname while retaining path, query, and hash", () => {
  assert.equal(
    normalizeProjectUrl("example.com/projects/demo?view=full#readme"),
    "https://example.com/projects/demo?view=full#readme",
  );
});

test("preserves explicit HTTP and HTTPS URLs exactly", () => {
  assert.equal(
    normalizeProjectUrl("HTTP://Example.COM:8080/project/?q=one#two"),
    "HTTP://Example.COM:8080/project/?q=one#two",
  );
  assert.equal(
    normalizeProjectUrl("https://example.com/project?x=1#h"),
    "https://example.com/project?x=1#h",
  );
});

test("turns a complete protocol-relative URL into HTTPS", () => {
  assert.equal(
    normalizeProjectUrl("//example.com/path?x=1#h"),
    "https://example.com/path?x=1#h",
  );
});

test("accepts ports, IDN hostnames, and localhost", () => {
  assert.equal(normalizeProjectUrl("example.com:8443/app"), "https://example.com:8443/app");
  assert.equal(normalizeProjectUrl("https://例え.テスト/ページ?q=1#節"), "https://例え.テスト/ページ?q=1#節");
  assert.equal(normalizeProjectUrl("http://localhost:3000/project"), "http://localhost:3000/project");
});

test("rejects incomplete stored BMO values and dangerous or path-only inputs", () => {
  for (const value of ["bmo", "/bmo", "javascript:alert(1)", "data:text/html,hi", "ftp://example.com/file", "mailto:test@example.com"]) {
    assert.equal(normalizeProjectUrl(value), null, value);
  }
});

test("rejects invalid ports and malformed hosts", () => {
  for (const value of [
    "https://example.com:99999/path",
    "https://example.com:abc/path",
    "https://example..com/path",
    "https://-example.com/path",
    "https://example-.com/path",
    "https://exa_mple.com/path",
    "https://user:pass@example.com/path",
  ]) {
    assert.equal(normalizeProjectUrl(value), null, value);
  }
});

test("returns null for empty and clear values", () => {
  assert.equal(normalizeProjectUrl(undefined), null);
  assert.equal(normalizeProjectUrl(null), null);
  assert.equal(normalizeProjectUrl(""), null);
  assert.equal(normalizeProjectUrl("   "), null);
  assert.equal(projectUrlForSave(undefined), null);
  assert.equal(projectUrlForSave(null), null);
  assert.equal(projectUrlForSave("  "), null);
});

test("projectUrlForSave returns normalized URLs and throws for non-empty invalid values", () => {
  assert.equal(projectUrlForSave("example.com/path?x=1#h"), "https://example.com/path?x=1#h");
  assert.throws(
    () => projectUrlForSave("bmo"),
    /Project URL: enter a complete domain or an HTTP\(S\) URL/,
  );
  assert.throws(
    () => projectUrlForSave("/bmo", "Live URL"),
    /Live URL: enter a complete domain or an HTTP\(S\) URL/,
  );
});
