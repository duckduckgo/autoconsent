// Takes one site out of some regions, or out of a rule test file in tests/sites.
// Usage: node scripts/skip-site.js <tests/sites/file.json> <site URL> <REGION[,REGION...]|DROP> "<why>"
//
// The site moves into a group of its own, which keeps its old group's options and note, so the other sites in that
// group still run where they did. The regions then go into `skipRegions`, or come out of `onlyRegions` when the group
// has one. DROP removes the site from the file instead. `why` is appended to the group's note.
const fs = require('fs');
const path = require('path');
const prettier = require('prettier');
const ciRegions = require('../playwright/ci-regions.json');

const sameSite = (a, b) => a.replace(/\/$/, '') === b.replace(/\/$/, '');

/**
 * @param {import('../playwright/spec-types').RuleSiteSpec} spec
 * @param {string} site
 * @param {string[] | null} regions regions to skip, or null to drop the site
 * @param {string} why
 * @returns {import('../playwright/spec-types').RuleSiteSpec}
 */
function skipSite(spec, site, regions, why) {
    let found = false;
    const tests = [];
    for (const group of spec.tests) {
        const match = group.sites.filter((s) => sameSite(s, site));
        const rest = group.sites.filter((s) => !sameSite(s, site));
        if (match.length === 0) {
            tests.push(group);
            continue;
        }
        found = true;
        if (rest.length > 0) {
            tests.push({ ...group, sites: rest });
        }
        if (!regions) {
            continue;
        }
        const options = { ...group.options };
        if (options.onlyRegions && options.onlyRegions.length > 0) {
            options.onlyRegions = options.onlyRegions.filter((r) => !regions.includes(r));
            if (options.onlyRegions.length === 0) {
                // an empty onlyRegions means every region
                throw new Error(`skipping ${regions.join(',')} leaves ${site} no region in onlyRegions; use DROP`);
            }
        } else {
            options.skipRegions = [...new Set([...(options.skipRegions || []), ...regions])].sort();
            if (ciRegions.every((r) => options.skipRegions.includes(r))) {
                throw new Error(`skipping ${regions.join(',')} leaves ${site} no CI region; use DROP`);
            }
        }
        const note = group.note && group.note.includes(why) ? group.note : [group.note, why].filter(Boolean).join('; ');
        tests.push({ note, sites: match, options });
    }
    if (!found) {
        throw new Error(`${site} is not in the file`);
    }
    if (tests.length === 0) {
        throw new Error(`dropping ${site} would leave the file with no sites`);
    }
    return { ...spec, tests };
}

// Options stay on one line, so prettier keeps them collapsed where they fit (as in convert-spec-to-json.js).
function stringify(data) {
    const groups = data.tests.map((g) => {
        const fields = Object.entries(g).map(([k, v]) => `${JSON.stringify(k)}: ${JSON.stringify(v)}`);
        return `{\n${fields.join(',\n')}\n}`;
    });
    const head = Object.entries(data)
        .filter(([k]) => k !== 'tests')
        .map(([k, v]) => `${JSON.stringify(k)}: ${JSON.stringify(v)},\n`)
        .join('');
    return `{\n${head}"tests": [\n${groups.join(',\n')}\n]\n}\n`;
}

async function main() {
    const args = process.argv.slice(2);
    if (args.length !== 4) {
        console.error('Usage: node scripts/skip-site.js <tests/sites/file.json> <site URL> <REGION[,REGION...]|DROP> "<why>"');
        process.exit(2);
    }
    const [file, site, regionArg, why] = args;
    const regions =
        regionArg === 'DROP'
            ? null
            : regionArg
                  .split(',')
                  .map((r) => r.trim().toUpperCase())
                  .filter(Boolean);
    const spec = JSON.parse(fs.readFileSync(file, 'utf8'));
    const updated = skipSite(spec, site, regions, why);
    const prettierConfig = await prettier.resolveConfig(path.resolve(file));
    fs.writeFileSync(file, await prettier.format(stringify(updated), { ...prettierConfig, filepath: path.resolve(file) }));
    const left = updated.tests.reduce((n, g) => n + g.sites.length, 0);
    console.log(`${file}: ${regions ? `skipped ${regions.join(',')} for` : 'dropped'} ${site}; ${left} site(s) left`);
}

if (require.main === module) {
    main().catch((e) => {
        console.error(e.message);
        process.exit(1);
    });
}

module.exports = { skipSite };
