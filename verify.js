// Verification script for 0xdbf03b407c01e7cd3cbea99509d93f8dddc8c6fb
// Usage: node verify.js
const https = require('https');
const fs = require('fs');
const path = require('path');

global.print = function() {};

function download(url, dest) {
  return new Promise((resolve, reject) => {
    const file = fs.createWriteStream(dest);
    https.get(url, r => { r.pipe(file); file.on('finish', () => { file.close(); resolve(); }); })
      .on('error', e => { fs.unlink(dest, () => {}); reject(e); });
  });
}

async function main() {
  const soljsonPath = '/tmp/soljson-v0.1.7.js';
  if (!fs.existsSync(soljsonPath)) {
    console.log('Downloading soljson v0.1.7...');
    await download(
      'https://raw.githubusercontent.com/ethereum/solc-bin/gh-pages/bin/soljson-v0.1.7+commit.b4e666cc.js',
      soljsonPath
    );
  }

  const soljsonCode = fs.readFileSync(soljsonPath, 'utf8');
  const m = { exports: {} };
  eval(`(function(module, exports) { ${soljsonCode} })`)(m, m.exports);
  const compile = m.exports.cwrap('compileJSON', 'string', ['string', 'number']);

  const source = fs.readFileSync(path.join(__dirname, 'Congress.sol'), 'utf8');
  const result = JSON.parse(compile(source, 1)); // optimizer ON
  
  if (result.error) { console.error('Compile error:', result.error); process.exit(1); }
  
  const contract = result.contracts['Congress'];
  const runtime = contract.runtimeBytecode.toLowerCase();
  const creation = contract.bytecode.toLowerCase();
  
  console.log('\n=== Doge-Eth Bounty Contract Verification ===');
  console.log('Compiler: soljson-v0.1.7+commit.b4e666cc, optimizer ON');
  console.log(`Compiled runtime: ${runtime.length/2} bytes`);
  console.log(`Compiled creation: ${creation.length/2} bytes`);
  
  // Fetch on-chain
  console.log('\nFetching on-chain bytecode...');
  const onChainUrl = 'https://api.etherscan.io/v2/api?chainid=1&apikey=YourApiKey&module=proxy&action=eth_getCode&address=0xdbf03b407c01e7cd3cbea99509d93f8dddc8c6fb&tag=latest';
  
  console.log('\nTo verify manually:');
  console.log('1. curl -s "https://api.etherscan.io/v2/api?chainid=1&apikey=KEY&module=proxy&action=eth_getCode&address=0xdbf03b407c01e7cd3cbea99509d93f8dddc8c6fb&tag=latest" | python3 -c "import sys,json; print(json.load(sys.stdin)[\'result\'][2:])" > /tmp/onchain.hex');
  console.log('2. Compare /tmp/onchain.hex with compiled runtime above');
  
  fs.writeFileSync('/tmp/verify_runtime.hex', runtime);
  fs.writeFileSync('/tmp/verify_creation.hex', creation);
  console.log('\nWrote compiled bytecode to /tmp/verify_runtime.hex and /tmp/verify_creation.hex');
}

main().catch(console.error);
