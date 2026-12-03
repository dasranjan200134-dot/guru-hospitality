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

function jsonResponse(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, X-WP-Nonce',
    },
  });
}

export default async function handler(req: Request): Promise<Response> {
  if (req.method === 'OPTIONS') {
    return new Response(null, {
      status: 204,
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type, X-WP-Nonce',
      },
    });
  }

  const pathname = new URL(req.url).pathname.replace(/\/+$/, '');
  const endpoint = pathname.split('/').pop() || '';

  if (req.method === 'GET' && endpoint === 'health') {
    return jsonResponse({ status: 'ok', service: 'guru-hospitality-netlify' }, 200);
  }

  if (req.method !== 'POST') {
    return jsonResponse({ error: 'Method not allowed.' }, 405);
  }

  let body: Record<string, unknown> = {};
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return jsonResponse({ error: 'Invalid JSON request body.' }, 400);
  }

  if (endpoint === 'employer-inquiry') {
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
    } = body;

    if (!isNonEmptyString(propertyName) || !isNonEmptyString(contactName)) {
      return jsonResponse(
        { error: 'Please provide both your name and hotel or business name.' },
        400
      );
    }
    if (!isValidEmail(email)) {
      return jsonResponse({ error: 'Please enter a valid work email address.' }, 400);
    }
    if (!isNonEmptyString(phone, 7)) {
      return jsonResponse({ error: 'Please enter a valid contact phone number.' }, 400);
    }
    if (!Array.isArray(rolesNeeded) || rolesNeeded.length === 0) {
      return jsonResponse(
        { error: 'Select at least one hospitality role or service needed.' },
        400
      );
    }

    const referenceId = createReferenceId('GH-EMP');
    return jsonResponse(
      {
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
      },
      201
    );
  }

  if (endpoint === 'candidate-apply') {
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
    } = body;

    if (!isNonEmptyString(fullName)) {
      return jsonResponse({ error: 'Please enter your full legal name.' }, 400);
    }
    if (!isValidEmail(email)) {
      return jsonResponse({ error: 'Please enter a valid email address.' }, 400);
    }
    if (!isNonEmptyString(phone, 7)) {
      return jsonResponse({ error: 'Please enter a valid phone or WhatsApp number.' }, 400);
    }
    if (!isNonEmptyString(targetRole) || !isNonEmptyString(workAuthorization)) {
      return jsonResponse(
        { error: 'Please select a target hospitality role and authorization status.' },
        400
      );
    }

    const referenceId = createReferenceId('GH-CAN');
    return jsonResponse(
      {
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
      },
      201
    );
  }

  if (endpoint === 'contact') {
    const { fullName, email, phone, topic, message } = body;

    if (!isNonEmptyString(fullName)) {
      return jsonResponse({ error: 'Please provide your name.' }, 400);
    }
    if (!isValidEmail(email)) {
      return jsonResponse({ error: 'Please enter a valid email address.' }, 400);
    }
    if (!isNonEmptyString(message, 10)) {
      return jsonResponse(
        { error: 'Please include a short message (at least 10 characters).' },
        400
      );
    }

    const referenceId = createReferenceId('GH-INQ');
    return jsonResponse(
      {
        referenceId,
        submittedAt: new Date().toISOString(),
        summary: {
          fullName: fullName.trim(),
          email: email.trim(),
          phone: typeof phone === 'string' ? phone.trim() : '',
          topic: typeof topic === 'string' ? topic : 'General Inquiry',
        },
      },
      201
    );
  }

  if (endpoint === 'employee-support') {
    const { fullName, employeeId, email, propertyLocation, requestType, details } = body;

    if (!isNonEmptyString(fullName)) {
      return jsonResponse({ error: 'Please enter your full legal name.' }, 400);
    }
    if (!isValidEmail(email)) {
      return jsonResponse({ error: 'Please enter a valid email address.' }, 400);
    }
    if (!isNonEmptyString(requestType)) {
      return jsonResponse({ error: 'Please select an HR or logistics request type.' }, 400);
    }

    const referenceId = createReferenceId('GH-HR');
    return jsonResponse(
      {
        referenceId,
        submittedAt: new Date().toISOString(),
        summary: {
          fullName: fullName.trim(),
          employeeId:
            typeof employeeId === 'string' && employeeId.trim()
              ? employeeId.trim()
              : 'Onboarding / Pending ID',
          email: email.trim(),
          propertyLocation:
            typeof propertyLocation === 'string' && propertyLocation.trim()
              ? propertyLocation.trim()
              : 'Assigned U.S. Property',
          requestType: requestType.trim(),
          details: typeof details === 'string' ? details.trim() : '',
        },
      },
      201
    );
  }

  return jsonResponse({ error: `Unknown endpoint: ${endpoint}` }, 404);
}
