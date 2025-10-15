const americanOnly = require('./american-only.js');
const americanToBritishSpelling = require('./american-to-british-spelling.js');
const americanToBritishTitles = require("./american-to-british-titles.js")
const britishOnly = require('./british-only.js')

class Translator {

    // Create reverse dictionaries for British to American translation
    constructor() {
        // Reverse spelling dictionary (British to American)
        this.britishToAmericanSpelling = {};
        Object.keys(americanToBritishSpelling).forEach(americanWord => {
            this.britishToAmericanSpelling[americanToBritishSpelling[americanWord]] = americanWord;
        });

        // Reverse titles dictionary (British to American)
        this.britishToAmericanTitles = {};
        Object.keys(americanToBritishTitles).forEach(americanTitle => {
            this.britishToAmericanTitles[americanToBritishTitles[americanTitle]] = americanTitle;
        });
    }

    // Translate text from American to British English
    translateAmericanToBritish(text) {
        let translatedText = text;
        let hasTranslation = false;

        // Step 1: Replace American-only terms
        Object.keys(americanOnly).forEach(americanTerm => {
            const regex = new RegExp(`\\b${this.escapeRegex(americanTerm)}\\b`, 'gi');
            if (regex.test(translatedText)) {
                translatedText = translatedText.replace(regex, `<span class="highlight">${americanOnly[americanTerm]}</span>`);
                hasTranslation = true;
            }
        });

        // Step 2: Replace American spelling
        Object.keys(americanToBritishSpelling).forEach(americanWord => {
            const regex = new RegExp(`\\b${this.escapeRegex(americanWord)}\\b`, 'gi');
            if (regex.test(translatedText)) {
                translatedText = translatedText.replace(regex, `<span class="highlight">${americanToBritishSpelling[americanWord]}</span>`);
                hasTranslation = true;
            }
        });

        // Step 3: Replace American titles
        Object.keys(americanToBritishTitles).forEach(americanTitle => {
            const regex = new RegExp(`\\b${this.escapeRegex(americanTitle)}`, 'gi');
            if (regex.test(translatedText)) {
                translatedText = translatedText.replace(regex, (match, offset) => {
                    const isStartOfSentence = offset === 0 || /[.!?]\s*$/.test(translatedText.substring(0, offset));
                    const replacement = americanToBritishTitles[americanTitle];
                    // Preserve the original case pattern
                    const finalReplacement = this.preserveCase(match, replacement);
                    return `<span class="highlight">${finalReplacement}</span>`;
                });
                hasTranslation = true;
            }
        });

        // Step 4: Replace American time format (12:15 -> 12.15)
        const timeRegex = /\b(\d{1,2}):(\d{2})\b/g;
        if (timeRegex.test(translatedText)) {
            translatedText = translatedText.replace(timeRegex, '<span class="highlight">$1.$2</span>');
            hasTranslation = true;
        }

        return { translation: translatedText, hasTranslation };
    }

    // Translate text from British to American English
    translateBritishToAmerican(text) {
        let translatedText = text;
        let hasTranslation = false;

        // Step 1: Replace British-only terms
        Object.keys(britishOnly).forEach(britishTerm => {
            const regex = new RegExp(`\\b${this.escapeRegex(britishTerm)}\\b`, 'gi');
            if (regex.test(translatedText)) {
                translatedText = translatedText.replace(regex, `<span class="highlight">${britishOnly[britishTerm]}</span>`);
                hasTranslation = true;
            }
        });

        // Step 2: Replace British spelling with American
        Object.keys(this.britishToAmericanSpelling).forEach(britishWord => {
            const regex = new RegExp(`\\b${this.escapeRegex(britishWord)}\\b`, 'gi');
            if (regex.test(translatedText)) {
                translatedText = translatedText.replace(regex, `<span class="highlight">${this.britishToAmericanSpelling[britishWord]}</span>`);
                hasTranslation = true;
            }
        });

        // Step 3: Replace British titles with American (add dots)
        Object.keys(this.britishToAmericanTitles).forEach(britishTitle => {
            const regex = new RegExp(`\\b${this.escapeRegex(britishTitle)}\\b`, 'gi');
            if (regex.test(translatedText)) {
                translatedText = translatedText.replace(regex, (match, offset) => {
                    const replacement = this.britishToAmericanTitles[britishTitle];
                    // Preserve the original case pattern
                    const finalReplacement = this.preserveCase(match, replacement);
                    return `<span class="highlight">${finalReplacement}</span>`;
                });
                hasTranslation = true;
            }
        });

        // Step 4: Replace British time format (12.15 -> 12:15)
        const timeRegex = /\b(\d{1,2})\.(\d{2})\b/g;
        if (timeRegex.test(translatedText)) {
            translatedText = translatedText.replace(timeRegex, '<span class="highlight">$1:$2</span>');
            hasTranslation = true;
        }

        return { translation: translatedText, hasTranslation };
    }

    // Main translate method
    translate(text, locale) {
        if (!text && text !== "") {
            return { error: 'Required field(s) missing' };
        }

        if (!locale) {
            return { error: 'Required field(s) missing' };
        }

        if (text === "") {
            return { error: 'No text to translate' };
        }

        if (locale !== 'american-to-british' && locale !== 'british-to-american') {
            return { error: 'Invalid value for locale field' };
        }

        let result;
        if (locale === 'american-to-british') {
            result = this.translateAmericanToBritish(text);
        } else {
            result = this.translateBritishToAmerican(text);
        }

        // If no translation was needed, return the original text
        if (!result.hasTranslation) {
            return { translation: 'Everything looks good to me!' };
        }

        return { translation: result.translation };
    }

    // Helper method to escape special regex characters
    escapeRegex(string) {
        return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    }

    // Helper method to preserve case from original text
    preserveCase(original, replacement) {
        if (original === original.toUpperCase()) {
            return replacement.toUpperCase();
        }
        if (original === original.toLowerCase()) {
            return replacement.toLowerCase();
        }
        if (original[0] === original[0].toUpperCase()) {
            return replacement.charAt(0).toUpperCase() + replacement.slice(1).toLowerCase();
        }
        return replacement;
    }
}

module.exports = Translator;