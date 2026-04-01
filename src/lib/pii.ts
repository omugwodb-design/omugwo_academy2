/**
 * PII (Personally Identifiable Information) Masking Utility
 * Helps protect sensitive data in logs and error reports
 */

// Fields that should be masked
const SENSITIVE_FIELDS = [
  'password',
  'token',
  'secret',
  'api_key',
  'apikey',
  'credit_card',
  'creditcard',
  'ssn',
  'social_security',
  'dob',
  'date_of_birth',
  'address',
  'phone',
  'phone_number',
  'email',
  'ip_address',
  'session_id',
  'auth_token',
  'refresh_token',
  'access_token',
  'cvv',
  'pin',
];

// Email regex for detection
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Phone number regex (basic international format)
const PHONE_REGEX = /^\+?[\d\s\-\(\)]{10,20}$/;

// Credit card regex (basic detection)
const CREDIT_CARD_REGEX = /^\d{4}[\s-]?\d{4}[\s-]?\d{4}[\s-]?\d{4}$/;

/**
 * Mask a string value
 */
export function maskString(value: string, visibleChars: number = 2): string {
  if (!value || value.length <= visibleChars * 2) {
    return '*'.repeat(value?.length || 4);
  }
  
  const start = value.slice(0, visibleChars);
  const end = value.slice(-visibleChars);
  const masked = '*'.repeat(value.length - visibleChars * 2);
  
  return `${start}${masked}${end}`;
}

/**
 * Mask an email address
 */
export function maskEmail(email: string): string {
  if (!email || !EMAIL_REGEX.test(email)) {
    return maskString(email);
  }
  
  const [localPart, domain] = email.split('@');
  const maskedLocal = maskString(localPart, 1);
  const [domainName, tld] = domain.split('.');
  const maskedDomain = maskString(domainName, 1);
  
  return `${maskedLocal}@${maskedDomain}.${tld}`;
}

/**
 * Mask a phone number
 */
export function maskPhone(phone: string): string {
  if (!phone || !PHONE_REGEX.test(phone)) {
    return maskString(phone);
  }
  
  const digits = phone.replace(/\D/g, '');
  if (digits.length < 4) return '*'.repeat(digits.length);
  
  // Show last 4 digits
  const visible = digits.slice(-4);
  const masked = '*'.repeat(digits.length - 4);
  
  return `${masked}${visible}`;
}

/**
 * Mask a credit card number
 */
export function maskCreditCard(card: string): string {
  if (!card || !CREDIT_CARD_REGEX.test(card.replace(/\s/g, ''))) {
    return maskString(card);
  }
  
  const digits = card.replace(/\D/g, '');
  // Show last 4 digits only
  return `****-****-****-${digits.slice(-4)}`;
}

/**
 * Recursively mask object properties
 */
export function maskObject<T extends Record<string, unknown>>(
  obj: T,
  customFields?: string[]
): T {
  if (!obj || typeof obj !== 'object') return obj;
  
  const fieldsToMask = [...SENSITIVE_FIELDS, ...(customFields || [])];
  const result = { ...obj } as T;
  
  for (const key of Object.keys(result)) {
    const value = result[key];
    const lowerKey = key.toLowerCase();
    
    // Check if this field should be masked
    const shouldMask = fieldsToMask.some(
      (field) => lowerKey.includes(field.toLowerCase())
    );
    
    if (shouldMask) {
      if (typeof value === 'string') {
        // Apply specific masking based on content type
        if (EMAIL_REGEX.test(value)) {
          (result as Record<string, unknown>)[key] = maskEmail(value);
        } else if (PHONE_REGEX.test(value)) {
          (result as Record<string, unknown>)[key] = maskPhone(value);
        } else if (CREDIT_CARD_REGEX.test(value.replace(/\s/g, ''))) {
          (result as Record<string, unknown>)[key] = maskCreditCard(value);
        } else {
          (result as Record<string, unknown>)[key] = maskString(value);
        }
      } else if (value !== null && typeof value === 'object') {
        // Recursively mask nested objects
        (result as Record<string, unknown>)[key] = maskObject(
          value as Record<string, unknown>
        );
      }
    } else if (value !== null && typeof value === 'object') {
      // Recursively process non-sensitive nested objects
      (result as Record<string, unknown>)[key] = maskObject(
        value as Record<string, unknown>
      );
    }
  }
  
  return result;
}

