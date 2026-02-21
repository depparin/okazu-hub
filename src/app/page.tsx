'use client';

import { useState } from 'react';
import { ChefHat, Utensils, Package, XCircle } from 'lucide-react';

const DAYS = ['月', '火', '水', '木', '金', '土', '日'];
const TYPES = [
    { id: 'self', label: '自炊', icon: ChefHat, color: '#ff7675' },
    { id: 'out', label: '外食', icon: Utensils, color: '#74b9ff' },
    { id: 'ready', label: '惣菜', icon: Package, color: '#55efc4' },
    { id: 'none', label: 'なし', icon: XCircle, color: '#b2bec3' },
];

export default function Home() {
    const [plans, setPlans] = useState(DAYS.map(() => 'self'));

    const toggleType = (idx: number) => {
        const nextIdx = (TYPES.findIndex(t => t.id === plans[idx]) + 1) % TYPES.length;
        const newPlans = [...plans];
        newPlans[idx] = TYPES[nextIdx].id;
        setPlans(newPlans);
    };

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', paddingBottom: '80px' }}>
            <header>
                <span style={{ fontSize: '0.8rem', color: '#636e72', fontWeight: 'bold' }}>2026年2月21日(土)</span>
                <h1 style={{ fontSize: '1.8rem', marginTop: '4px' }}>おかずHUB</h1>
            </header>

            {/* 今日のカード */}
            <section style={{
                background: 'linear-gradient(135deg, var(--primary), var(--primary-dark))',
                padding: '24px',
                borderRadius: 'var(--border-radius)',
                color: 'white',
                boxShadow: '0 8px 16px rgba(255, 118, 117, 0.2)'
            }}>
                <h2 style={{ color: 'white', fontSize: '1.1rem', marginBottom: '8px', opacity: 0.9 }}>今日の夕食</h2>
                <p style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>献立を決定しましょう</p>
                <div style={{ marginTop: '16px', display: 'flex', gap: '8px' }}>
                    <span style={{ background: 'rgba(255,255,255,0.2)', padding: '4px 12px', borderRadius: '20px', fontSize: '0.8rem' }}>自炊</span>
                </div>
            </section>

            {/* 今週の予定 */}
            <section>
                <h2 style={{ fontSize: '1.2rem', marginBottom: '12px' }}>今週の運用</h2>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '8px' }}>
                    {DAYS.map((day, i) => {
                        const planType = TYPES.find(t => t.id === plans[i]);
                        const Icon = planType?.icon || XCircle;
                        return (
                            <div key={i} onClick={() => toggleType(i)} style={{
                                textAlign: 'center',
                                padding: '10px 4px',
                                background: 'white',
                                border: `2px solid ${planType?.color}`,
                                borderRadius: '8px',
                                cursor: 'pointer'
                            }}>
                                <div style={{ fontSize: '0.7rem', fontWeight: 'bold', marginBottom: '4px' }}>{day}</div>
                                <Icon size={16} color={planType?.color} />
                            </div>
                        );
                    })}
                </div>
            </section>

            {/* クイック買い物 */}
            <section>
                <h2 style={{ fontSize: '1.2rem', marginBottom: '12px' }}>直近の買い物</h2>
                <div style={{ background: '#f1f2f6', padding: '16px', borderRadius: 'var(--border-radius)', textAlign: 'center', color: '#636e72' }}>
                    明日以降の献立が決まると表示されます
                </div>
            </section>
        </div>
    );
}
