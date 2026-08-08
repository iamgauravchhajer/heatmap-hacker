const { execSync } = require("child_process");
const fs = require("fs");
const path = require("path");

const c = {
    reset: "\x1b[0m", bold: "\x1b[1m", dim: "\x1b[2m",
    cyan: "\x1b[36m", green: "\x1b[32m", yellow: "\x1b[33m", red: "\x1b[31m"
};

const banner = `
${c.green}${c.bold}╔═════════════════════════════════════════════════════════════════════╗
║               🟩 HEATMAP HACKER - MAKE YOUR GITHUB GREEN            ║
╚═════════════════════════════════════════════════════════════════════╝${c.reset}`;

function step(n, title) {
    console.log(`\n${c.yellow}${c.bold}─── [ STEP ${n}: ${title} ] ─────────────────────────────────────────${c.reset}\n`);
}

function progress(curr, total) {
    const pct = Math.round((curr / total) * 100);
    const filled = Math.round((30 * curr) / total);
    const bar = "█".repeat(filled) + "░".repeat(30 - filled);
    process.stdout.write(`\r${c.cyan}[${bar}]${c.reset} ${c.bold}${pct.toString().padStart(3)}%${c.reset} (${curr}/${total})`);
    if (curr === total) process.stdout.write("\n");
}

function run(cmd, inherit = false) {
    for (let attempts = 0; attempts < 5; attempts++) {
        try {
            return execSync(cmd, { encoding: "utf8", stdio: inherit ? "inherit" : ["pipe", "pipe", "ignore"] });
        } catch (err) {
            if (attempts === 4) throw err;
            execSync("sleep 0.1");
        }
    }
}

const ROOT = __dirname;
const CONFIG_FILE = path.join(ROOT, "commit.json");

let config = { totalCommits: 2000, projectDays: 365, remoteUrl: "", commitNo: 0 };
if (fs.existsSync(CONFIG_FILE)) {
    try { Object.assign(config, JSON.parse(fs.readFileSync(CONFIG_FILE, "utf8"))); } catch {}
}

const TOTAL = Number(config.totalCommits) || 2000;
const DAYS = Number(config.projectDays) || 365;
const REMOTE = (config.remoteUrl || "").trim();
const START_NO = Number(config.commitNo) || 0;
const pad = (n) => String(n).padStart(2, "0");

console.log(banner);
console.log(`${c.cyan}⚙️  Config Loaded:${c.reset}`);
console.log(`   • ${c.bold}Start Commit #:${c.reset} ${START_NO + 1}`);
console.log(`   • ${c.bold}Total Commits :${c.reset} ${TOTAL}`);
console.log(`   • ${c.bold}Project Days  :${c.reset} ${DAYS}`);
console.log(`   • ${c.bold}Remote URL    :${c.reset} ${REMOTE || c.dim + "(None specified)" + c.reset}`);

step(1, "GENERATING COMMITS & UPDATING COMMIT.JSON");

const gitDir = path.join(ROOT, ".git");
if (fs.existsSync(gitDir)) {
    console.log(`${c.yellow}🧹 Removing existing .git directory...${c.reset}`);
    try {
        fs.rmSync(gitDir, { recursive: true, force: true });
    } catch {
        try { execSync(`chmod -R +w "${gitDir}" 2>/dev/null; rm -rf "${gitDir}"`); } catch {}
    }
}

console.log(`${c.yellow}📦 Initializing fresh Git repository...${c.reset}`);
run("git init");

let currNo = START_NO + 1;
const createdDates = [];
const weekdayW = [0.2, 1.0, 1.1, 1.05, 1.0, 0.75, 0.25];
const dayWeights = [];
for (let d = 0; d < DAYS; d++) {
    const date = new Date();
    date.setDate(date.getDate() - (DAYS - 1 - d));
    dayWeights.push({ date, w: weekdayW[date.getDay()] * (0.3 + Math.random() * 1.4) });
}

const totalW = dayWeights.reduce((s, x) => s + x.w, 0);
const buckets = dayWeights.map(x => ({ date: x.date, count: 0, targetW: x.w / totalW }));

for (let i = 0; i < TOTAL; i++) {
    let r = Math.random(), cum = 0;
    for (const b of buckets) {
        cum += b.targetW;
        if (r <= cum) { b.count++; break; }
    }
}

for (const bucket of buckets) {
    for (let k = 0; k < bucket.count; k++) {
        const d = bucket.date;
        createdDates.push(`${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`);
    }
}

