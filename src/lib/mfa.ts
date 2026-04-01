import { useState, useCallback } from 'react';
import { supabase } from '../lib/supabase';
import { logger } from '../lib/logger';
import { captureException } from '../lib/sentry';

/**
 * MFA (Multi-Factor Authentication) Service
 * Handles enrollment, verification, and management of MFA factors
 */

export type MFAFactorType = 'totp' | 'phone';

export interface MFAFactor {
  id: string;
  type: MFAFactorType;
  status: 'unverified' | 'verified';
  friendlyName: string;
  createdAt: string;
  phone?: string;
}

export interface MFAEnrollmentResult {
  success: boolean;
  factorId?: string;
  qrCode?: string;
  secret?: string;
  uri?: string;
  error?: string;
}

export interface MFAVerifyResult {
  success: boolean;
  error?: string;
}

/**
 * Enroll a new TOTP factor
 */
export async function enrollTOTPFactor(friendlyName: string): Promise<MFAEnrollmentResult> {
  try {
    const { data, error } = await supabase.auth.mfa.enroll({
      factorType: 'totp',
      friendlyName,
    });

    if (error) {
      logger.error('TOTP enrollment failed', error);
      captureException(error);
      return { success: false, error: error.message };
    }

    logger.info('TOTP factor enrolled', { factorId: data.id });

    return {
      success: true,
      factorId: data.id,
      qrCode: data.totp?.qr_code,
      secret: data.totp?.secret,
      uri: data.totp?.uri,
    };
  } catch (error) {
    const err = error instanceof Error ? error : new Error(String(error));
    logger.error('TOTP enrollment error', err);
    captureException(err);
    return { success: false, error: err.message };
  }
}

/**
 * Verify a TOTP factor after enrollment
 */
export async function verifyTOTPFactor(factorId: string, code: string): Promise<MFAVerifyResult> {
  try {
    const { data, error } = await supabase.auth.mfa.verify({
      factorId,
      code,
      challengeId: factorId, // Use factorId as challengeId for initial enrollment verification
    });

    if (error) {
      logger.error('TOTP verification failed', error);
      return { success: false, error: error.message };
    }

    logger.info('TOTP factor verified', { factorId });
    return { success: true };
  } catch (error) {
    const err = error instanceof Error ? error : new Error(String(error));
    logger.error('TOTP verification error', err);
    return { success: false, error: err.message };
  }
}

/**
 * Unenroll an MFA factor
 */
export async function unenrollFactor(factorId: string): Promise<MFAVerifyResult> {
  try {
    const { error } = await supabase.auth.mfa.unenroll({ factorId });

    if (error) {
      logger.error('MFA unenrollment failed', error);
      captureException(error);
      return { success: false, error: error.message };
    }

    logger.info('MFA factor unenrolled', { factorId });
    return { success: true };
  } catch (error) {
    const err = error instanceof Error ? error : new Error(String(error));
    logger.error('MFA unenrollment error', err);
    captureException(err);
    return { success: false, error: err.message };
  }
}

/**
 * List all MFA factors for current user
 */
export async function listFactors(): Promise<MFAFactor[]> {
  try {
    const { data, error } = await supabase.auth.mfa.listFactors();

    if (error) {
      logger.error('Failed to list MFA factors', error);
      return [];
    }

    const allFactors: MFAFactor[] = [
      ...(data.totp || []).map((f) => ({
        id: f.id,
        type: 'totp' as const,
        status: f.status as 'unverified' | 'verified',
        friendlyName: f.friendly_name || 'TOTP Authenticator',
        createdAt: f.created_at,
      })),
      ...(data.phone || []).map((f: { id: string; friendly_name?: string; status: 'verified' | 'unverified'; created_at: string; phone?: string }) => ({
        id: f.id,
        type: 'phone' as const,
        status: f.status as 'unverified' | 'verified',
        friendlyName: f.friendly_name || 'SMS Authentication',
        createdAt: f.created_at,
        phone: f.phone,
      })),
    ];

    return allFactors;
  } catch (error) {
    const err = error instanceof Error ? error : new Error(String(error));
    logger.error('List factors error', err);
    return [];
  }
}

