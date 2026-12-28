const safeMethods = new Set(['GET', 'HEAD', 'OPTIONS']);

function allowedOrigins() {
  return (process.env.CLIENT_URL || 'http://localhost:5173,http://localhost:5174')
    .split(',')
    .map(value => value.trim())
    .filter(Boolean);
}

export function csrfProtection(req, res, next) {
  if (safeMethods.has(req.method)) return next();

  const origin = req.get('origin');
  const hasOwnerCookie = Boolean(req.cookies?.owner_token);

  if (origin && !allowedOrigins().includes(origin)) {
    return res.status(403).json({ message: 'Request origin is not allowed' });
  }

  // Browser requests using the owner cookie must include an Origin header. This
  // prevents a third-party site from silently submitting cookie-authenticated actions.
  if (hasOwnerCookie && !origin) {
    return res.status(403).json({ message: 'CSRF protection rejected the request' });
  }

  next();
}
