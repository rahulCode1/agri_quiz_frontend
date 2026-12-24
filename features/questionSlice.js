import {createSlice } from "@reduxjs/toolkit"


const questionSlice = createSlice({
    name: "question",
    initialState: {
        questions: [],
        error: null,
        isLoading: "idle"
    }, 
    reducers: {},
})


export default questionSlice.reducer