/**
 * Check if MFA is required for current session
 */
export async function checkMFARequirement(): Promise<{
  required: boolean;
  verified: boolean;
  factors: MFAFactor[];
}> {
  try {
    const { data: { user } } = await supabase.auth.getUser();
    
    if (!user) {
      return { required: false, verified: false, factors: [] };
    }

    const factors = await listFactors();
    const verifiedFactors = factors.filter((f) => f.status === 'verified');

    // MFA is required if user has enrolled factors
    const required = verifiedFactors.length > 0;
    
    // Check if MFA has been verified in this session
    const { data: sessionData } = await supabase.auth.getSession();
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const amr = (sessionData.session as any)?.amr;
    const mfaVerified = amr?.some((method: { method: string }) => method.method === 'mfa') ?? false;

    return {
      required,
      verified: mfaVerified,
      factors,
    };
  } catch (error) {
    logger.error('MFA requirement check failed', error as Error);
    return { required: false, verified: false, factors: [] };
  }
}

/**
 * Create a challenge for MFA verification (during sign-in)
 */
export async function createMFAChallenge(factorId: string): Promise<{
  success: boolean;
  challengeId?: string;
  error?: string;
}> {
  try {
    const { data, error } = await supabase.auth.mfa.challenge({ factorId });

    if (error) {
      logger.error('MFA challenge creation failed', error);
      return { success: false, error: error.message };
    }

    return {
      success: true,
      challengeId: data.id,
    };
  } catch (error) {
    const err = error instanceof Error ? error : new Error(String(error));
    logger.error('MFA challenge error', err);
    return { success: false, error: err.message };
  }
}

/**
 * Verify MFA challenge (during sign-in)
 */
export async function verifyMFAChallenge(
  challengeId: string,
  code: string
): Promise<{
  success: boolean;
  error?: string;
}> {
  try {
    const { error } = await supabase.auth.mfa.verify({
      factorId: challengeId,
      code,
      challengeId,
    });

    if (error) {
      logger.error('MFA challenge verification failed', error);
      return { success: false, error: error.message };
    }

    logger.info('MFA challenge verified');
    return { success: true };
  } catch (error) {
    const err = error instanceof Error ? error : new Error(String(error));
    logger.error('MFA challenge verification error', err);
    return { success: false, error: err.message };
  }
}

/**
 * React hook for MFA management
 */
export function useMFA() {
  const [factors, setFactors] = useState<MFAFactor[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadFactors = useCallback(async () => {
    setLoading(true);
    setError(null);
    
    const result = await listFactors();
    setFactors(result);
    setLoading(false);
    
    return result;
  }, []);

  const enrollTOTP = useCallback(async (friendlyName: string) => {
    setLoading(true);
    setError(null);
    
    const result = await enrollTOTPFactor(friendlyName);
    
    if (result.success) {
      await loadFactors();
    } else {
      setError(result.error || 'Enrollment failed');
    }
    
    setLoading(false);
    return result;
  }, [loadFactors]);

  const verifyTOTP = useCallback(async (factorId: string, code: string) => {
    setLoading(true);
    setError(null);
    
    const result = await verifyTOTPFactor(factorId, code);
    
    if (result.success) {
      await loadFactors();
    } else {
      setError(result.error || 'Verification failed');
    }
    
    setLoading(false);
    return result;
  }, [loadFactors]);

  const unenroll = useCallback(async (factorId: string) => {
    setLoading(true);
    setError(null);
    
    const result = await unenrollFactor(factorId);
    
    if (result.success) {
      await loadFactors();
    } else {
      setError(result.error || 'Unenrollment failed');
    }
    
    setLoading(false);
    return result;
  }, [loadFactors]);

  return {
    factors,
    loading,
    error,
    loadFactors,
    enrollTOTP,
    verifyTOTP,
    unenroll,
  };
}

export default {
  enrollTOTPFactor,
  verifyTOTPFactor,
  unenrollFactor,
  listFactors,
  checkMFARequirement,
  createMFAChallenge,
  verifyMFAChallenge,
  useMFA,
};
