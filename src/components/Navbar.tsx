'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Calendar, PlusSquare, ShoppingCart, BarChart2 } from 'lucide-react';

export default function Navbar() {
    const pathname = usePathname();

    const navItems = [
        { name: 'ホーム', href: '/', icon: Home },
        { name: '詳細', href: '/detail', icon: Calendar },
        { name: '登録', href: '/register', icon: PlusSquare },
        { name: '買い物', href: '/shopping', icon: ShoppingCart },
        { name: '振り返り', href: '/summary', icon: BarChart2 },
    ];

    return (
        <nav style={{
            position: 'fixed',
            bottom: 0,
            left: '50%',
            transform: 'translateX(-50%)',
            width: '100%',
            maxWidth: '500px',
            background: 'white',
            padding: '12px 0',
            display: 'flex',
            justifyContent: 'space-around',
            boxShadow: '0 -4px 10px rgba(0,0,0,0.05)',
            borderTop: '1px solid #eee',
            zIndex: 1000,
        }}>
            {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = pathname === item.href;
                return (
                    <Link key={item.href} href={item.href} style={{
                        textDecoration: 'none',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: '4px',
                        color: isActive ? 'var(--primary)' : '#b2bec3',
                        transition: 'color 0.2s'
                    }}>
                        <Icon size={20} />
                        <span style={{ fontSize: '0.65rem' }}>{item.name}</span>
                    </Link>
                );
            })}
        </nav>
    );
}
