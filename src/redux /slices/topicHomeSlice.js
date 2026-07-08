import {createAsyncThunk, createSlice} from "@reduxjs/toolkit";
import axios from "axios";

export const getTopic = createAsyncThunk(
    'getTopic',
    async (_,thunkAPI) => {
        try {
            const res = await axios.get('http://localhost:3000/topicsHome')
            return res.data;
        }catch (error) {
            return thunkAPI.rejectWithValue(error);
        }
    }
)

const topicHomeSlice = createSlice({
    name: "topicHome",
    initialState: {
        loading: false,
        error: "",
        topicHome:[],
    },
    extraReducers: (builder) => {
        builder.addCase(getTopic.pending, (state,) => {
            state.loading = true;
        });
        builder.addCase(getTopic.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload;
        });
        builder.addCase(getTopic.fulfilled, (state, action) => {
            state.loading = false;
            state.error = '';
            state.topicHome = action.payload;
        });
    }
})
export default topicHomeSlice.reducer;