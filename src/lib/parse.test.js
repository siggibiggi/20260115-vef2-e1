import assert from 'node:assert';
import { describe, it } from 'node:test';
import { parseLine, parseQuestions } from './parse.js';

describe('parse', () => {
  describe('parseQuestions', () => {
    it('should test', () => {
      const result = parseQuestions();
      assert.strictEqual(result, 'test');
    });
  });
});

describe ('parseLine', () => {
  it('should parse the empty string and return null', () => {
    //Arrange
    const input = '';

    //Act
    const output = parseLine(input);

    //Assert
    assert.strictEqual(output, null);
  })

  it('should do a line', () => {
    //setur stuffið inní og segir svo ef rétt útkoma
    const input = '6,Tónlist,2,2,"Hvaða hljómsveit gerði lagið ""Rangur maður""",Sólstrandargæjarnir';
    const result = parseLine(input);

    assert.strictEqual(result.que, '"Hvaða hljómsveit gerði lagið ""Rangur maður"""');
    assert.strictEqual(result.ans, 'Sólstrandargæjarnir');
  })

  it('commas', () => {
    const input = '3,,1,3,"Hvaða teiknimyndahetja er löt, undirförul, feit, morgunsvæf, matgráðug og sjálfselsk",Grettir';
    const result = parseLine(input);

    assert.strictEqual(result.que, '"Hvaða teiknimyndahetja er löt, undirförul, feit, morgunsvæf, matgráðug og sjálfselsk"');
  })


  
});