for (let i = 0; i < TOTAL; i++) {
    config.commitNo = currNo;
    fs.writeFileSync(CONFIG_FILE, JSON.stringify(config, null, 4) + "\n");
    run("git -c gc.auto=0 add commit.json");
    run(`git -c gc.auto=0 commit -m "commit ${currNo}"`);
    progress(i + 1, TOTAL);
    currNo++;
}

console.log(`\n${c.green}✅ ${TOTAL} commits generated successfully!${c.reset}`);

step(2, "REWRITING COMMIT TIMESTAMPS ACROSS " + DAYS + " DAYS");

const commits = run("git rev-list --reverse HEAD").split("\n").filter(Boolean);
console.log(`🔍 Processing ${c.bold}${commits.length}${c.reset} commits in repository.`);

const backupBranch = `backup-${Date.now()}`;
run(`git branch "${backupBranch}"`);
console.log(`🛡️  Created backup branch: ${c.dim}${backupBranch}${c.reset}`);

const mapping = {};
const startIdx = commits.length - TOTAL;
for (let i = 0; i < commits.length; i++) {
    let dateStr;
    if (i >= startIdx && (i - startIdx) < createdDates.length) {
        dateStr = createdDates[i - startIdx];
    } else {
        const d = new Date();
        d.setDate(d.getDate() - Math.floor(Math.random() * DAYS));
        dateStr = `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
    }
    const hour = pad(Math.floor(Math.random() * 14) + 9);
    const min = pad(Math.floor(Math.random() * 60));
    const sec = pad(Math.floor(Math.random() * 60));
    mapping[commits[i]] = `${dateStr} ${hour}:${min}:${sec} +0530`;
}

const mapFile = path.resolve(".commit-date-map");
const filterScriptFile = path.resolve(".git-date-filter.sh");

fs.writeFileSync(mapFile, Object.entries(mapping).map(([k, v]) => `${k}|${v}`).join("\n"));
fs.writeFileSync(filterScriptFile, `
while IFS='|' read -r COMMIT NEW_DATE; do
    if [ "$GIT_COMMIT" = "$COMMIT" ]; then
        export GIT_AUTHOR_DATE="$NEW_DATE"
        export GIT_COMMITTER_DATE="$NEW_DATE"
        break
    fi
done < "${mapFile}"
`);

console.log(`${c.yellow}⏳ Rewriting commit dates...${c.reset}`);
try {
    run(`git filter-branch --force --env-filter 'source "${filterScriptFile}"' -- HEAD`, true);
} catch {
    console.error(`\n${c.red}❌ Date rewrite failed. Backup: ${backupBranch}${c.reset}`);
    process.exit(1);
} finally {
    try { fs.unlinkSync(mapFile); } catch {}
    try { fs.unlinkSync(filterScriptFile); } catch {}
}

console.log(`\n${c.green}✅ Timestamps rewritten!${c.reset}`);

if (REMOTE) {
    step(3, "CONFIGURING REMOTE & PUSHING TO MAIN");
    console.log(`🌐 Remote URL: ${c.cyan}${REMOTE}${c.reset}`);

    try { run("git remote remove origin"); } catch {}
    console.log(`🔗 Adding remote origin...`);
    run(`git remote add origin "${REMOTE}"`);

    console.log(`🔀 Setting branch to main...`);
    run("git branch -M main");

    console.log(`🚀 Pushing to origin main...`);
    try {
        run("git push -u origin main --force", true);
        console.log(`\n${c.green}${c.bold}🎉 SUCCESS: Pushed commits to ${REMOTE} (main)!${c.reset}`);
    } catch (err) {
        console.error(`\n${c.red}❌ Failed to push: ${err.message}${c.reset}`);
    }
} else {
    console.log(`\n${c.dim}💡 Tip: Add "remoteUrl" in commit.json to push to remote automatically.${c.reset}`);
}

console.log(`
${c.green}${c.bold}╔═════════════════════════════════════════════════════════════════════╗
║                      ✨ ALL OPERATIONS COMPLETE ✨                  ║
╠═════════════════════════════════════════════════════════════════════╣
║  Range Generated        : commit ${(START_NO + 1).toString().padEnd(6)} to commit ${(currNo - 1).toString().padEnd(10)}║
║  Total Repository Commits: ${commits.length.toString().padEnd(41)}║
║  Period                 : ${DAYS.toString().padEnd(41)}║
║  Config File            : commit.json                               ║
║  Backup Branch          : ${backupBranch.padEnd(41)}║
╚═════════════════════════════════════════════════════════════════════╝${c.reset}
`);