const requiredServerVariables = ['MONGODB_URL', 'JWT_SECRET', 'DATA_ENCRYPTION_KEY'];

export function validateRequiredEnv() {
  const missing = requiredServerVariables.filter(name => !process.env[name]?.trim());
  if (missing.length) {
    throw new Error(`Missing required environment variables: ${missing.join(', ')}`);
  }
}
