import { useContext } from "react";
import { useDispatch, useSelector } from "react-redux";
import { LawyerContext } from "../../context/LawyerContext.jsx";
import {
setSearchTerm,
setSelectedArea,
setSelectedCity,
applySearch,
} from "../../redux/searchSlice.js";

import SearchBar from "./components/SearchBar.jsx";
import LawyerFilters from "./components/LawyerFilters.jsx";
import CityFilter from "./components/CityFilter.jsx";
import LawyerCard from "./components/LawyerCard.jsx";
import ErrorModal from "../../components/common/ErrorModal.jsx";
import "./LawyerSearch.css";

function LawyerSearch() {
const dispatch = useDispatch();

const {
searchTerm,
selectedArea,
selectedCity,
searchedTerm,
searchedArea,
searchedCity,
} = useSelector((state) => state.search);

const { lawyers, loading, error } = useContext(LawyerContext);

if (loading) {
return <p>Loading lawyers...</p>;
}

if (error) {
return (
<ErrorModal
message={error}
onClose={() => window.location.reload()}
/>
);
}

const filteredLawyers = lawyers.filter((lawyer) => {
const matchesName = (lawyer.name || "")
  .toLowerCase()
  .includes(searchedTerm.toLowerCase());


const matchesArea =
  searchedArea === "all" ||
  lawyer.practiceArea === searchedArea;

const matchesCity =
  searchedCity === "all" ||
  lawyer.location === searchedCity;

return matchesName && matchesArea && matchesCity;


});

function handleSearch() {
dispatch(applySearch());
}

return ( <div className="section lawyer-search-page"> <div className="container"> <div className="section-heading"> <p className="eyebrow">Find a Lawyer</p> <h2>Search our network of lawyers</h2> </div>


    <div className="search-controls">
      <SearchBar
        searchTerm={searchTerm}
        onSearchChange={(value) =>
          dispatch(setSearchTerm(value))
        }
        onSearch={handleSearch}
      />

      <LawyerFilters
        selectedArea={selectedArea}
        onAreaChange={(value) =>
          dispatch(setSelectedArea(value))
        }
      />

      <CityFilter
        selectedCity={selectedCity}
        onCityChange={(value) =>
          dispatch(setSelectedCity(value))
        }
      />
    </div>

    <p className="results-count">
      {filteredLawyers.length} lawyer
      {filteredLawyers.length !== 1 ? "s" : ""} found
    </p>

    {filteredLawyers.length === 0 ? (
      <p className="no-results">
        No lawyers match your search. Try different search options.
      </p>
    ) : (
      <div className="lawyer-grid">
        {filteredLawyers.map((lawyer) => (
          <LawyerCard lawyer={lawyer} key={lawyer.id} />
        ))}
      </div>
    )}
  </div>
</div>


);
}

export default LawyerSearch;
