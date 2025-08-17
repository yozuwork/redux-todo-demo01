import { createSlice} from '@reduxjs/toolkit';
export const todosSlice = createSlice({
    name: 'todos',
    initialState: [
        {
            id: 1,
            text: '這是一段話12dds3'
        }
    ],
    reducers: { //狀態管理器
        createTodo(state,action){
              state.push(action.payload);
        },
        removeTodo(state, action) {
            const index = state.findIndex(todo => todo.id === action.payload);
            if (index !== -1) {
                state.splice(index, 1);
            }
        }
        
    }
});

// 定義的 reducers 會自動生成對應的 action creators
export const { createTodo , removeTodo } = todosSlice.actions;

export default todosSlice.reducer;