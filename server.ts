import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(express.json({ limit: '1mb' }));

function isValidEmail(email: unknown): email is string {
  return typeof email === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

function isNonEmptyString(val: unknown, min = 2): val is string {
  return typeof val === 'string' && val.trim().length >= min;
}

function createReferenceId(prefix: string): string {
  const stamp = Date.now().toString(36).toUpperCase().slice(-5);
  const rand = Math.random().toString(36).toUpperCase().slice(2, 5);
  return `${prefix}-${stamp}-${rand}`;
}

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', service: 'guru-hospitality' });
});

app.post('/api/employer-inquiry', (req, res) => {
  const {
    propertyName,
    contactName,
    email,
    phone,
    propertyType,
    location,
    rolesNeeded,
    headcount,
    timeline,
    notes,
  } = req.body ?? {};

  if (!isNonEmptyString(propertyName) || !isNonEmptyString(contactName)) {
    res.status(400).json({ error: 'Please provide both your name and hotel or business name.' });
    return;
  }

  if (!isValidEmail(email)) {
    res.status(400).json({ error: 'Please enter a valid work email address.' });
    return;
  }

  if (!isNonEmptyString(phone, 7)) {
    res.status(400).json({ error: 'Please enter a valid contact phone number.' });
    return;
  }

  if (!Array.isArray(rolesNeeded) || rolesNeeded.length === 0) {
    res.status(400).json({ error: 'Select at least one hospitality role or service needed.' });
    return;
  }

  const referenceId = createReferenceId('GH-EMP');
  res.status(201).json({
    referenceId,
    submittedAt: new Date().toISOString(),
    summary: {
      propertyName: propertyName.trim(),
      contactName: contactName.trim(),
      email: email.trim(),
      propertyType: typeof propertyType === 'string' ? propertyType : 'Hotel / Resort',
      location: typeof location === 'string' ? location.trim() : 'United States',
      rolesNeeded,
      headcount: Number(headcount) || 1,
      timeline: typeof timeline === 'string' ? timeline : 'Immediate (2–4 weeks)',
      notes: typeof notes === 'string' ? notes.trim() : '',
    },
  });
});

app.post('/api/candidate-apply', (req, res) => {
  const {
    fullName,
    email,
    phone,
    countryOrigin,
    targetRole,
    workAuthorization,
    yearsExperience,
    relocationReady,
    notes,
  } = req.body ?? {};

  if (!isNonEmptyString(fullName)) {
    res.status(400).json({ error: 'Please enter your full legal name.' });
    return;
  }

  if (!isValidEmail(email)) {
    res.status(400).json({ error: 'Please enter a valid email address.' });
    return;
  }

  if (!isNonEmptyString(phone, 7)) {
    res.status(400).json({ error: 'Please enter a valid phone or WhatsApp number.' });
    return;
  }

  if (!isNonEmptyString(targetRole) || !isNonEmptyString(workAuthorization)) {
    res.status(400).json({ error: 'Please select a target hospitality role and authorization status.' });
    return;
  }

  const referenceId = createReferenceId('GH-CAN');
  res.status(201).json({
    referenceId,
    submittedAt: new Date().toISOString(),
    summary: {
      fullName: fullName.trim(),
      email: email.trim(),
      countryOrigin: typeof countryOrigin === 'string' ? countryOrigin.trim() : 'International',
      targetRole: targetRole.trim(),
      workAuthorization: workAuthorization.trim(),
      yearsExperience: typeof yearsExperience === 'string' ? yearsExperience : '1–3 years',
      relocationReady: Boolean(relocationReady),
      notes: typeof notes === 'string' ? notes.trim() : '',
    },
  });
});

app.post('/api/contact', (req, res) => {
  const { fullName, email, phone, topic, message } = req.body ?? {};

  if (!isNonEmptyString(fullName)) {
    res.status(400).json({ error: 'Please provide your name.' });
    return;
  }

  if (!isValidEmail(email)) {
    res.status(400).json({ error: 'Please enter a valid email address.' });
    return;
  }

  if (!isNonEmptyString(message, 10)) {
    res.status(400).json({ error: 'Please include a short message (at least 10 characters).' });
    return;
  }

  const referenceId = createReferenceId('GH-INQ');
  res.status(201).json({
    referenceId,
    submittedAt: new Date().toISOString(),
    summary: {
      fullName: fullName.trim(),
      email: email.trim(),
      phone: typeof phone === 'string' ? phone.trim() : '',
      topic: typeof topic === 'string' ? topic : 'General Inquiry',
    },
  });
});

app.post('/api/employee-support', (req, res) => {
  const { fullName, employeeId, email, propertyLocation, requestType, details } = req.body ?? {};

  if (!isNonEmptyString(fullName)) {
    res.status(400).json({ error: 'Please enter your full legal name.' });
    return;
  }

  if (!isValidEmail(email)) {
    res.status(400).json({ error: 'Please enter a valid email address.' });
    return;
  }

  if (!isNonEmptyString(requestType)) {
    res.status(400).json({ error: 'Please select an HR or logistics request type.' });
    return;
  }

  const referenceId = createReferenceId('GH-HR');
  res.status(201).json({
    referenceId,
    submittedAt: new Date().toISOString(),
    summary: {
      fullName: fullName.trim(),
      employeeId: typeof employeeId === 'string' && employeeId.trim() ? employeeId.trim() : 'Onboarding / Pending ID',
      email: email.trim(),
      propertyLocation:
        typeof propertyLocation === 'string' && propertyLocation.trim()
          ? propertyLocation.trim()
          : 'Assigned U.S. Property',
      requestType: requestType.trim(),
      details: typeof details === 'string' ? details.trim() : '',
    },
  });
});

async function startServer() {
  const distDir = path.resolve(__dirname, 'dist');
  const isProd = process.env.NODE_ENV === 'production' && fs.existsSync(distDir);

  if (isProd) {
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Guru Hospitality server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
