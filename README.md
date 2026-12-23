![SharpAPI GitHub cover](https://sharpapi.com/sharpapi-github-php-bg.jpg "SharpAPI Node.js Client")

# Advanced Text Translator API for Node.js

## 🌐 Translate text with context-aware AI — powered by SharpAPI.

[![npm version](https://img.shields.io/npm/v/@sharpapi/sharpapi-node-translate.svg)](https://www.npmjs.com/package/@sharpapi/sharpapi-node-translate)
[![License](https://img.shields.io/npm/l/@sharpapi/sharpapi-node-translate.svg)](LICENSE)

**SharpAPI Advanced Text Translator** provides context-aware translation that understands nuances, idioms, and industry-specific terminology. Supports 80+ languages with high accuracy and customizable voice tones.

Learn more about the [Advanced Text Translator API](https://sharpapi.com/en/catalog/ai/content-marketing-automation/advanced-text-translator) on SharpAPI.com.

---

## 📋 Table of Contents

1. [Requirements](#requirements)
2. [Installation](#installation)
3. [Usage](#usage)
4. [API Documentation](#api-documentation)
5. [Examples](#examples)
6. [Use Cases](#use-cases)
7. [API Endpoint](#api-endpoint)
8. [Error Handling](#error-handling)
9. [Related Packages](#related-packages)
10. [License](#license)

---

## Requirements

- Node.js >= 16.x
- npm or yarn

---

## Installation

### Step 1. Install the package via npm:

```bash
npm install @sharpapi/sharpapi-node-translate
```

### Step 2. Get your API key

Visit [SharpAPI.com](https://sharpapi.com/) to get your API key.

---

## Usage

```javascript
const { SharpApiTranslateService } = require('@sharpapi/sharpapi-node-translate');

const apiKey = process.env.SHARP_API_KEY; // Store your API key in environment variables
const service = new SharpApiTranslateService(apiKey);

const text = 'Hello, world!';
const targetLanguage = 'Spanish';

async function processText() {
  try {
    // Submit processing job
    const statusUrl = await service.translate(text, targetLanguage);
    console.log('Job submitted. Status URL:', statusUrl);

    // Fetch results (polls automatically until complete)
    const result = await service.fetchResults(statusUrl);
    console.log('Result:', result.getResultJson());
  } catch (error) {
    console.error('Error:', error.message);
  }
}

processText();
```

---

## API Documentation

### Methods

#### `translate(text, language, voiceTone?, context?, glossary?, doNotTranslate?)`

Submits a translation job and returns a status URL for polling results.

**Parameters:**
- `text` (string, required): The content to translate
- `language` (string, required): Target language (e.g., 'Spanish')
- `voiceTone` (string, optional): Desired tone (e.g., professional, casual)
- `context` (string, optional): Additional context for better results
- `glossary` (optional): Up to 200 required translations, as `[{ source, target }]` or `{ source: target }`
- `doNotTranslate` (string[], optional): Up to 200 terms kept exactly as written (e.g., brand names)

For complete API specifications, see the [Postman Documentation](https://documenter.getpostman.com/view/31106842/2sBXVeGsRP).

### Response Format

The result has `content` (the translation), `from_language` and `to_language`.

---

## Examples

### Basic Example

```javascript
const { SharpApiTranslateService } = require('@sharpapi/sharpapi-node-translate');

const service = new SharpApiTranslateService(process.env.SHARP_API_KEY);

// Customize polling if needed
service.apiJobStatusPollingWait = 180; // Wait up to 3 minutes (seconds)

// Use the service as shown in Usage above
```

For more examples, visit the [Product Page](https://sharpapi.com/en/catalog/ai/content-marketing-automation/advanced-text-translator).

---

## Use Cases

- **Website Localization**: Translate website content for international audiences
- **Customer Support**: Provide multilingual customer service
- **E-commerce**: Translate product descriptions and reviews
- **Content Marketing**: Adapt marketing materials for different regions
- **Documentation**: Translate technical documentation and user guides
- **Mobile Apps**: Localize app content for global markets

---

## API Endpoint

**POST** `/content/translate`

For detailed API specifications, refer to:
- [Postman Documentation](https://documenter.getpostman.com/view/31106842/2sBXVeGsRP)
- [Product Page](https://sharpapi.com/en/catalog/ai/content-marketing-automation/advanced-text-translator)

---

## Error Handling

API errors throw `SharpApiError` (from `@sharpapi/sharpapi-node-core`) with `statusCode` and `message`; a 402 (quota too low) also has `estimatedWords` and `remainingWords`. `fetchResults()` resolves for failed jobs too, so check `job.getStatus()`; it throws a 408 when polling times out.

---

## Related Packages

- [@sharpapi/sharpapi-node-summarize-text](https://www.npmjs.com/package/@sharpapi/sharpapi-node-summarize-text)
- [@sharpapi/sharpapi-node-paraphrase](https://www.npmjs.com/package/@sharpapi/sharpapi-node-paraphrase)
- [@sharpapi/sharpapi-node-proofread](https://www.npmjs.com/package/@sharpapi/sharpapi-node-proofread)

Related APIs on SharpAPI.com:

- [Document Translation API](https://sharpapi.com/en/catalog/ai/content-marketing-automation/document-translator)
- [Proofread & Grammar Checker API](https://sharpapi.com/en/catalog/ai/content-marketing-automation/proofread-grammar-checker)
- [Paraphrase Text API](https://sharpapi.com/en/catalog/ai/content-marketing-automation/paraphrase-text)

---

## License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.

---

## Support

- **Documentation**: [SharpAPI.com Documentation](https://sharpapi.com/documentation)
- **Issues**: [GitHub Issues](https://github.com/sharpapi/sharpapi-node-translate/issues)
- **Email**: contact@sharpapi.com

---

**Powered by [SharpAPI](https://sharpapi.com/) - AI-Powered API Workflow Automation**
