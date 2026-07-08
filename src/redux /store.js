import {configureStore} from "@reduxjs/toolkit";
import currentUserReducer from "./slices/currentUserSlice.js";
import topicHomeReducer from "./slices/topicHomeSlice.js";
import usersReducer from "./slices/usersSlice.js";

const store = configureStore({
    reducer:{
        currentUserReducer,
        topicHomeReducer,
        usersReducer,
    }
});
export default store;