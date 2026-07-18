#!/usr/bin/env node
'use strict';

const fs = require('fs');
const os = require('os');
const path = require('path');
const cp = require('child_process');

const PKG = require('../package.json');
const HERE = path.resolve(__dirname, '..');
const home = os.homedir();
const short = (p) => p.replace(home, '~');

function log(m) { console.log(m); }

function parseArgs(argv) {
  const out = { _: [], flags: {} };
  for (let i = 0; i < argv.length; i++) {
    const t = argv[i];
    if (t.startsWith('--')) {
      const key = t.slice(2);
      const next = argv[i + 1];
      if (next !== undefined && !next.startsWith('--')) { out.flags[key] = next; i++; }
      else out.flags[key] = true;
    } else out._.push(t);
  }
  return out;
}

function copyDir(src, dest) {
  fs.mkdirSync(dest, { recursive: true });
  for (const e of fs.readdirSync(src, { withFileTypes: true })) {
    const s = path.join(src, e.name), d = path.join(dest, e.name);
    if (e.isDirectory()) copyDir(s, d);
    else fs.copyFileSync(s, d);
  }
}

function targetBase(flags) {
  return flags.project ? path.join(process.cwd(), '.claude') : path.join(home, '.claude');
}

function installSkills(base) {
  const src = path.join(HERE, 'skills');
  const dest = path.join(base, 'skills');
  copyDir(src, dest);
  log('  ✓ skills → ' + short(dest) + '  (' + fs.readdirSync(src).join(', ') + ')');
}

function installKnowledge(base, flags) {
  const dest = path.join(base, 'knowledge');
  const repo = flags['knowledge-repo'] || process.env.PRK_KNOWLEDGE_REPO;
  const localPath = flags['knowledge-path'];

  if (localPath) {
    copyDir(path.resolve(localPath), dest);
    return log('  ✓ knowledge (local copy) → ' + short(dest));
  }
  if (!repo) {
    log('  … knowledge SKIPPED — private content is not bundled in this public package.');
    log('    Add it with:  --knowledge-repo <git-url>   |   --knowledge-path <dir>   |   env PRK_KNOWLEDGE_REPO');
    return;
  }
  if (fs.existsSync(path.join(dest, '.git'))) {
    cp.execSync('git -C "' + dest + '" pull --ff-only', { stdio: 'inherit' });
    return log('  ✓ knowledge updated (git pull) → ' + short(dest));
  }
  if (fs.existsSync(dest) && fs.readdirSync(dest).length) {
    if (!flags.force) {
      log('  ! knowledge dir exists and is not a git clone: ' + short(dest));
      log('    Re-run with --force to replace it with a clone of ' + repo);
      return;
    }
    fs.rmSync(dest, { recursive: true, force: true });
  }
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  cp.execSync('git clone "' + repo + '" "' + dest + '"', { stdio: 'inherit' });
  log('  ✓ knowledge cloned → ' + short(dest));
}

function cmdSetup(flags) {
  const base = targetBase(flags);
  log(PKG.name + ' v' + PKG.version + ' — setup → ' + short(base) + (flags.project ? '  (project)' : '  (global)'));
  if (!flags['knowledge-only']) installSkills(base);
  if (!flags['skill-only'] && !flags['skills-only']) installKnowledge(base, flags);
  log('Done. In Claude Code, run:  /product-research <your question>');
}

function help() {
  log(PKG.name + ' v' + PKG.version + ' — ' + PKG.description);
  log('');
  log('Usage: product-research-kit <command> [options]   (alias: prkit)');
  log('');
  log('Commands:');
  log('  setup            Install the skill (+ knowledge base, if a repo is configured)');
  log('  update           Re-install the skill and git-pull the knowledge base');
  log('  help             Show this help');
  log('');
  log('Options:');
  log('  --project                Install into ./.claude instead of ~/.claude');
  log('  --knowledge-repo <url>   Git URL of your PRIVATE knowledge repo');
  log('  --knowledge-path <dir>   Install the knowledge base from a local directory');
  log('  --skill-only             Install only the skill (skip knowledge)');
  log('  --knowledge-only         Install only the knowledge base (skip skill)');
  log('  --force                  Replace an existing non-git knowledge dir when cloning');
  log('');
  log('Env:  PRK_KNOWLEDGE_REPO=<git-url>   default knowledge repo used by setup/update');
}

const args = parseArgs(process.argv.slice(2));
const cmd = args._[0] || (args.flags.version ? 'version' : 'help');

switch (cmd) {
  case 'version': log(PKG.version); break;
  case 'setup':
  case 'install': cmdSetup(args.flags); break;
  case 'update': cmdSetup(args.flags); break;
  default: help();
}
