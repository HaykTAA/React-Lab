import {createAsyncThunk, createSlice} from "@reduxjs/toolkit";
import axios from "axios";

export const getCurrentUser = createAsyncThunk(
    'get/currentUser',
    async (_,thunkAPI) => {
        try {
            const response = await axios.get("http://localhost:3000/currentUser")
            return response.data;
        }catch (err){
            return thunkAPI.rejectWithValue(err)
        }
    }
)

const currentUserSlice = createSlice({
    name: "currentUserSlice",
    initialState: {
        currentUser: null,
        loading: false,
        error: "",
    },
    extraReducers: (builder) => {
        builder.addCase(getCurrentUser.pending,(state)=>{
            state.loading = true
        });
        builder.addCase(getCurrentUser.rejected,(state,action)=>{
            state.loading = false
            state.error = action.payload;
        });
        builder.addCase(getCurrentUser.fulfilled,(state,action)=>{
            state.loading = false
            state.error = "";
            state.currentUser = action.payload;
        });
    }
})
export default currentUserSlice.reducer;