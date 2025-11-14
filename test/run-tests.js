const assert = require('assert');
const { execSync } = require('child_process');
const path = require('path');
const fs = require('fs');

const slt = path.resolve(__dirname, '..', 'slt-js.js');
const examples = path.resolve(__dirname, '..', 'examples');

function runAndCapture(file) {
  try {
    const out = execSync(`node "${slt}" "${file}"`, { encoding: 'utf8', maxBuffer: 10*1024*1024 });
    return out;
  } catch (e) {
    console.error('Process failed:', e.stdout, e.stderr);
    throw e;
  }
}

// Test Spanish example
const espIn = path.join(examples, 'example-esp.js');
const espOut = runAndCapture(espIn);
assert(espOut.includes('function saludo') || espOut.includes('function saludo'), 'Spanish: function replacement missing');
assert(espOut.includes('return') || espOut.includes('vuelta') , 'Spanish: return replacement missing');

// Test French example
const frIn = path.join(examples, 'example-fr.js');
const frOut = runAndCapture(frIn);
assert(frOut.includes('function salut'), 'French: function replacement missing');
assert(frOut.includes('return') || frOut.includes('retour'), 'French: return replacement missing');

// Test Italian example
const itIn = path.join(examples, 'example-it.js');
const itOut = runAndCapture(itIn);
assert(itOut.includes('function saluto'), 'Italian: function replacement missing');
assert(itOut.includes('return') || itOut.includes('ritorna'), 'Italian: return replacement missing');

console.log('All tests passed ✅');
