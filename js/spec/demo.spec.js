const {language, Tetris} = require('../src/demo.js');
const { doc, doc_describe } = require('./doc_as_test.js');

doc_describe("Demo for DocAsTest", function(page) {  
    
    doc("Project info", page, function(content) {
      content.push(
        "* Language: `" + language() + "`"
      );
    })

    doc("Afficher le board du Tetris", page, function(content) {
      const tetrisObject = new Tetris();
      const board = tetrisObject.board();
      const display = displayer(board);

      content.push(
        "* Grille: " + display
      )
    })

    doc("Afficher une pièce dans le board", page, function(content) {
      const tetrisObject = new Tetris();
      tetrisObject.addPiece();
      const board = tetrisObject.board();

      const display = displayer(board);

      content.push(
        "* Grille: " + display
      )
    })
});

// Utils

function displayer(board) {
  const result = `
|====
${board.map((line, index) => {
  return '|' + (index + 1) + '|' + line.map(item => item === 0 ? ' ': item).join('|')
}).join('\n')}
|====`
  return result
}