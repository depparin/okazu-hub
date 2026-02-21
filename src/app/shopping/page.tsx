'use client';

import { useState } from 'react';
import { ShoppingBag, CheckCircle2, Circle } from 'lucide-react';

const MOCK_ITEMS = [
    { id: '1', name: '合挽肉', isBought: false },
    { id: '2', name: 'たまねぎ', isBought: true },
    { id: '3', name: 'キャベツ', isBought: false },
];

export default function Shopping() {
    const [items, setItems] = useState(MOCK_ITEMS);

    const toggleItem = (id: string) => {
        setItems(items.map(item => item.id === id ? { ...item, isBought: !item.isBought } : item));
    };

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', paddingBottom: '80px' }}>
            <header>
                <h1 style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <ShoppingBag color="var(--primary)" /> 買い物リスト
                </h1>
            </header>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {items.map((item) => (
                    <div
                        key={item.id}
                        onClick={() => toggleItem(item.id)}
                        style={{
                            background: 'white',
                            padding: '16px',
                            borderRadius: '12px',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '12px',
                            boxShadow: 'var(--shadow)',
                            opacity: item.isBought ? 0.6 : 1,
                            transition: 'opacity 0.2s'
                        }}>
                        {item.isBought ? <CheckCircle2 color="var(--accent)" /> : <Circle color="#ddd" />}
                        <span style={{
                            fontSize: '1rem',
                            textDecoration: item.isBought ? 'line-through' : 'none'
                        }}>
                            {item.name}
                        </span>
                    </div>
                ))}
            </div>

            {items.every(i => i.isBought) && (
                <div style={{
                    textAlign: 'center',
                    padding: '40px 20px',
                    background: '#f1f2f6',
                    borderRadius: '12px',
                    color: '#636e72'
                }}>
                    🎉 すべての買い物が完了しました！
                </div>
            )}
        </div>
    );
}
