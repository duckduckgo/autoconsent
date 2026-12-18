import { expect } from '@esm-bundle/chai';
import { normalizeConfig } from '../../lib/utils';

describe('normalizeConfig', () => {
    it('uses the defaults when nothing is provided', () => {
        const config = normalizeConfig({});
        expect(config.detectMultipleCmps).to.equal(false);
        expect(config.heuristicPopupSearchTimeout).to.equal(100);
    });

    it('applies supported remote settings', () => {
        const config = normalizeConfig({
            remoteSettings: { detectMultipleCmps: true, heuristicPopupSearchTimeout: 250 },
        });
        expect(config.detectMultipleCmps).to.equal(true);
        expect(config.heuristicPopupSearchTimeout).to.equal(250);
    });

    it('lets the provided config override remote settings', () => {
        const config = normalizeConfig({
            detectMultipleCmps: false,
            heuristicPopupSearchTimeout: 50,
            remoteSettings: { detectMultipleCmps: true, heuristicPopupSearchTimeout: 250 },
        });
        expect(config.detectMultipleCmps).to.equal(false);
        expect(config.heuristicPopupSearchTimeout).to.equal(50);
    });

    it('ignores invalid values in remote settings', () => {
        for (const heuristicPopupSearchTimeout of [0, -5, 12.5, '250', null]) {
            const config = normalizeConfig({ remoteSettings: { heuristicPopupSearchTimeout, detectMultipleCmps: 'true' } });
            expect(config.heuristicPopupSearchTimeout, String(heuristicPopupSearchTimeout)).to.equal(100);
            expect(config.detectMultipleCmps).to.equal(false);
        }
    });

    it('ignores remote settings that are not supported', () => {
        const config = normalizeConfig({
            remoteSettings: { enabled: false, autoAction: 'optIn', isMainWorld: true, disabledCMPs: ['a'], compactRuleList: {} },
        });
        expect(config.enabled).to.equal(true);
        expect(config.autoAction).to.equal('optOut');
        expect(config.isMainWorld).to.equal(false);
        expect(config.disabledCmps).to.deep.equal([]);
        expect(config).to.not.have.property('remoteSettings');
        expect(config).to.not.have.property('compactRuleList');
    });

    it('ignores remote settings that are not an object', () => {
        for (const remoteSettings of [null, 'detectMultipleCmps', 1]) {
            expect(normalizeConfig({ remoteSettings }).detectMultipleCmps).to.equal(false);
        }
    });
});
