# GitHub Actions Reusability Demo

A tiny Node.js API with a CI/CD pipeline that uses every way of reusing GitHub Actions code.

| Concept | Where | What it does |
|---|---|---|
| Composite action | `.github/actions/setup-and-test` | Installs Node.js and runs the tests |
| Docker action | `.github/actions/lint-dockerfile` | Runs Hadolint in a container |
| JavaScript action | `.github/actions/image-tag` | Creates the image name and version |
| Reusable workflow | `.github/workflows/reusable-deploy.yml` | Deploys and verifies; called for staging and production |

`.github/workflows/ci-cd.yml` connects them:

```
pull request:  build
push to main:  build -> staging -> production
```

`build` tests, lints, tags and builds the image. On `main` it also pushes the image to GHCR.

## Run it

1. Create an empty GitHub repository and push this folder to its `main` branch.
2. Open the **Actions** tab. No secrets are needed.
3. Optional: in **Settings > Environments > production**, add a required reviewer to get
   an approval gate. Private repositories need a paid plan that includes this feature.

## Which one should I use?

| | Composite | JavaScript | Docker | Reusable workflow |
|---|---|---|---|---|
| Reuses | Steps | Code | Code and its tools | Whole jobs |
| Called from | A step | A step | A step | A job |
| Runner | Any | Any | Linux only | Chooses its own |
| Use it for | Repeated steps | Custom logic | Tools needing a fixed environment | Standard pipelines |

## Before real production use

- Replace the **Deploy** step in `reusable-deploy.yml`. In this demo the container runs on
  the temporary runner and disappears when the job ends.
- Pin third-party actions to a full commit SHA instead of a tag such as `@v7`.
