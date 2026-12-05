const test = require('node:test');
const assert = require('node:assert/strict');
const grammar = require('../syntaxes/ridl.tmLanguage.json');

test('error declarations capture quoted messages as string scopes', () => {
  const rule = grammar.repository.errorDecl.patterns[0];
  const regex = new RegExp(rule.match);
  const line = 'error 3000 NotFound "resource not found" HTTP 422';
  const match = regex.exec(line);

  assert.ok(match, 'expected error declaration to match');
  assert.equal(match[2], 'error');
  assert.equal(match[3], '3000');
  assert.equal(match[4], 'NotFound');
  assert.equal(match[5], '"resource not found"');
  assert.equal(match[6], 'HTTP');
  assert.equal(match[7], '422');
  assert.equal(rule.captures['5'].name, 'string.quoted.double.error-message.ridl');
});

test('service parameter names capture as variable.parameter with optional marker and colon', () => {
  const parens = grammar.repository.serviceBlock.patterns.find((p) => p.begin === '\\(');
  const rule = parens.patterns.find((p) => p.captures && p.captures['1'].name === 'variable.parameter.ridl');
  const match = new RegExp(rule.match).exec('limit?: uint32');

  assert.ok(match, 'expected parameter name to match');
  assert.equal(match[1], 'limit');
  assert.equal(match[2], '?');
  assert.equal(match[3], ':');
  assert.equal(rule.captures['2'].name, 'keyword.operator.optional.ridl');
  assert.equal(rule.captures['3'].name, 'punctuation.separator.type.ridl');
});

test('generic end rule does not match the > in =>', () => {
  const rule = grammar.repository.types.patterns.find(
    (p) => p.name === 'punctuation.definition.generic.end.ridl',
  );
  const regex = new RegExp(rule.match);

  assert.equal(regex.test('=>'), false);
  assert.equal(regex.test('map<string>'), true);
});
