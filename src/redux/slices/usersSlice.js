import {createAsyncThunk, createSlice} from "@reduxjs/toolkit";
import axios from "axios";

export const getUsers = createAsyncThunk(
    'get/users',
    async (_,thunkAPI) => {
        try {
            const res = await axios.get("http://localhost:3000/users")
            return res.data;
        }catch(err) {
            return thunkAPI.rejectWithValue(err)
        }
    }
)

const usersSlice = createSlice({
    name: "users",
    initialState: {
        users: [],
        loading: false,
        error: '',
    },
    extraReducers: (builder) => {
        builder.addCase(getUsers.pending,(state,) => {
            state.loading = true;
        })
        builder.addCase(getUsers.rejected,(state, action) => {
            state.loading = false;
            state.error = action.payload;
        })
        builder.addCase(getUsers.fulfilled,(state, action) => {
            state.loading = false;
            state.error = '';
            state.users = action.payload;
        })

    }
})
export default usersSlice.reducer;