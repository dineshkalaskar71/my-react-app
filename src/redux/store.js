import { configureStore } from "@reduxjs/toolkit";
import feedReducer from "./reducers/feedlist.reducer";

export const store = configureStore({
  reducer: {
    feedLists: feedReducer,
  },
});
