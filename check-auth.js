const https = require('https');

const apiKey = "AIzaSyDnK-3Opj_OtwHRz8oNdPKSQJDBYYJuLsQ";
const data = JSON.stringify({
  email: "test_check_config@example.com",
  password: "password123",
  returnSecureToken: true
});

const options = {
  hostname: 'identitytoolkit.googleapis.com',
  port: 443,
  path: `/v1/accounts:signUp?key=${apiKey}`,
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Content-Length': data.length
  }
};

const req = https.request(options, (res) => {
  let body = '';
  res.on('data', (d) => {
    body += d;
  });
  res.on('end', () => {
    console.log("Status:", res.statusCode);
    console.log("Body:", body);
  });
});

req.on('error', (error) => {
  console.error(error);
});

req.write(data);
req.end();
