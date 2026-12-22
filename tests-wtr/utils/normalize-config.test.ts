import { expect } from '@esm-bundle/chai';
import { normalizeConfig } from '../../lib/utils';

describe('normalizeConfig', () => {
    it('uses the built-in defaults when nothing is provided', () => {
        const config = normalizeConfig({});
        expect(config.detectMultipleCmps).to.equal(true);
        expect(config.heuristicPopupSearchTimeout).to.equal(100);
        expect(config.enableHeuristicDetection).to.equal(true);
    });

    it('applies remote defaults to any config key', () => {
        const config = normalizeConfig({
            remoteDefaults: { detectMultipleCmps: false, heuristicPopupSearchTimeout: 250, detectRetries: 5, disabledCmps: ['a'] },
        });
        expect(config.detectMultipleCmps).to.equal(false);
        expect(config.heuristicPopupSearchTimeout).to.equal(250);
        expect(config.detectRetries).to.equal(5);
        expect(config.disabledCmps).to.deep.equal(['a']);
        expect(config.enablePrehide).to.equal(true);
    });

    it('lets the provided config override remote defaults', () => {
        const config = normalizeConfig({
            enabled: true,
            autoAction: null, // apps send null to stop a reload loop
            detectMultipleCmps: false,
            isMainWorld: false,
            remoteDefaults: { enabled: false, autoAction: 'optOut', detectMultipleCmps: true, isMainWorld: true },
        });
        expect(config.enabled).to.equal(true);
        expect(config.autoAction).to.equal(null);
        expect(config.detectMultipleCmps).to.equal(false);
        expect(config.isMainWorld).to.equal(false);
    });

    it('uses the remote default when the provided value is undefined', () => {
        const config = normalizeConfig({ detectMultipleCmps: undefined, remoteDefaults: { detectMultipleCmps: false } });
        expect(config.detectMultipleCmps).to.equal(false);
    });

    it('ignores remote defaults of a wrong type and keeps the others', () => {
        const config = normalizeConfig({
            remoteDefaults: {
                heuristicPopupSearchTimeout: '250',
                detectMultipleCmps: 'false',
                disabledCmps: { a: 1 },
                logs: null,
                detectRetries: 5,
            },
        });
        expect(config.heuristicPopupSearchTimeout).to.equal(100);
        expect(config.detectMultipleCmps).to.equal(true);
        expect(config.disabledCmps).to.deep.equal([]);
        expect(config.logs.errors).to.equal(true);
        expect(config.detectRetries).to.equal(5);
    });

    it('drops keys that are not in the config', () => {
        const config = normalizeConfig({ remoteDefaults: { filterlistExceptions: [], disabledCMPs: ['a'], compactRuleList: {} } });
        expect(config).to.not.have.any.keys('remoteDefaults', 'filterlistExceptions', 'disabledCMPs', 'compactRuleList');
        expect(config.disabledCmps).to.deep.equal([]);
    });

    it('ignores remote defaults that are not an object', () => {
        for (const remoteDefaults of [null, 'detectMultipleCmps', 1]) {
            expect(normalizeConfig({ remoteDefaults }).detectMultipleCmps).to.equal(true);
        }
    });
});