/**
 * Mask URL query parameters that might contain sensitive data
 */
export function maskUrl(url: string): string {
  try {
    const urlObj = new URL(url);
    const sensitiveParams = ['token', 'key', 'secret', 'password', 'auth'];
    
    for (const param of sensitiveParams) {
      if (urlObj.searchParams.has(param)) {
        const value = urlObj.searchParams.get(param) || '';
        urlObj.searchParams.set(param, maskString(value, 0));
      }
    }
    
    return urlObj.toString();
  } catch {
    // If URL parsing fails, just return the original
    return url;
  }
}

/**
 * Sanitize error for safe logging
 */
export function sanitizeError(error: Error): { name: string; message: string; stack?: string } {
  return {
    name: error.name,
    message: maskString(error.message, 20),
    stack: error.stack
      ?.split('\n')
      .map((line) => maskUrl(line))
      .join('\n'),
  };
}

/**
 * Create a masked version of user data for logging
 */
export function maskUserData(user: {
  id?: string;
  email?: string;
  phone?: string;
  name?: string;
  [key: string]: unknown;
}): Record<string, unknown> {
  return maskObject({
    ...user,
    email: user.email ? maskEmail(user.email) : undefined,
    phone: user.phone ? maskPhone(user.phone) : undefined,
    name: user.name ? maskString(user.name, 2) : undefined,
  });
}

/**
 * Deep clone and mask any data structure
 */
export function deepMask<T>(data: T, customFields?: string[]): T {
  if (typeof data !== 'object' || data === null) {
    return data;
  }
  
  if (Array.isArray(data)) {
    return data.map((item) => deepMask(item, customFields)) as T;
  }
  
  return maskObject(data as Record<string, unknown>, customFields) as T;
}

/**
 * Mask function - applies appropriate masking based on value type
 */
export function mask(value: string, type?: 'email' | 'phone' | 'card' | 'default'): string {
  switch (type) {
    case 'email':
      return maskEmail(value);
    case 'phone':
      return maskPhone(value);
    case 'card':
      return maskCreditCard(value);
    default:
      return maskString(value);
  }
}

/**
 * PII Masker class for advanced use cases
 */
export class PIIMasker {
  private customFields: string[] = [];
  private maskedCache = new Map<string, string>();

  constructor(customFields?: string[]) {
    if (customFields) {
      this.customFields = customFields;
    }
  }

  addCustomField(field: string): void {
    this.customFields.push(field.toLowerCase());
  }

  mask(value: string, type?: 'email' | 'phone' | 'card'): string {
    const cacheKey = `${value}-${type}`;
    if (this.maskedCache.has(cacheKey)) {
      return this.maskedCache.get(cacheKey)!;
    }

    let result: string;
    switch (type) {
      case 'email':
        result = maskEmail(value);
        break;
      case 'phone':
        result = maskPhone(value);
        break;
      case 'card':
        result = maskCreditCard(value);
        break;
      default:
        result = maskString(value);
    }

    // Cache result (limit cache size)
    if (this.maskedCache.size > 1000) {
      this.maskedCache.clear();
    }
    this.maskedCache.set(cacheKey, result);

    return result;
  }

  maskObject<T extends Record<string, unknown>>(obj: T): T {
    return maskObject(obj, this.customFields);
  }
}

// Export default singleton instance
export const piiMasker = new PIIMasker();

export default {
  maskString,
  maskEmail,
  maskPhone,
  maskCreditCard,
  maskObject,
  maskUrl,
  sanitizeError,
  maskUserData,
  deepMask,
  mask,
  PIIMasker,
  piiMasker,
};
