import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  list: [] // array of users { id: string, name, email, company?, address?, phone?, website? }
};

const userSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {
    // Replace or merge fetched users (avoid duplicating if ids already exist)
    setUsers: (state, action) => {
      const incoming = action.payload || [];
      // convert incoming ids to string for consistency
      const incomingNormalized = incoming.map(u => ({ ...u, id: u.id ? u.id.toString() : u.id }));
      // keep existing local users (those with ids that are not in incoming)
      const existingLocal = state.list.filter(local => !incomingNormalized.find(i => i.id === local.id));
      // final list: incoming first, then local custom users (or vice versa — here we keep incoming then local)
      state.list = [...incomingNormalized, ...existingLocal];
    },
    addUser: (state, action) => {
      // unshift new user to top
      state.list.unshift(action.payload);
    },
    updateUser: (state, action) => {
      const idx = state.list.findIndex(u => u.id === action.payload.id);
      if (idx !== -1) state.list[idx] = action.payload;
    },
    deleteUser: (state, action) => {
      state.list = state.list.filter(u => u.id !== action.payload);
    }
  }
});

export const { setUsers, addUser, updateUser, deleteUser } = userSlice.actions;
export default userSlice.reducer;