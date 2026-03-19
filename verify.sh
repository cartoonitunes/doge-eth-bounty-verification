#!/bin/bash
# Verification script for 0xdbf03b407c01e7cd3cbea99509d93f8dddc8c6fb

set -e

echo "Verifying Doge-Eth Bounty Congress contract..."

# Check soljson v0.1.7 is available
SOLJSON_URL="https://raw.githubusercontent.com/ethereum/solc-bin/gh-pages/bin/soljson-v0.1.7+commit.b4e666cc.js"
if [ ! -f "/tmp/soljson-v0.1.7.js" ]; then
  echo "Downloading solc v0.1.7..."
  curl -sL "$SOLJSON_URL" -o /tmp/soljson-v0.1.7.js
fi

# Compile
node -e "
global.print = function() {};
const fs = require('fs');
const soljsonCode = fs.readFileSync('/tmp/soljson-v0.1.7.js', 'utf8');
const m = { exports: {} };
eval(\`(function(module, exports) { \${soljsonCode} })\`)(m, m.exports);
const compile = m.exports.cwrap('compileJSON', 'string', ['string', 'number']);
const source = fs.readFileSync('./Congress.sol', 'utf8');
const result = JSON.parse(compile(source, 1));
if (result.error) { console.error('Compile error:', result.error); process.exit(1); }
const runtime = result.contracts['Congress'].runtimeBytecode.toLowerCase();
const creation = result.contracts['Congress'].bytecode.toLowerCase();
fs.writeFileSync('/tmp/compiled_runtime.hex', runtime);
fs.writeFileSync('/tmp/compiled_creation.hex', creation);
console.log('Compiled successfully');
console.log('Runtime:', runtime.length/2, 'bytes');
console.log('Creation:', creation.length/2, 'bytes');
"

# Fetch on-chain bytecode
echo "Fetching on-chain runtime bytecode..."
ON_CHAIN=\$(curl -s "https://api.etherscan.io/v2/api?chainid=1&apikey=\${ETHERSCAN_API_KEY:-AHMV3WAI75TQVJI2XEFUUKFKK1KJTFY1BD}&module=proxy&action=eth_getCode&address=0xdbf03b407c01e7cd3cbea99509d93f8dddc8c6fb&tag=latest" | python3 -c "import sys,json; print(json.load(sys.stdin)['result'][2:])")
echo -n "$ON_CHAIN" > /tmp/onchain_runtime.hex

# Compare
python3 -c "
compiled = open('/tmp/compiled_runtime.hex').read().strip().lower()
onchain = open('/tmp/onchain_runtime.hex').read().strip().lower()
if compiled == onchain:
    print('✅ RUNTIME MATCH: Byte-for-byte identical to on-chain bytecode')
    print(f'   {len(compiled)//2} bytes matched')
else:
    print('❌ MISMATCH')
    diffs = sum(1 for a,b in zip(compiled, onchain) if a != b)
    print(f'   {diffs} char differences')
"

echo "Verification complete."
