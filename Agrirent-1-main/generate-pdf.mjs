import { readFileSync, writeFileSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const htmlPath = join(__dirname, 'AgriRent_Documentation.html');
const html = readFileSync(htmlPath, 'utf-8');

// Launch a simple HTTP server and use Edge/Chrome to print
import { createServer } from 'http';
import { exec } from 'child_process';

const server = createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
  res.end(html);
});

server.listen(9876, () => {
  console.log('Server running at http://localhost:9876');
  console.log('Opening in browser for PDF printing...');
  
  // Open in default browser
  exec('start http://localhost:9876', (err) => {
    if (err) console.error('Failed to open browser:', err);
    
    console.log('\n========================================');
    console.log('  PDF Instructions:');
    console.log('========================================');
    console.log('1. Press Ctrl+P in the browser');
    console.log('2. Select "Save as PDF" as destination');
    console.log('3. Save to: AgriRent_Documentation.pdf');
    console.log('4. Come back here and press Ctrl+C');
    console.log('========================================\n');
  });
});
