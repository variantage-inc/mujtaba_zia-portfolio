const fs = require('fs');
const path = require('path');

const files = [
  'src/components/BrandsSection.tsx',
  'src/components/ContactSection.tsx',
];

const OLD = "'Montserrat', sans-serif";
const NEW = "'Verdana', Geneva, sans-serif";

// Also fix the em dash in ContactSection
const EM_DASH_OLD = "Send a message below \u2014 or connect directly on LinkedIn.";
const EM_DASH_NEW = "Send a message below, or connect directly on LinkedIn.";

// Also fix the // CLIENT ENGAGEMENT GUARANTEE comment in BrandsSection (has no em dash, just check)
// And fix the // comment lines in ContactSection that have em dashes if any

for (const file of files) {
  const filePath = path.join(__dirname, file);
  let content = fs.readFileSync(filePath, 'utf8');
  const originalLength = content.length;
  
  content = content.split(OLD).join(NEW);
  
  if (file.includes('ContactSection')) {
    content = content.split(EM_DASH_OLD).join(EM_DASH_NEW);
  }
  
  fs.writeFileSync(filePath, content, 'utf8');
  console.log(`Updated ${file}: ${originalLength} -> ${content.length} bytes`);
}

console.log('Done!');
