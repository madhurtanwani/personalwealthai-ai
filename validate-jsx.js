const fs = require('fs');

const content = fs.readFileSync('/workspaces/spark-template/src/components/PortfolioRecommendation.tsx', 'utf-8');

// Simple JSX validation - count opening vs closing tags
const openingTags = (content.match(/<[A-Za-z][^>]*[^/]>/g) || []).length;
const selfClosingTags = (content.match(/<[A-Za-z][^>]*\/>/g) || []).length;
const closingTags = (content.match(/<\/[A-Za-z][^>]*>/g) || []).length;

console.log('Opening tags:', openingTags);
console.log('Self-closing tags:', selfClosingTags);
console.log('Closing tags:', closingTags);
console.log('Balance:', openingTags === closingTags ? 'BALANCED' : 'UNBALANCED');

// Check for common JSX issues
const lines = content.split('\n');
let issues = [];

lines.forEach((line, index) => {
  if (line.includes('<') && line.includes('>') && !line.trim().startsWith('//')) {
    // Check for unclosed JSX elements
    const lineNum = index + 1;
    if (line.includes('<div') && !line.includes('</div>') && !line.includes('/>')) {
      // This is normal for multiline JSX
    }
  }
});

console.log('JSX validation complete');