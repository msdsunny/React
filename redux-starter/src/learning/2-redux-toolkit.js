import { configureStore, createSlice } from '@reduxjs/toolkit';

console.log('--- 2. Redux Toolkit Learning Script ---');

// 1. Define Slice (State + Reducers + Actions)
// createSlice automatically generates action creators and action types.
const counterSlice = createSlice({
    name: 'counter',
    initialState: {
        value: 0,
    },
    reducers: {
        increment: (state) => {
            // Redux Toolkit uses Immer, so we can "mutate" the state directly.
            state.value += 1;
        },
        decrement: (state) => {
            state.value -= 1;
        },
        incrementByAmount: (state, action) => {
            state.value += action.payload;
        },
    },
});

// Extract action creators
const { increment, decrement, incrementByAmount } = counterSlice.actions;

// 2. Create Store
// configureStore automatically sets up the store with good defaults.
const store = configureStore({
    reducer: {
        counter: counterSlice.reducer,
    },
});

// 3. Subscribe to State Changes
store.subscribe(() => {
    console.log('State updated:', store.getState());
});

// 4. Dispatch Actions
console.log('Dispatching increment...');
store.dispatch(increment());

console.log('Dispatching increment...');
store.dispatch(increment());

console.log('Dispatching decrement...');
store.dispatch(decrement());

console.log('Dispatching incrementByAmount (5)...');
store.dispatch(incrementByAmount(5));

console.log('--- End of Script ---');
