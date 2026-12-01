import { describe, expect, it } from 'vitest';
import { buildVoltaLkpdHtml, VOLTA_LKPD_PAIRS } from './voltaLkpd.ts';

describe('Virtual volta-cell worksheet', () => {
  it('covers every unique pair from the eight available volta electrodes', () => {
    expect(VOLTA_LKPD_PAIRS).toHaveLength(28);
    expect(new Set(VOLTA_LKPD_PAIRS.map(({ anode, cathode }) => `${anode.id}-${cathode.id}`)).size).toBe(28);
    expect(new Set(VOLTA_LKPD_PAIRS.flatMap(({ anode, cathode }) => [anode.symbol, cathode.symbol]))).toEqual(
      new Set(['Mg', 'Zn', 'Fe', 'Ni', 'Sn', 'Pb', 'Cu', 'Ag'])
    );
    expect(VOLTA_LKPD_PAIRS.find(({ anode, cathode }) => anode.symbol === 'Mg' && cathode.symbol === 'Zn')?.eCell).toBe(1.61);
  });

  it('includes the Zn-Cu key, identical-metal control, and discussion prompts', () => {
    const html = buildVoltaLkpdHtml();

    expect(html).toContain('Zn(s) | ZnSO₄ || CuSO₄ | Cu(s)');
    expect(html).toContain('Zn(s) | ZnSO₄ || ZnSO₄ | Zn(s)');
    expect(html).toContain('0,00 V');
    expect(html).toContain('Panduan guru');
    expect(html).toContain('jembatan garam');
    expect(html).toContain('AgNO₃');
  });
});
