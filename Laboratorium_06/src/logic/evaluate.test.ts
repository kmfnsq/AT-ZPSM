import { test, describe } from 'node:test';
import assert from 'node:assert/strict';

import { evaluate, ExpressionError } from './evaluate.ts';

describe('operator precedence', () => {
    test('multiplication binds tighter than addition', () => {
        assert.equal(evaluate('2+2×2'), 6);
    });
});

describe('nawiasy', () => {
    test('program nie uwzglednia pierwszenstwa operacji w nawiasach', () => {
        assert.equal(evaluate('(2+2)*2'), 8);
    })
})

describe('dzielenie przed odejmowaniem', () => {
    test('program próbuje najpierw odejmować, potem dzielić, niezgodnie z kolejnością wykonywania działań', () => {
        assert.equal(evaluate('10-6/2'), 7);
    })
})

describe('od lewej do prawej', () => {
    test('program próbuje wykonywać działania w kolejności od prawej do lewej, uzyskując inne wyniki', () => {
        assert.equal(evaluate('10-3-2'), 5);
    })
})

describe('symbol mnożenia', () => {
    test('program niepoprawnie wykonuje operacje mnożenia', () => {
        assert.equal(evaluate('3*4'), 12);
    })
})

describe('symbol dzielenia', () => {
    test('program niepoprawnie wykonuje operacje dzielenia', () => {
        assert.equal(evaluate('6/2'), 3);
    })
})

describe('przecinek dziesiętny', () => {
    test('program uzyskuje niepoprawne wyniki podczas dokonywania operacji na liczbach zmiennoprzecinkowych', () => {
        assert.equal(evaluate('1.5+1'), 2.5);
    })
})

describe('minus wiodący', () => {
    test('program niepoprawnie oblicza operacje na liczbach ujemnych', () => {
        assert.equal(evaluate('-5+3'), -2);
    })
})

describe('liczby zmiennoprzecinkowe', () => {
    test('operacje zmiennoprzecinkowe są zaburzone', () => {
        assert.ok(Math.abs(evaluate('0,1+0,2') - 0.3) < 1e-9);
    })
})

describe('puste wyrażenie', () => {
    test('gdzieś pojawiło się puste wyrażenie', () => {
        assert.throws(() => evaluate(''), ExpressionError);
    })
})

describe('niedokończone wyrażenie', () => {
    test('gdzieś pojawiło się niedokończone wyrażenie', () => {
        assert.throws(() => evaluate('2+'), ExpressionError);
    })
})

describe('what has to fail', () => {
    test('division by zero is an error, not Infinity', () => {
        assert.throws(() => evaluate('1÷0'), ExpressionError);
    });
});

describe('niedomknięty nawias', () => {
    test('gdzieś pojawił się niedomknięty nawias', () => {
        assert.throws(() => evaluate('(2+2'), ExpressionError);
    })
})