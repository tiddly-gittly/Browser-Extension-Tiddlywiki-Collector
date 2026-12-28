import { createInstance } from 'i18next';
import * as en from './en-UK/translation.json';
import * as zh from './zh-Hans/translation.json';

describe('server errors when loading tags', () => {
  const i18n = createInstance();

  beforeAll(async () => {
    await i18n.init({ resources: { en: { translation: en }, zh: { translation: zh } } });
  });

  test('shows English messages for English users', () => {
    const t = i18n.getFixedT('en');
    expect(t('Error.WebServer403')).toMatch(/403.*server.*external filters/i);
    expect(t('Error.WebServerCORS')).toMatch(/CORS.*browser.*HTTPS/);
    expect(t('Error.WebServerUnknown')).toMatch(/unknown error/i);
  });

  test('shows Chinese messages for Chinese users', () => {
    const t = i18n.getFixedT('zh');
    expect(t('Error.WebServer403')).toMatch(/403.*服务器.*筛选器/);
    expect(t('Error.WebServerCORS')).toMatch(/CORS.*浏览器.*HTTPS/);
    expect(t('Error.WebServerUnknown')).toContain('未知错误');
  });
});
