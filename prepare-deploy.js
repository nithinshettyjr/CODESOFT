const fs = require('fs');
const path = require('path');

// Create deployment directory
const deployDir = path.join(__dirname, 'deploy');
const publicHtmlDir = path.join(deployDir, 'public_html');

// Create directories if they don't exist
if (!fs.existsSync(deployDir)) {
  fs.mkdirSync(deployDir);
}

if (!fs.existsSync(publicHtmlDir)) {
  fs.mkdirSync(publicHtmlDir);
}

// Copy client build to public_html
copyDirectory(path.join(__dirname, 'client', 'build'), publicHtmlDir);

// Copy server files
const serverDir = path.join(deployDir, 'server');
if (!fs.existsSync(serverDir)) {
  fs.mkdirSync(serverDir);
}

// Copy server files (except node_modules)
copyServerFiles(path.join(__dirname, 'server'), serverDir);

// Create .env file in server directory
copyFile(
  path.join(__dirname, 'server', '.env.production'),
  path.join(serverDir, '.env')
);

console.log('Deployment package created in the "deploy" directory.');
console.log('Upload the contents of "public_html" to your 000webhost public_html folder.');
console.log('Upload the contents of the "server" directory outside of public_html.');

function copyDirectory(source, destination) {
  if (!fs.existsSync(destination)) {
    fs.mkdirSync(destination);
  }

  const files = fs.readdirSync(source);
  
  files.forEach(file => {
    const sourcePath = path.join(source, file);
    const destPath = path.join(destination, file);
    
    if (fs.lstatSync(sourcePath).isDirectory()) {
      copyDirectory(sourcePath, destPath);
    } else {
      fs.copyFileSync(sourcePath, destPath);
    }
  });
}

function copyServerFiles(source, destination) {
  if (!fs.existsSync(destination)) {
    fs.mkdirSync(destination);
  }

  const files = fs.readdirSync(source);
  
  files.forEach(file => {
    // Skip node_modules and unnecessary files
    if (file === 'node_modules' || file === '.env.production' || file === '.env') {
      return;
    }
    
    const sourcePath = path.join(source, file);
    const destPath = path.join(destination, file);
    
    if (fs.lstatSync(sourcePath).isDirectory()) {
      copyServerFiles(sourcePath, destPath);
    } else {
      fs.copyFileSync(sourcePath, destPath);
    }
  });
}

function copyFile(source, destination) {
  fs.copyFileSync(source, destination);
}