'use strict';

const Translator = require('../components/translator.js');

module.exports = function (app) {
  
  const translator = new Translator();

  app.route('/api/translate')
    .post((req, res) => {
      const { text, locale } = req.body;
      
      // Call the translate method
      const result = translator.translate(text, locale);
      
      // If there's an error, return it
      if (result.error) {
        return res.json(result);
      }
      
      // Return the result with both text and translation
      res.json({
        text: text,
        translation: result.translation
      });
    });
};
