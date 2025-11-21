/**
 * Script để xem logs từ file
 */
const fs = require('fs');
const path = require('path');

const logFile = path.join(process.cwd(), 'server.log');

if (!fs.existsSync(logFile)) {
  console.log('❌ File server.log không tồn tại!');
  console.log('💡 Chạy server với: npm run dev > server.log 2>&1');
  process.exit(1);
}

console.log('📋 Đang đọc logs từ server.log...\n');
console.log('─'.repeat(80));

const content = fs.readFileSync(logFile, 'utf-8');
const lines = content.split('\n');

// Hiển thị last 50 lines
const lastLines = lines.slice(-50);
lastLines.forEach(line => {
  if (line.trim()) {
    console.log(line);
  }
});

console.log('\n─'.repeat(80));
console.log(`\n📊 Tổng số dòng: ${lines.length}`);
console.log('💡 Để xem toàn bộ: type server.log (Windows) hoặc cat server.log (Linux/Mac)');

