const fs = require('fs');

// Simple JSX validation - count opening vs closing tags

// Simple JSX validation - count opening vs closing tags
const openingTags = (content.match(/<[A-Za-z][^>]*[^/]>/g) || []).length;
const selfClosingTags = (content.match(/<[A-Za-z][^>]*\/>/g) || []).length;
const closingTags = (content.match(/<\/[A-Za-z][^>]*>/g) || []).length;

lines.forEach((line, index) => {
    // Check for unclosed JSX elements
    if (line.includes('<div') && !line.inc
    }

console.log('JSX validation co













