import { createSlice } from "@reduxjs/toolkit";
import { getAllJobs, getFilteredJobs, getJobById } from "../operations/jobAPI";
import { getCreatedJobs } from "../../../../server/controllers/JobControllers";

const initialState = {
    jobs: [],
    filteredJobs: [],
    createdJobs: [],
    job: null,
    loading: false,
    error: null
}

const jobSlice = createSlice({
    name:"job",
    initialState:initialState,
    reducers:{
        setJobs(state, value) {
            state.jobs = value.payload
        },
        setFilteredJobs(state, value) {
            state.filteredJobs = value.payload
        },
        setJob(state, value) {
            state.job = value.payload
        },
        setCreatedJobs(state, value) {
            state.createdJobs = value.payload
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(getFilteredJobs.pending, (state) => {
                state.loading = true;
                state.error = null;
            })

            .addCase(getFilteredJobs.fulfilled, (state, action) => {
                state.loading = false;
                state.filteredJobs = action.payload.data;
            })

            .addCase(getFilteredJobs.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })
            .addCase(getJobById.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(getJobById.fulfilled, (state, action) => {
                state.loading = false;
                state.job = action.payload;
            })
            .addCase(getJobById.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })
            .addCase(getAllJobs.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(getAllJobs.fulfilled, (state, action) => {
                state.loading = false;
                state.jobs = action.payload.data;
            })
            .addCase(getAllJobs.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })
            .addCase(getCreatedJobs.pending, (state) => {
                state.loading = true;
                state.createdJobs = null;
            })
            .addCase(getCreatedJobs.fulfilled, (state, action) => {
                state.loading = false;
                state.createdJobs = action.payload.data;
            })
            .addCase(getCreatedJobs, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })
    }

});

export const {setJobs, setFilteredJobs, setJob, setCreatedJobs} = jobSlice.actions;
export default jobSlice.reducer;