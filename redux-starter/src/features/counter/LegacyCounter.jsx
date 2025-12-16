import React, { Component } from 'react';
import { connect } from 'react-redux';
import { increment, decrement, incrementByAmount } from './counterSlice';

// Before Hooks (React < 16.8), we used Class Components and the 'connect' HOC.
class LegacyCounter extends Component {
    constructor(props) {
        super(props);
        this.state = {
            incrementAmount: '2',
        };
    }

    render() {
        // Props are injected by 'connect' below
        const { count, increment, decrement, incrementByAmount } = this.props;
        const { incrementAmount } = this.state;
        const incrementValue = Number(incrementAmount) || 0;

        return (
            <div className="counter-container" style={{ marginTop: '40px', borderTop: '1px solid #444', paddingTop: '20px' }}>
                <h3>Legacy Counter (Class + connect)</h3>
                <div className="row">
                    <button
                        className="button"
                        aria-label="Decrement value"
                        onClick={decrement}
                    >
                        -
                    </button>
                    <span className="value">{count}</span>
                    <button
                        className="button"
                        aria-label="Increment value"
                        onClick={increment}
                    >
                        +
                    </button>
                </div>
                <div className="row">
                    <input
                        className="textbox"
                        aria-label="Set increment amount"
                        value={incrementAmount}
                        onChange={(e) => this.setState({ incrementAmount: e.target.value })}
                    />
                    <button
                        className="button"
                        onClick={() => incrementByAmount(incrementValue)}
                    >
                        Add Amount
                    </button>
                </div>
            </div>
        );
    }
}

// 1. mapStateToProps: Selects parts of the state to pass as props
const mapStateToProps = (state) => ({
    count: state.counter.value,
});

// 2. mapDispatchToProps: Maps action creators to props
const mapDispatchToProps = {
    increment,
    decrement,
    incrementByAmount,
};

// 3. Connect: Wires it all together
export default connect(mapStateToProps, mapDispatchToProps)(LegacyCounter);
