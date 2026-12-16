// Checks for src/data/redirects.json. Plain JS so the stub generator
// (scripts/generate-redirect-stubs.mjs) and node:test can import it.

/**
 * @typedef {{ source: string, destination: string }} RedirectRule
 */

/**
 * Problems that need no build: duplicates, loops and chains. A chain
 * (A -> B where B is itself a source) costs crawlers an extra hop, so every
 * rule must point straight at the final page.
 *
 * @param {RedirectRule[]} rules
 * @returns {string[]} human-readable problems, empty when the rules are clean
 */
export function findRuleProblems(rules) {
  const problems = [];
  const sources = new Set();
  for (const { source, destination } of rules) {
    if (sources.has(source)) problems.push(`duplicate source ${source}`);
    sources.add(source);
    if (source === destination) problems.push(`self-redirect ${source}`);
  }
  for (const { source, destination } of rules) {
    if (sources.has(destination)) {
      problems.push(`chain ${source} -> ${destination} (itself redirected)`);
    }
  }
  return problems;
}

/**
 * Problems that need the built site: a target that is not a real page, and a
 * source that is a real page (the stub would be skipped and the rule is dead).
 *
 * @param {RedirectRule[]} rules
 * @param {(path: string) => boolean} isBuiltPage true for a page in out/
 * @returns {string[]}
 */
export function findBuildProblems(rules, isBuiltPage) {
  const problems = [];
  for (const { source, destination } of rules) {
    if (!destination.startsWith('http') && !isBuiltPage(destination)) {
      problems.push(`dead target ${source} -> ${destination}`);
    }
    if (isBuiltPage(source)) {
      problems.push(`source is a real page ${source}`);
    }
  }
  return problems;
}
