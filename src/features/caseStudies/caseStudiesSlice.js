import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { fetchCaseStudies as fetchCaseStudiesRequest } from "./caseStudiesApi";
import { STATUS } from "./constants";

export const fetchCaseStudies = createAsyncThunk(
  "caseStudies/fetchCaseStudies",
  async (_, { signal, rejectWithValue }) => {
    try {
      return await fetchCaseStudiesRequest({ signal });
    } catch (error) {
      return rejectWithValue(error.message || "Could not load case studies");
    }
  }
);

const initialState = {
  items: [],
  status: STATUS.IDLE,
  error: null,
  filters: {
    category: "All",
    query: "",
  },
};

const caseStudiesSlice = createSlice({
  name: "caseStudies",
  initialState,
  reducers: {
    categoryFilterChanged(state, action) {
      state.filters.category = action.payload;
    },
    searchQueryChanged(state, action) {
      state.filters.query = action.payload;
    },
    filtersCleared(state) {
      state.filters = initialState.filters;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCaseStudies.pending, (state) => {
        state.status = STATUS.LOADING;
        state.error = null;
      })
      .addCase(fetchCaseStudies.fulfilled, (state, action) => {
        state.status = STATUS.SUCCEEDED;
        state.items = action.payload;
      })
      .addCase(fetchCaseStudies.rejected, (state, action) => {
        // A cancelled request is not a failure - a newer request owns the state.
        if (action.meta.aborted) return;
        state.status = STATUS.FAILED;
        state.error = action.payload ?? action.error.message ?? "Network failed";
      });
  },
});

export const { categoryFilterChanged, searchQueryChanged, filtersCleared } =
  caseStudiesSlice.actions;

export default caseStudiesSlice.reducer;