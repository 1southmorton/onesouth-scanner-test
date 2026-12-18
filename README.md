# ONE SOUTH customer pages (test hosting)

Static pages for ONE SOUTH OS Phase 2, served by GitHub Pages. They call the
ONE SOUTH OS Apps Script API (JSON, POST text/plain).

- `index.html` welcome, and "email me my pass link"
- `register.html` registration (adults 18+)
- `pass.html` the customer's QR pass. Works offline, can be added to the home screen.
- `scan-test.html` the step 1 scanner proof (test QR `1S-SCANTEST-0001`)

Vendored: jsQR 1.4.0 (Apache 2.0), qrcode-generator 1.4.4 (MIT).
This is a test site. Production moves to app.1southmorton.com.
