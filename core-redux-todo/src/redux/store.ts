import { createStore } from 'redux';
import todoReducer from './reducers';

// createStore is deprecated in favor of configureStore (Toolkit),
// but we are using it here to demonstrate Core Redux concepts.
const store = createStore(todoReducer);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export default store;
