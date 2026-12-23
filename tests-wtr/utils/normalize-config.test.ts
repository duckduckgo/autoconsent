import { expect } from '@esm-bundle/chai';
import { normalizeConfig } from '../../lib/utils';

describe('normalizeConfig', () => {
    it('uses the built-in defaults when nothing is provided', () => {
        for (const defaults of [undefined, null, {}]) {
            const config = normalizeConfig({}, defaults);
            expect(config.detectMultipleCmps).to.equal(true);
            expect(config.heuristicPopupSearchTimeout).to.equal(100);
            expect(config.enableHeuristicDetection).to.equal(true);
        }
    });

    it('applies the passed defaults to any config key', () => {
        const config = normalizeConfig(
            {},
            { detectMultipleCmps: false, heuristicPopupSearchTimeout: 250, detectRetries: 5, disabledCmps: ['a'], autoAction: null },
        );
        expect(config.detectMultipleCmps).to.equal(false);
        expect(config.heuristicPopupSearchTimeout).to.equal(250);
        expect(config.detectRetries).to.equal(5);
        expect(config.disabledCmps).to.deep.equal(['a']);
        expect(config.autoAction).to.equal(null);
        expect(config.enablePrehide).to.equal(true);
    });

    it('lets the provided config override the passed defaults', () => {
        const config = normalizeConfig(
            {
                enabled: true,
                autoAction: null, // apps send null to stop a reload loop
                detectMultipleCmps: false,
                isMainWorld: false,
            },
            { enabled: false, autoAction: 'optOut', detectMultipleCmps: true, isMainWorld: true },
        );
        expect(config.enabled).to.equal(true);
        expect(config.autoAction).to.equal(null);
        expect(config.detectMultipleCmps).to.equal(false);
        expect(config.isMainWorld).to.equal(false);
    });

    it('uses the passed default when the provided value is undefined', () => {
        const config = normalizeConfig({ detectMultipleCmps: undefined }, { detectMultipleCmps: false });
        expect(config.detectMultipleCmps).to.equal(false);
    });

    it('drops keys that are not in the config', () => {
        const config = normalizeConfig({}, { filterlistExceptions: [], disabledCMPs: ['a'], compactRuleList: {} });
        expect(config).to.not.have.any.keys('filterlistExceptions', 'disabledCMPs', 'compactRuleList');
        expect(config.disabledCmps).to.deep.equal([]);
    });
});
