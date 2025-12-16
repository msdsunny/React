# Redux Learning Path Walkthrough

I have set up a structured learning path for you to master Redux, starting from the basics.

## Step 1: Core Redux (The Basics)

First, understand how Redux works under the hood without any "magic" or React.

1.  Open
    
    src/learning/1-core-redux.js  and read the code.
2.  Run the script:
    
    node  src/learning/1-core-redux.js
    
3.  **Key Takeaways**:
    -   `createStore`  holds the state.
    -   `reducer`  is a function with a  `switch`  statement.
    -   `dispatch`  sends actions to the reducer.
    -   State is immutable (we return new objects, never modify  `state`  directly).

## Step 2: Redux Toolkit (The Modern Way)

Now, see how Redux Toolkit simplifies the code.

1.  Open
    
    src/learning/2-redux-toolkit.js  and compare it with step 1.
2.  Run the script:
    
    node  src/learning/2-redux-toolkit.js
    
3.  **Key Takeaways**:
    -   `createSlice`  handles actions and reducers together.
    -   You can write "mutating" logic (e.g.,  `state.value += 1`) because Toolkit uses Immer.
    -   `configureStore`  sets up the store automatically.

## Step 3: React Redux (The Integration)

Finally, see how to connect Redux to a React UI.

1.  Run the app:
    
    npm  run  dev
    
2.  **Modern vs Legacy**:
    -   **Modern (**
        
        Counter.jsx): Uses  `useSelector`  and  `useDispatch`  hooks. This is the recommended way.
    -   **Legacy (**
        
        LegacyCounter.jsx): Uses  `connect`,
        
        mapStateToProps, and  `mapDispatchToProps`. This is the older way, often found in existing codebases.
3.  **Key Concepts**:
    -   `<Provider>`  (in
        
        main.jsx): Makes the Redux store available to the entire app.
    -   `useSelector`: "Selects" data from the store.
    -   `useDispatch`: "Dispatches" actions to change the store.

## Why do both counters update?

You might notice that clicking "+" in one counter updates the other one too.  **This is a feature, not a bug!**

-   **Single Source of Truth**: Redux keeps the state in  _one_  place (the Store).
-   **Subscriptions**: Both components "subscribe" to the  _same_  `state.counter.value`.
-   **Sync**: When the state changes,  _every_  component using that state updates automatically.

This is why Redux is powerful for sharing data across different parts of your app.

## Step 4: Redux Thunk (Async Logic)

I have created a  **separate feature**  for async logic to keep the basic counter simple.

-   **Component**:
    
    src/features/asyncCounter/AsyncCounter.jsx
-   **Slice**:
    
    src/features/asyncCounter/asyncCounterSlice.js

This demonstrates how to handle asynchronous operations (like API calls) in Redux.

1.  **The Problem**: Reducers must be synchronous and pure. You can't do  `setTimeout`  or  `fetch`  inside a reducer.
2.  **The Solution (Thunk)**: A "Thunk" is a function that wraps an expression to delay its evaluation. In Redux, it's an action creator that returns a function instead of an object.
3.  **Implementation**:
    -   `createAsyncThunk`: Creates an async action.
    -   extraReducers: Handles the lifecycle of the async action (`pending`,  `fulfilled`,  `rejected`).
    -   **Try it**: Click "Add Async" in the  **Async Counter**  section. You'll see "Loading..." for 1 second (simulating an API call) before the count updates.
