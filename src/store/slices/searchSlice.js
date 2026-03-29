import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { searchYoutube } from "../../api/youtube";

export const fetchVideos = createAsyncThunk(
  "search/fetchVideos",
  async ({ query, maxResults, order }) => {
    const videos = await searchYoutube({ q: query, maxResults, order });
    return { query, videos };
  }
);

const initialState = {
  query: "",
  videos: [],
  viewMode: "grid",
  loading: false,
  error: null,
};

const searchSlice = createSlice({
  name: "search",
  initialState,
  reducers: {
    setQuery: (state, action) => {
      state.query = action.payload;
    },
    setViewMode: (state, action) => {
      state.viewMode = action.payload;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(fetchVideos.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchVideos.fulfilled, (state, action) => {
        state.loading = false;
        state.query = action.payload.query;
        state.videos = action.payload.videos;
      })
      .addCase(fetchVideos.rejected, state => {
        state.loading = false;
        state.error = "Ошибка загрузки";
      });
  },
});

export const { setQuery, setViewMode } = searchSlice.actions;
export default searchSlice.reducer;
