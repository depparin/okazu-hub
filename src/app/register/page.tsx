'use client';

import { useState } from 'react';
import { Save, Plus, X } from 'lucide-react';

export default function Register() {
    const [ingredients, setIngredients] = useState(['']);

    const addIngredient = () => setIngredients([...ingredients, '']);
    const removeIngredient = (idx: number) => setIngredients(ingredients.filter((_, i) => i !== idx));

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', paddingBottom: '80px' }}>
            <h1>献立案を登録</h1>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label style={{ fontSize: '0.9rem', fontWeight: 'bold' }}>メニュー名</label>
                <input
                    placeholder="例: 肉じゃが"
                    style={{ padding: '12px', borderRadius: '8px', border: '1px solid #ddd' }}
                />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label style={{ fontSize: '0.9rem', fontWeight: 'bold' }}>買い物リスト（食材）</label>
                {ingredients.map((ing, i) => (
                    <div key={i} style={{ display: 'flex', gap: '8px' }}>
                        <input
                            value={ing}
                            onChange={(e) => {
                                const newIngs = [...ingredients];
                                newIngs[i] = e.target.value;
                                setIngredients(newIngs);
                            }}
                            placeholder="例: じゃがいも"
                            style={{ flex: 1, padding: '10px', borderRadius: '8px', border: '1px solid #ddd' }}
                        />
                        <button onClick={() => removeIngredient(i)} style={{ background: '#eee' }}><X size={16} /></button>
                    </div>
                ))}
                <button
                    onClick={addIngredient}
                    style={{ background: 'var(--secondary)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px' }}>
                    <Plus size={16} /> 食材を追加
                </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label style={{ fontSize: '0.9rem', fontWeight: 'bold' }}>参照URL (任意)</label>
                <input
                    placeholder="https://..."
                    style={{ padding: '12px', borderRadius: '8px', border: '1px solid #ddd' }}
                />
            </div>

            <button style={{
                marginTop: '20px',
                padding: '16px',
                background: 'var(--primary)',
                color: 'white',
                fontWeight: 'bold',
                fontSize: '1rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '10px'
            }}>
                <Save size={20} /> 案を保存する
            </button>
        </div>
    );
}
