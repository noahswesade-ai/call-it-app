import { de } from '../de';
import { en } from '../en';
import { es } from '../es';
import { fr } from '../fr';

const vars = (s: string) => (s.match(/\{\w+\}/g) ?? []).sort().join(',');

describe('translations', () => {
  for (const [lang, dict] of Object.entries({ es, de, fr })) {
    it(`${lang} has every key with the same {placeholders} as English`, () => {
      expect(Object.keys(dict).sort()).toEqual(Object.keys(en).sort());
      for (const key of Object.keys(en) as (keyof typeof en)[]) {
        expect(`${key}: ${vars(dict[key])}`).toBe(`${key}: ${vars(en[key])}`);
        expect(dict[key].trim().length).toBeGreaterThan(0);
      }
    });
  }
});
