# product-research-kit

One command to install the **`/product-research`** Claude Code skill — and, optionally, a source-linked
knowledge base — into `~/.claude` (or into a single project).

This package is **public and contains only the installer + the skill**. The knowledge base (the handbook
and its cited source snapshots) is **private** and lives in a **separate repo** the CLI pulls with your
own git credentials — so no private IP or copyrighted material is ever published here.

## Install

```bash
npm i -g product-research-kit          # or a scoped name: npm i -g @you/product-research-kit
product-research-kit setup             # installs the skill into ~/.claude/skills
```

Then, in Claude Code:

```
/product-research <your question or product stage>
```

## Add the knowledge base (private repo)

The skill works best with the knowledge base. Point the CLI at your **private** knowledge repo:

```bash
export PRK_KNOWLEDGE_REPO=git@github.com:you/product-research-knowledge.git
product-research-kit setup             # now also clones the KB into ~/.claude/knowledge
```

or per invocation:

```bash
product-research-kit setup --knowledge-repo git@github.com:you/product-research-knowledge.git
# or from a local checkout:
product-research-kit setup --knowledge-path ~/Documents_local/product-research-knowledge
```

`product-research-kit update` re-installs the skill and `git pull`s the knowledge base.

## Per-project install

```bash
product-research-kit setup --project   # installs into ./.claude instead of ~/.claude
```

The skill auto-detects: it reads `.claude/knowledge` if the project has one, otherwise `~/.claude/knowledge`.

## Commands & options

| | |
|---|---|
| `setup` / `install` | Install the skill (+ knowledge if a repo/path is given) |
| `update` | Re-install the skill and `git pull` the knowledge base |
| `--project` | Target `./.claude` instead of `~/.claude` |
| `--knowledge-repo <url>` | Git URL of your private knowledge repo |
| `--knowledge-path <dir>` | Install knowledge from a local directory |
| `--skill-only` / `--knowledge-only` | Install just one part |
| `--force` | Replace an existing non-git knowledge dir when cloning |

## The two-repo model

- **`product-research-kit`** (this repo, **public**): installer + the `product-research` skill.
- **`product-research-knowledge`** (**private**): `INDEX.md` + the handbook + 93 cited source snapshots.

Keeping them split means the useful tool can be shared while your IP and any copyrighted source material
stay private.

## Publish (maintainer)

```bash
npm login
npm publish                 # unscoped, if the name is free
# or, for a scoped name:
npm publish --access public
```

No runtime dependencies; Node ≥ 16.
