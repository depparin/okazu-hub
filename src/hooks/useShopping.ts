'use client';

import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';

export function useShopping() {
    const [items, setItems] = useState<any[]>([]);

    useEffect(() => {
        // モックデータ
        setItems([
            { id: '1', name: '合挽肉', isBought: false },
            { id: '2', name: 'たまねぎ', isBought: true },
            { id: '3', name: 'キャベツ', isBought: false },
        ]);
    }, []);

    const toggleItem = async (id: string) => {
        setItems(prev => prev.map(item =>
            item.id === id ? { ...item, isBought: !item.isBought } : item
        ));
        // await supabase.from('shopping_items').update({ is_bought: !current }).eq('id', id);
    };

    return { items, toggleItem };
}
