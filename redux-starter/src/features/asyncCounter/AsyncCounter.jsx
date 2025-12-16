import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { incrementAsync } from './asyncCounterSlice';

export function AsyncCounter() {
    const count = useSelector((state) => state.asyncCounter.value);
    const status = useSelector((state) => state.asyncCounter.status);
    const dispatch = useDispatch();
    const [incrementAmount, setIncrementAmount] = useState('2');

    const incrementValue = Number(incrementAmount) || 0;

    return (
        <div className="counter-container" style={{ marginTop: '40px', borderTop: '1px solid #444', paddingTop: '20px' }}>
            <h3>Async Counter (Thunk Demo)</h3>
            <div className="row">
                <span className="value">{count}</span>
            </div>
            <div className="row">
                <input
                    className="textbox"
                    aria-label="Set increment amount"
                    value={incrementAmount}
                    onChange={(e) => setIncrementAmount(e.target.value)}
                />
                <button
                    className="asyncButton button"
                    disabled={status === 'loading'}
                    onClick={() => dispatch(incrementAsync(incrementValue))}
                >
                    {status === 'loading' ? 'Loading...' : 'Add Async'}
                </button>
            </div>
            <div className="row">
                <small>This simulates a 1-second API call.</small>
            </div>
        </div>
    );
}
