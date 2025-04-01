const {language} = require('../src/demo.js');
const { doc, doc_describe } = require('./doc_as_test.js');

doc_describe("Demo for DocAsTest", function(page) {  
    
    doc("Project info", page, function(content) {
      content.push(
        "* Language: `" + language() + "`"
      );
    })

});