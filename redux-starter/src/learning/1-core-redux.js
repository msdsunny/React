import { createStore } from 'redux';

console.log('--- 1. Core Redux Learning Script ---');

// 1. Define Initial State
const initialState = {
    value: 0,
};

// 2. Define Reducer
// The reducer is a pure function that takes the previous state and an action,
// and returns the next state.
function counterReducer(state = initialState, action) {
    switch (action.type) {
        case 'counter/increment':
            return { ...state, value: state.value + 1 };
        case 'counter/decrement':
            return { ...state, value: state.value - 1 };
        case 'counter/incrementByAmount':
            return { ...state, value: state.value + action.payload };
        default:
            return state;
    }
}

// 3. Create Store
const store = createStore(counterReducer);

// 4. Subscribe to State Changes
store.subscribe(() => {
    console.log('State updated:', store.getState());
});

// 5. Dispatch Actions
console.log('Dispatching increment...');
store.dispatch({ type: 'counter/increment' });

console.log('Dispatching increment...');
store.dispatch({ type: 'counter/increment' });

console.log('Dispatching decrement...');
store.dispatch({ type: 'counter/decrement' });

console.log('Dispatching incrementByAmount (5)...');
store.dispatch({ type: 'counter/incrementByAmount', payload: 5 });

console.log('--- End of Script ---');
