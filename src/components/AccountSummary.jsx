import React, { useEffect, useState } from 'react';
import endPoints from '../app/api';
import TitleHead from './TitleHead';

const DATA_KEYS = [
    { name: "Account Num.", key: "id", fixed: -1 },
    { name: "Balance", key: "balance", fixed: -1 },
    { name: "NAV", key: "NAV", fixed: -1 },
    { name: "Open Trades", key: "openTradeCount", fixed: -1 },
    { name: "Unrealized PL", key: "unrealizedPL", fixed: -1 },
    { name: "Closeout %", key: "marginCloseoutPercent", fixed: -1 },
    { name: "Last Trans. ID", key: "lastTransactionID", fixed: -1 },
]

function AccountSummary() {

    const [account, setAccount] = useState(null);
    const [error, setError] = useState(false);

    useEffect(() => {
        loadAccount();
    }, [])

    const loadAccount = async () => {
        try {
            const data = await endPoints.account();
            if (data) setAccount(data);
        } catch (err) {
            console.warn('Account data unavailable:', err.message);
            setError(true);
        }
    }

    return (
        <div>
            <TitleHead title="Account Summary" />
            {
                account && <div className='segment'>
                    {
                        DATA_KEYS.map(item => {
                            return <div key={item.key} className="account-row">
                                <div className='bold header'>{item.name}</div>
                                <div>{account[item.key]}</div>
                            </div>
                        })
                    }
                </div>
            }
            {
                !account && (
                    <div className='segment'>
                        <p style={{ color: '#888', fontStyle: 'italic' }}>
                            {error
                                ? 'Backend unavailable — account data cannot be loaded right now.'
                                : 'Loading account data...'}
                        </p>
                    </div>
                )
            }
        </div>
    )
}

export default AccountSummary