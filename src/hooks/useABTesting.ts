import { useState, useEffect, useCallback } from 'react';
import { supabase } from '../lib/supabase';
import { useAuthStore } from '../stores/authStore';

export interface ABTestVariant {
  id: string;
  test_id: string;
  name: string;
  content: Record<string, any>;
  traffic_percentage: number;
  conversions: number;
  views: number;
}

export interface ABTest {
  id: string;
  page_id: string;
  name: string;
  status: 'draft' | 'running' | 'paused' | 'completed';
  goal: 'conversion' | 'engagement' | 'time_on_page';
  start_date: string;
  end_date: string | null;
  variants: ABTestVariant[];
  winner_variant_id: string | null;
}

export function useABTesting(pageId?: string) {
  const { user } = useAuthStore();
  const [tests, setTests] = useState<ABTest[]>([]);
  const [currentVariant, setCurrentVariant] = useState<ABTestVariant | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  // Fetch A/B tests for a page
  const fetchTests = useCallback(async () => {
    if (!pageId) return;

    setIsLoading(true);
    try {
      const { data, error } = await supabase
        .from('page_ab_tests')
        .select(`
          *,
          variants:ab_test_variants(*)
        `)
        .eq('page_id', pageId)
        .order('created_at', { ascending: false });

      if (error) throw error;

      setTests(data || []);
    } catch (err) {
      console.error('Error fetching A/B tests:', err);
    } finally {
      setIsLoading(false);
    }
  }, [pageId]);

  // Get variant for visitor (random assignment based on traffic percentage)
  const getVariantForVisitor = useCallback(async (testId: string): Promise<ABTestVariant | null> => {
    try {
      // Check for existing assignment in localStorage
      const storageKey = `ab_test_${testId}`;
      const existingVariant = localStorage.getItem(storageKey);
      
      if (existingVariant) {
        return JSON.parse(existingVariant);
      }

      // Fetch test variants
      const { data: variants, error } = await supabase
        .from('ab_test_variants')
        .select('*')
        .eq('test_id', testId);

      if (error || !variants?.length) return null;

      // Random assignment based on traffic percentage
      const random = Math.random() * 100;
      let cumulativePercentage = 0;
      
      for (const variant of variants) {
        cumulativePercentage += variant.traffic_percentage;
        if (random <= cumulativePercentage) {
          // Store assignment
          localStorage.setItem(storageKey, JSON.stringify(variant));
          
          // Track view
          await supabase.rpc('track_ab_test_view', {
            variant_id: variant.id,
          });
          
          return variant;
        }
      }

      return variants[0]; // Fallback to first variant
    } catch (err) {
      console.error('Error getting variant:', err);
      return null;
    }
  }, []);

  // Track conversion
  const trackConversion = useCallback(async (testId: string, variantId: string) => {
    try {
      await supabase.rpc('track_ab_test_conversion', {
        variant_id: variantId,
      });
    } catch (err) {
      console.error('Error tracking conversion:', err);
    }
  }, []);

  // Create new A/B test
  const createTest = useCallback(async (
    name: string,
    goal: 'conversion' | 'engagement' | 'time_on_page',
    variants: { name: string; content: Record<string, any>; traffic_percentage: number }[]
  ): Promise<string | null> => {
    if (!user || !pageId) return null;

    try {
      // Create test
      const { data: test, error: testError } = await supabase
        .from('page_ab_tests')
        .insert({
          page_id: pageId,
          name,
          goal,
          status: 'draft',
          start_date: new Date().toISOString(),
        })
        .select('id, page_id, name, goal, status, start_date, created_at')
        .single();

      if (testError) throw testError;

      // Create variants
      const { error: variantError } = await supabase
        .from('ab_test_variants')
        .insert(
          variants.map(v => ({
            test_id: test.id,
            name: v.name,
            content: v.content,
            traffic_percentage: v.traffic_percentage,
            conversions: 0,
            views: 0,
          }))
        );

      if (variantError) throw variantError;

      await fetchTests();
      return test.id;
    } catch (err) {
      console.error('Error creating A/B test:', err);
      return null;
    }
  }, [user, pageId, fetchTests]);

  // Start/pause/complete test
  const updateTestStatus = useCallback(async (
    testId: string,
    status: 'running' | 'paused' | 'completed'
  ) => {
    try {
      const updates: any = { status };
      
      if (status === 'completed') {
        // Determine winner based on conversion rate
        const test = tests.find(t => t.id === testId);
        if (test?.variants.length) {
          const winner = test.variants.reduce((best, variant) => {
            const bestRate = best.views > 0 ? best.conversions / best.views : 0;
            const variantRate = variant.views > 0 ? variant.conversions / variant.views : 0;
            return variantRate > bestRate ? variant : best;
          });
          updates.winner_variant_id = winner.id;
          updates.end_date = new Date().toISOString();
        }
      }

      await supabase
        .from('page_ab_tests')
        .update(updates)
        .eq('id', testId);

      await fetchTests();
    } catch (err) {
      console.error('Error updating test status:', err);
    }
  }, [tests, fetchTests]);

  useEffect(() => {
    fetchTests();
  }, [fetchTests]);

  return {
    tests,
    currentVariant,
    isLoading,
    fetchTests,
    getVariantForVisitor,
    trackConversion,
    createTest,
    updateTestStatus,
  };
}
