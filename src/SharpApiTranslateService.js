const { SharpApiCoreService } = require('@sharpapi/sharpapi-node-core');
const { name, version } = require('../package.json');

/**
 * Service for translating text using SharpAPI.com
 */
class SharpApiTranslateService extends SharpApiCoreService {
  /**
   * Creates a new SharpApiTranslateService instance
   * @param {string} apiKey - Your SharpAPI API key
   * @param {string} [apiBaseUrl='https://sharpapi.com/api/v1'] - API base URL
   */
  constructor(apiKey, apiBaseUrl = 'https://sharpapi.com/api/v1') {
    super(apiKey, apiBaseUrl, `${name}/${version}`);
  }

  /**
   * Translates the provided text into selected language.
   * Perfect for generating marketing introductions of longer texts.
   *
   * @param {string} text
   * @param {string} language
   * @param {string|null} voiceTone
   * @param {string|null} context
   * @param {Array<{source: string, target: string}>|Object<string, string>|null} glossary - Up to 200
   *   terms that must be translated this way, as `{ source, target }` pairs or a `{ source: target }` map.
   * @param {string[]|null} doNotTranslate - Up to 200 terms kept exactly as written, such as brand names.
   * @returns {Promise<string>} - The status URL.
   */
  async translate(text, language, voiceTone = null, context = null, glossary = null, doNotTranslate = null) {
    const data = { content: text, language };
    if (voiceTone) data.voice_tone = voiceTone;
    if (context) data.context = context;
    if (glossary && Object.keys(glossary).length > 0) data.glossary = glossary;
    if (doNotTranslate && doNotTranslate.length > 0) data.do_not_translate = doNotTranslate;

    const response = await this.makeRequest('POST', '/content/translate', data);
    return this.parseStatusUrl(response);
  }
}

module.exports = { SharpApiTranslateService };