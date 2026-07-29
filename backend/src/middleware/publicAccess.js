export function isPublicAccessEnabled() {
  return Boolean(process.env.PUBLIC_SITE_PASSWORD);
}

export function getPublicAccessStatus(req, res) {
  res.json({ enabled: isPublicAccessEnabled() });
}

export function verifyPublicAccess(req, res) {
  if (!isPublicAccessEnabled()) {
    return res.json({ ok: true, enabled: false });
  }

  const { password } = req.body;

  if (!password || password !== process.env.PUBLIC_SITE_PASSWORD) {
    return res.status(401).json({ message: "Incorrect access code" });
  }

  res.json({ ok: true, enabled: true });
}

export function requirePublicAccess(req, res, next) {
  if (!isPublicAccessEnabled()) {
    return next();
  }

  const accessCode = req.headers["x-site-access-code"];

  if (!accessCode || accessCode !== process.env.PUBLIC_SITE_PASSWORD) {
    return res.status(401).json({ message: "Site access code required" });
  }

  next();
}