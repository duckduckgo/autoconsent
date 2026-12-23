import fs from 'fs';
import path from 'path';
import { applyEdits, modify, parse } from 'jsonc-parser';
import { encodeRules, type EncodeOptions } from '../lib/encoding';

if (process.argv.length !== 3) {
    console.log('Usage: npm run bundle-config-rules path/to/privacy-configuration');
    process.exit(0);
}

const privacyConfigPath = process.argv[2];

const configFile = path.join(privacyConfigPath, 'features', 'autoconsent.jsonc');

// we need to re-generate compact rules based on the existing config, to minimize the diff
const autoconsentRules = JSON.parse(fs.readFileSync(path.join(__dirname, '../rules/rules.json'), 'utf-8')).autoconsent;
// Self-tests are only run by our own test harness, so the config does not ship them.
const encodeOptions: EncodeOptions = { selfTests: false };

// privacy-configuration source files may contain comments (JSONC). Parse
// leniently and apply a targeted edit so comments and formatting survive.
const text = fs.readFileSync(configFile, 'utf-8');
const config = parse(text);
console.log(`Existing compact rule list: ${config.settings.compactRuleList.s.slice(0, 10)}`);
const newCompactRuleList = encodeRules(autoconsentRules, config.settings.compactRuleList, encodeOptions);
const edits = modify(text, ['settings', 'compactRuleList'], newCompactRuleList, {
    formattingOptions: { tabSize: 4, insertSpaces: true },
});
fs.writeFileSync(configFile, applyEdits(text, edits));
