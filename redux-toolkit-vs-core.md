# Redux Toolkit vs Core Redux: A Cheat Sheet

This guide maps the "Old Way" (Core Redux) concepts to the "New Way" (Redux Toolkit) to help you transition.

## 1. Action Types & Naming

**The Concept**: Every action needs a unique string ID.

### 🔴 Old Way (Manual)
You had to manually define string constants to avoid typos.
```typescript
// constants.ts
export const ADD_TODO = 'todos/addTodo';
export const FETCH_REQ = 'todos/fetchTodos/pending';
```

### 🟢 Toolkit Way (Automatic)
Toolkit generates these strings for you based on the **Slice Name** + **Function Name**.
```typescript
// todoSlice.ts
const todoSlice = createSlice({
  name: 'todos', // <--- Slice Name
  reducers: {
    addTodo: ... // <--- Function Name
  }
});
// Result: 'todos/addTodo' is generated automatically.
```

---

## 2. Action Creators

**The Concept**: Functions that return the action object `{ type, payload }`.

### 🔴 Old Way (Manual)
You wrote a function for every single action.
```typescript
// actions.ts
export const addTodo = (text) => ({
  type: ADD_TODO,
  payload: text
});
```

### 🟢 Toolkit Way (Automatic)
Toolkit **auto-generates** the creator function for you when you define a reducer case.
```typescript
// You just write the reducer logic:
const todoSlice = createSlice({
  reducers: {
    addTodo: (state, action) => { ... }
  }
});

// Toolkit gives you the creator for free:
export const { addTodo } = todoSlice.actions;

// Usage: dispatch(addTodo('Buy Milk'))
```

---

## 3. Async Logic (Thunks)

**The Concept**: Handling side effects (API calls) which have 3 states: Start, Success, Fail.

### 🔴 Old Way (Manual Thunk)
You manually dispatched 3 different actions.
```typescript
const fetchTodos = () => async (dispatch) => {
  // 1. Start
  dispatch({ type: 'todos/fetch/pending' });
  try {
    const data = await api.get('/todos');
    // 2. Success
    dispatch({ type: 'todos/fetch/fulfilled', payload: data });
  } catch (err) {
    // 3. Fail
    dispatch({ type: 'todos/fetch/rejected', error: err });
  }
};
```

### 🟢 Toolkit Way (createAsyncThunk)
You just write the **Async Logic**. Toolkit handles the dispatching of lifecycle actions for you.
```typescript
const fetchTodos = createAsyncThunk(
  'todos/fetchTodos', // <--- The Action Type Prefix
  async () => {
    const response = await api.get('/todos');
    return response.data; // <--- The Payload
  }
);
// Toolkit automatically dispatches:
// 1. todos/fetchTodos/pending
// 2. todos/fetchTodos/fulfilled
// 3. todos/fetchTodos/rejected
```

---

## 4. Reducers

**The Concept**: Updating state based on actions.

### 🔴 Old Way (Switch Statement)
- ⚠️ You had to be careful **not to mutate** state.
- ⚠️ You had to write a giant `switch` statement.
```typescript
function todoReducer(state = [], action) {
  switch (action.type) {
    case 'todos/addTodo':
      // MUST return new object (Immutability)
      return [...state, action.payload];
    
    case 'todos/fetch/fulfilled':
         return action.payload;

    default:
      return state;
  }
}
```

### 🟢 Toolkit Way (createSlice)
- ✅ You can "mutate" state (thanks to Immer).
- ✅ Logic is split into `reducers` (own actions) and `extraReducers` (thunks/others).

```typescript
const todoSlice = createSlice({
  name: 'todos',
  initialState: [],
  
  // 1. For actions WE created in this slice
  reducers: {
    addTodo: (state, action) => {
      // "Mutating" style is allowed!
      state.push(action.payload); 
    }
  },

  // 2. For actions created ELSEWHERE (like Thunks)
  extraReducers: (builder) => {
    builder.addCase(fetchTodos.fulfilled, (state, action) => {
       return action.payload;
    });
  }
});
```

## Summary Table

| Feature | Core Redux (Old) | Redux Toolkit (New) |
| :--- | :--- | :--- |
| **Boilerplate** | High (Constants + Creators + Switch) | Low (Single Slice file) |
| **Immutability** | Manual (Risk of bugs) | Automatic (Immer) |
| **Async** | Manual Dispatching | `createAsyncThunk` handles lifecycle |
| **Setup** | Manual `createStore`, middleware setup | `configureStore` (defaults included) |
