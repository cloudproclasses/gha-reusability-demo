const fs = require('node:fs');

try {
  // Input "registry" arrives as the environment variable INPUT_REGISTRY
  const registry = process.env.INPUT_REGISTRY;
  const { GITHUB_REPOSITORY, GITHUB_SHA, GITHUB_OUTPUT, GITHUB_STEP_SUMMARY } = process.env;

  // Image names must be lowercase, but GitHub repo names may not be
  const version = `sha-${GITHUB_SHA.slice(0, 7)}`;
  const image = `${registry}/${GITHUB_REPOSITORY.toLowerCase()}:${version}`;

  fs.appendFileSync(GITHUB_OUTPUT, `image=${image}\nversion=${version}\n`);
  fs.appendFileSync(GITHUB_STEP_SUMMARY, `### Image\n\`${image}\`\n`);
  console.log(`Image: ${image}`);
} catch (error) {
  console.log(`::error::${error.message}`);
  process.exitCode = 1; // a non-zero exit code fails the step
}
