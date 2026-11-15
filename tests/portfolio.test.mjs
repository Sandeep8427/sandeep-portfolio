import assert from "node:assert/strict";
import test from "node:test";

const baseUrl = process.env.PORTFOLIO_URL ?? "http://127.0.0.1:3000";

async function load(path = "/") {
  const response = await fetch(`${baseUrl}${path}`);
  assert.equal(response.status, 200, `${path} should return HTTP 200`);
  return response.text();
}

test("homepage presents resume-backed recruiter evidence", async () => {
  const html = await load();

  assert.match(html, /4 years/i);
  assert.match(html, /60\+/);
  assert.match(html, /Softweaver Technologies/);
  assert.match(html, /Shopify Developer/);
  assert.doesNotMatch(html, /3\+ years/i);
  assert.doesNotMatch(html, /Till Now Softweveer/i);
});

test("homepage exposes accurate job-contact destinations", async () => {
  const html = await load();

  assert.match(html, /mailto:sdeep71382@gmail\.com/);
  assert.match(html, /https:\/\/github\.com\/Sandeep8427/);
  assert.match(html, /https:\/\/www\.linkedin\.com\/in\/sandeep-singh-134b7a36b/);
  assert.match(html, /href="\/resume\.pdf"/);
  assert.doesNotMatch(html, /hello@sandeepsingh\.dev/);
});

test("homepage includes the recruiter-first section structure", async () => {
  const html = await load();

  for (const id of ["about", "experience", "projects", "skills", "education", "contact"]) {
    assert.match(html, new RegExp(`id="${id}"`));
  }

  assert.match(html, /Bachelor of Computer Applications/);
  assert.match(html, /Selected Shopify storefront work/i);
  assert.doesNotMatch(
    html,
    /fixed inset-0 z-50 flex items-center justify-center bg-background/,
    "the initial HTML must not contain a blocking page-loader overlay"
  );
});

test("a selected case study remains reachable without sole-ownership claims", async () => {
  const html = await load("/case-studies/heyshape");

  assert.match(html, /HEYSHAPE/);
  assert.match(html, /selected storefront work/i);
  assert.doesNotMatch(html, /I built/i);
});
