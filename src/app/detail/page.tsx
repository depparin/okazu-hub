'use client';

import { useState } from 'react';
import { ThumbsUp, ThumbsDown, CheckCircle } from 'lucide-react';

const MOCK_CANDIDATES = [
    { id: '1', title: 'ハンバーグ', ingredients: ['合挽肉', '玉ねぎ', 'パン粉'] },
    { id: '2', title: '鮭の塩焼き', ingredients: ['鮭', '大根'] },
];

export default function Detail() {
    const [votes, setVotes] = useState<Record<string, boolean | null>>({});

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', paddingBottom: '80px' }}>
            <header>
                <span style={{ fontSize: '0.8rem', color: 'var(--primary)', fontWeight: 'bold' }}>2026年2月21日(土) の相談</span>
                <h1 style={{ fontSize: '1.5rem' }}>どっちがいい？</h1>
            </header>

            {MOCK_CANDIDATES.map((menu) => (
                <div key={menu.id} style={{
                    background: 'white',
                    padding: '20px',
                    borderRadius: 'var(--border-radius)',
                    boxShadow: 'var(--shadow)',
                    border: votes[menu.id] === true ? '2px solid var(--primary)' : '1px solid #eee'
                }}>
                    <h3 style={{ marginBottom: '10px' }}>{menu.title}</h3>
                    <div style={{ display: 'flex', gap: '8px', marginBottom: '15px' }}>
                        {menu.ingredients.map(ing => (
                            <span key={ing} style={{ fontSize: '0.7rem', background: '#f1f2f6', padding: '2px 8px', borderRadius: '4px' }}>{ing}</span>
                        ))}
                    </div>

                    <div style={{ display: 'flex', gap: '10px' }}>
                        <button
                            onClick={() => setVotes({ ...votes, [menu.id]: true })}
                            style={{
                                flex: 1,
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                gap: '8px',
                                background: votes[menu.id] === true ? 'var(--primary)' : '#f1f2f6',
                                color: votes[menu.id] === true ? 'white' : '#2d3436'
                            }}>
                            <ThumbsUp size={18} /> OK
                        </button>
                        <button
                            onClick={() => setVotes({ ...votes, [menu.id]: false })}
                            style={{
                                flex: 1,
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                gap: '8px',
                                background: votes[menu.id] === false ? '#636e72' : '#f1f2f6',
                                color: votes[menu.id] === false ? 'white' : '#2d3436'
                            }}>
                            <ThumbsDown size={18} /> NG
                        </button>
                    </div>
                </div>
            ))}

            <button style={{
                marginTop: '10px',
                padding: '16px',
                background: 'var(--primary-dark)',
                color: 'white',
                fontWeight: 'bold',
                fontSize: '1rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '10px'
            }}>
                <CheckCircle size={20} /> これで決定する
            </button>
        </div>
    );
}
