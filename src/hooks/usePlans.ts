'use client';

import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';

export function usePlans() {
    const [plans, setPlans] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchPlans() {
            // 本来は Supabase から取得
            // const { data } = await supabase.from('dinner_plans').select('*');
            // setPlans(data || []);

            // 現時点ではモックデータを返す（環境変数が設定されるまで）
            setPlans(['self', 'self', 'self', 'out', 'self', 'ready', 'none']);
            setLoading(false);
        }
        fetchPlans();
    }, []);

    const updatePlan = async (index: number, type: string) => {
        const newPlans = [...plans];
        newPlans[index] = type;
        setPlans(newPlans);

        // Supabaseへの保存ロジック（環境変数設定後に有効化）
        // await supabase.from('dinner_plans').upsert({ ... });
    };

    return { plans, loading, updatePlan };
}
