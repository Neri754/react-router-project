// src/components/Filter.jsx
import React, { useState, useEffect } from "react";
import { Select } from "antd";
import movies_data from "../data";

const Filter = ({ setAllMovies }) => {
  // Welcome message like greetUser()
  function greetUser() {
    alert("🎬 Welcome to your Movie Library!");
  }

  useEffect(() => {
    greetUser();
  }, []);

  //for filter
  function filterByTitle(value) {
    if (value === "Select All") {
      return setAllMovies(movies_data);
    }
    const titleType = movies_data.filter((item) => item.title === value);
    console.log(titleType);

    setAllMovies(titleType);
  }
  //for rating
  function filterByRating(value) {
    if (value === "Select All") {
      return setAllMovies(movies_data);
    }
    const ratingType = movies_data.filter((item) => item.rating === value);
    console.log(ratingType);

    setAllMovies(ratingType);
  }

  const addMovie = (newMovie) => {
    setAllMovies([...movies, newMovie]);
  };

  return (
    <section>
      <Select
        showSearch
        placeholder="Select title"
        optionFilterProp="label"
        onChange={filterByTitle}
        // onSearch={onSearch}
        options={[
          {
            value: "Select All",
            label: "Select All",
          },
          {
            value: "Superman (2025)",
            label: "Superman (2025)",
          },
          {
            value: "How to Train Your Dragon (2025)",
            label: "How to Train Your Dragon (2025)",
          },
          {
            value: "Happy Gilmore 2 (2025)",
            label: "Happy Gilmore 2 (2025)",
          },
          {
            value: "Jurassic World: Rebirth",
            label: "Jurassic World: Rebirth",
          },
        ]}
      />
      <Select
        showSearch
        placeholder="select rating"
        optionFilterProp="label"
        onChange={filterByRating}
        // onSearch={onSearch}
        options={[
          {
            value: "Select All",
            label: "Select All",
          },
          {
            value: "7.5",
            label: "7.5/10",
          },
          {
            value: "7.8",
            label: "7.8/10",
          },
          {
            value: "7.2",
            label: "7.2/10",
          },
          {
            value: "6.9",
            label: "6.9/10",
          },
        ]}
      />
    </section>
  );
};

export default Filter;
