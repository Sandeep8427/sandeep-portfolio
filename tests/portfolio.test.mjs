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

test("homepage renders the Shopify developer-console structure", async () => {
  const html = await load();

  for (const id of ["about", "skills", "projects", "experience", "education", "faq", "contact"]) {
    assert.match(html, new RegExp(`id="${id}"`));
  }

  assert.match(html, /Sandeep Singh/);
  assert.match(html, /shopify-dev\.sh/i);
  assert.match(html, /Tools of the Shopify Trade/i);
  assert.match(html, /Selected Shopify Work/i);
  assert.match(html, /Professional Journey/i);
  assert.match(html, /Quick Answers/i);
  assert.match(html, /Hire Me/i);
  assert.match(html, /Bachelor of Computer Applications/);
  assert.doesNotMatch(
    html,
    /fixed inset-0 z-50 flex items-center justify-center bg-background/,
    "the initial HTML must not contain a blocking page-loader overlay"
  );
  assert.doesNotMatch(html, /style="opacity:0[^\"]*"/, "core content must be visible before client animation starts");
  assert.doesNotMatch(html, /Building production Shopify experiences that scale/i);
  assert.doesNotMatch(html, /Rahul Dhiman|Ask Nova|GPT-4\/AI/i);
  const skillsMarkup = html.match(/<section id="skills"[\s\S]*?<section id="projects"/)?.[0] ?? "";
  assert.doesNotMatch(skillsMarkup, />\s*(?:95|90|88|85|82|80|78)%\s*</i);
});

test("a selected case study remains reachable without sole-ownership claims", async () => {
  const html = await load("/case-studies/heyshape");

  assert.match(html, /HEYSHAPE/);
  assert.match(html, /selected storefront work/i);
  assert.doesNotMatch(html, /I built/i);
});
