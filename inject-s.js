const fs = require('fs');
const path = require('path');

// Read the s.js content
const sJsContent = fs.readFileSync('dist/s.js', 'utf8');

// Read the scaffold template
const scaffoldContent = fs.readFileSync('rename-scaffold.js', 'utf8');

// Replace the placeholder comments with the actual s.js content
const result = scaffoldContent.replace(
  '// copy s.js to here\n// ... content of s.js ...',
  sJsContent
);

// Ensure dist directory exists
fs.mkdirSync('dist', { recursive: true });

// Write the final file
fs.writeFileSync('dist/hvsystemjs.js', result);

console.log('Successfully injected s.js content into hvsystemjs.js');