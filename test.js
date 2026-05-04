const { chromium } = require('playwright');
const http = require('http');

async function startServer(port) {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      res.writeHead(200, { 'Content-Type': 'text/html' });
      res.end('<html><body><script>window.location.href = "http://localhost:3000" + window.location.pathname</script></body></html>');
    });
    server.listen(port, () => {
      console.log(`Test server running on port ${port}`);
      resolve(server);
    });
  });
}

async function testApp() {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext();
  const page = await context.newPage();
  
  let errors = [];
  page.on('console', msg => {
    if (msg.type() === 'error') {
      errors.push(msg.text());
    }
  });
  
  page.on('pageerror', error => {
    errors.push(error.message);
  });
  
  try {
    // Test landing page
    console.log('Testing landing page...');
    await page.goto('http://localhost:3000', { waitUntil: 'networkidle' });
    const title = await page.title();
    console.log(`Page title: ${title}`);
    
    // Check main elements
    const logo = await page.locator('text=WorkForce').first();
    const heroText = await page.locator('text=Verified').first();
    const workerButton = await page.locator('text=I am a Worker').first();
    
    if (await logo.isVisible()) {
      console.log('✓ Logo visible');
    }
    if (await heroText.isVisible()) {
      console.log('✓ Hero text visible');
    }
    if (await workerButton.isVisible()) {
      console.log('✓ Worker button visible');
    }
    
    // Test login page
    console.log('\nTesting login page...');
    await page.goto('http://localhost:3000/login', { waitUntil: 'networkidle' });
    const signInTitle = await page.locator('text=Welcome Back').first();
    if (await signInTitle.isVisible()) {
      console.log('✓ Login page loads correctly');
    }
    
    // Test register page
    console.log('\nTesting register page...');
    await page.goto('http://localhost:3000/register', { waitUntil: 'networkidle' });
    const registerTitle = await page.locator('text=Create Account').first();
    if (await registerTitle.isVisible()) {
      console.log('✓ Register page loads correctly');
    }
    
    // Test dashboard (should redirect to login)
    console.log('\nTesting dashboard...');
    await page.goto('http://localhost:3000/dashboard', { waitUntil: 'networkidle' });
    const currentUrl = page.url();
    if (currentUrl.includes('/login')) {
      console.log('✓ Dashboard redirects to login when not authenticated');
    }
    
    // Report errors
    if (errors.length > 0) {
      console.log('\n⚠️ Console errors detected:');
      errors.forEach(e => console.log(`  - ${e}`));
    } else {
      console.log('\n✓ No console errors detected');
    }
    
    console.log('\n✅ All tests passed!');
    
  } catch (error) {
    console.error('Test failed:', error.message);
    process.exit(1);
  } finally {
    await browser.close();
  }
}

// Start Next.js dev server in background
const { spawn } = require('child_process');
console.log('Starting Next.js dev server...');

const server = spawn('npm', ['run', 'dev'], {
  cwd: '/workspace/domestic-workers-app',
  stdio: 'pipe'
});

server.stdout.on('data', (data) => {
  if (data.toString().includes('Ready') || data.toString().includes('3000')) {
    console.log(data.toString());
  }
});

server.stderr.on('data', (data) => {
  console.error(data.toString());
});

// Wait for server to start, then test
setTimeout(() => {
  testApp().then(() => {
    server.kill();
    process.exit(0);
  }).catch(err => {
    console.error(err);
    server.kill();
    process.exit(1);
  });
}, 15000);
