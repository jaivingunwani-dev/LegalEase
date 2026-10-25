import { createSlice } from "@reduxjs/toolkit";

const initialState = {
searchTerm: "",
selectedArea: "all",
selectedCity: "all",
searchedTerm: "",
searchedArea: "all",
searchedCity: "all",
};

const searchSlice = createSlice({
name: "search",
initialState,
reducers: {
setSearchTerm(state, action) {
state.searchTerm = action.payload;
},


setSelectedArea(state, action) {
  state.selectedArea = action.payload;
},

setSelectedCity(state, action) {
  state.selectedCity = action.payload;
},

applySearch(state) {
  state.searchedTerm = state.searchTerm.trim();
  state.searchedArea = state.selectedArea;
  state.searchedCity = state.selectedCity;
},

resetSearch(state) {
  state.searchTerm = "";
  state.selectedArea = "all";
  state.selectedCity = "all";
  state.searchedTerm = "";
  state.searchedArea = "all";
  state.searchedCity = "all";
},


},
});

export const {
setSearchTerm,
setSelectedArea,
setSelectedCity,
applySearch,
resetSearch,
} = searchSlice.actions;

export default searchSlice.reducer;
