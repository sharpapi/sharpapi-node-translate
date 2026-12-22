const { SharpApiTranslateService } = require('../src');
const { version } = require('../package.json');

const statusUrl = 'https://sharpapi.com/api/v1/content/translate/job/status/abc';

describe('SharpApiTranslateService', () => {
  let service;
  let makeRequest;

  beforeEach(() => {
    service = new SharpApiTranslateService('test-api-key');
    makeRequest = jest.spyOn(service, 'makeRequest').mockResolvedValue({ data: { status_url: statusUrl } });
  });

  test('posts the content and language to /content/translate and returns the status URL', async () => {
    const result = await service.translate('Hello, world!', 'Spanish');

    expect(makeRequest).toHaveBeenCalledWith('POST', '/content/translate', { content: 'Hello, world!', language: 'Spanish' });
    expect(result).toBe(statusUrl);
  });

  test('sends the optional voice tone and context', async () => {
    await service.translate('Hello, world!', 'Spanish', 'formal', 'A greeting on a landing page');

    expect(makeRequest).toHaveBeenCalledWith('POST', '/content/translate', {
      content: 'Hello, world!',
      language: 'Spanish',
      voice_tone: 'formal',
      context: 'A greeting on a landing page',
    });
  });

  test('sends glossary pairs and do-not-translate terms', async () => {
    const glossary = [{ source: 'invoice', target: 'factura' }];

    await service.translate('Pay the invoice in SharpAPI.', 'Spanish', null, null, glossary, ['SharpAPI']);

    expect(makeRequest).toHaveBeenCalledWith('POST', '/content/translate', {
      content: 'Pay the invoice in SharpAPI.',
      language: 'Spanish',
      glossary,
      do_not_translate: ['SharpAPI'],
    });
  });

  test('sends a glossary given as a source-to-target map', async () => {
    await service.translate('Pay the invoice.', 'Spanish', null, null, { invoice: 'factura' });

    expect(makeRequest).toHaveBeenCalledWith('POST', '/content/translate', {
      content: 'Pay the invoice.',
      language: 'Spanish',
      glossary: { invoice: 'factura' },
    });
  });

  test('leaves out an empty glossary and do-not-translate list', async () => {
    await service.translate('Hello, world!', 'Spanish', null, null, {}, []);
    await service.translate('Hello, world!', 'Spanish', null, null, [], []);

    expect(makeRequest).toHaveBeenNthCalledWith(1, 'POST', '/content/translate', { content: 'Hello, world!', language: 'Spanish' });
    expect(makeRequest).toHaveBeenNthCalledWith(2, 'POST', '/content/translate', { content: 'Hello, world!', language: 'Spanish' });
  });

  test('sends the package version in the User-Agent', () => {
    expect(service.userAgent).toBe(`@sharpapi/sharpapi-node-translate/${version}`);
  });
});
