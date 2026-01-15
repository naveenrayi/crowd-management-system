import React from 'react';

const StatCard = ({ title, value, subtext, icon: Icon, trend }) => {
    return (
        <div style={{
            background: 'var(--bg-card)',
            padding: '1.5rem',
            borderRadius: 'var(--radius-lg)',
            border: '1px solid var(--border)',
            display: 'flex',
            flexDirection: 'column',
        }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                <span style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>{title}</span>
                {Icon && <Icon size={20} color="var(--primary)" />}
            </div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.75rem' }}>
                <h3 style={{ fontSize: '1.75rem', fontWeight: 700, margin: 0 }}>{value}</h3>
                {trend && (
                    <span style={{
                        color: trend > 0 ? 'var(--success)' : 'var(--danger)',
                        fontSize: '0.875rem',
                        fontWeight: 500
                    }}>
                        {trend > 0 ? '+' : ''}{trend}%
                    </span>
                )}
            </div>
            {subtext && <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>{subtext}</span>}
        </div>
    );
};

export default StatCard;
