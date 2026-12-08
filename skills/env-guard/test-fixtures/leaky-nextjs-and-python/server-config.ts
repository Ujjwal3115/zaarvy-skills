// VIOLATION: Hardcoded fallback secret
export const JWT_SECRET = process.env.JWT_SECRET || 'super-secret-fallback-123';

// VIOLATION: Printing raw env secret
console.log('Booting with DB:', process.env.DATABASE_URL);
