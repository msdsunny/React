import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { decrement, increment, incrementByAmount } from './counterSlice';

export function Counter() {
    // useSelector: The modern way to extract data from the Redux store state.
    // It subscribes to the store and re-renders the component whenever the selected value changes.
    const count = useSelector((state) => state.counter.value);

    // useDispatch: Returns the dispatch function from the Redux store.
    // We use this to dispatch actions (like increment, decrement) to trigger state changes.
    const dispatch = useDispatch();
    const [incrementAmount, setIncrementAmount] = useState('2');

    const incrementValue = Number(incrementAmount) || 0;

    return (
        <div className="counter-container">
            <div className="row">
                <button
                    className="button"
                    aria-label="Decrement value"
                    onClick={() => dispatch(decrement())}
                >
                    -
                </button>
                <span className="value">{count}</span>
                <button
                    className="button"
                    aria-label="Increment value"
                    onClick={() => dispatch(increment())}
                >
                    +
                </button>
            </div>
            <div className="row">
                <input
                    className="textbox"
                    aria-label="Set increment amount"
                    value={incrementAmount}
                    onChange={(e) => setIncrementAmount(e.target.value)}
                />
                <button
                    className="button"
                    onClick={() => dispatch(incrementByAmount(incrementValue))}
                >
                    Add Amount
                </button>
            </div>
        </div>
    );
}
