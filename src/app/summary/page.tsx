'use client';

import { BarChart, Heart, Salad, ShoppingCart } from 'lucide-react';

export default function Summary() {
    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', paddingBottom: '80px' }}>
            <header>
                <h1>今週の振り返り</h1>
                <p style={{ color: '#636e72', fontSize: '0.9rem' }}>2月15日 〜 2月21日</p>
            </header>

            {/* 貢献度サマリー */}
            <section style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '16px'
            }}>
                <div style={{ background: 'white', padding: '20px', borderRadius: '16px', textAlign: 'center', boxShadow: 'var(--shadow)' }}>
                    <div style={{ color: 'var(--primary)', fontWeight: 'bold', fontSize: '1.2rem' }}>パパ</div>
                    <div style={{ fontSize: '0.8rem', color: '#636e72' }}>貢献度</div>
                    <div style={{ marginTop: '10px', fontSize: '1.5rem', fontWeight: 'bold' }}>65%</div>
                </div>
                <div style={{ background: 'white', padding: '20px', borderRadius: '16px', textAlign: 'center', boxShadow: 'var(--shadow)' }}>
                    <div style={{ color: 'var(--secondary)', fontWeight: 'bold', fontSize: '1.2rem' }}>ママ</div>
                    <div style={{ fontSize: '0.8rem', color: '#636e72' }}>貢献度</div>
                    <div style={{ marginTop: '10px', fontSize: '1.5rem', fontWeight: 'bold' }}>35%</div>
                </div>
            </section>

            {/* アクティビティログ */}
            <section>
                <h2 style={{ fontSize: '1.1rem', marginBottom: '12px' }}>最近のアクティビティ</h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    {[
                        { icon: ShoppingCart, text: 'パパが食材を3つ購入しました', time: '2時間前', color: '#74b9ff' },
                        { icon: Salad, text: 'ママが献立を決定しました', time: '昨日', color: '#55efc4' },
                        { icon: Heart, text: 'パパが料理を担当しました', time: '昨日', color: '#ff7675' },
                    ].map((log, i) => (
                        <div key={i} style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '12px',
                            background: 'white',
                            padding: '12px 16px',
                            borderRadius: '12px',
                            borderLeft: `4px solid ${log.color}`
                        }}>
                            <log.icon size={18} color={log.color} />
                            <div style={{ flex: 1 }}>
                                <div style={{ fontSize: '0.9rem' }}>{log.text}</div>
                                <div style={{ fontSize: '0.7rem', color: '#b2bec3' }}>{log.time}</div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            <div style={{
                background: 'linear-gradient(to right, #ff7675, #74b9ff)',
                padding: '20px',
                borderRadius: '16px',
                color: 'white',
                textAlign: 'center'
            }}>
                <p style={{ fontWeight: 'bold' }}>今週もお疲れ様でした！</p>
                <p style={{ fontSize: '0.8rem', opacity: 0.9 }}>来週も協力して頑張りましょう ✨</p>
            </div>
        </div>
    );
}
