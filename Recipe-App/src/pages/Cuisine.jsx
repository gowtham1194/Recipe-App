import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import styled from "styled-components";
import { motion } from "framer-motion";

// Cuisine component
function Cuisine() {
  const [cuisine, setCuisine] = useState([]);
  let params = useParams(); // Get the cuisine type from the URL params

  const getCuisine = async (name) => {
    const apiKey = import.meta.env.VITE_API_KEY;
    const ApiURL = `https://api.spoonacular.com/recipes/complexSearch?apiKey=${apiKey}&cuisine=${name}`;

    try {
      const response = await fetch(ApiURL);

      // Check if the response is successful
      if (!response.ok) {
        throw new Error(`Error fetching cuisine: ${response.statusText}`);
      }

      const recipes = await response.json();
      setCuisine(recipes.results); // Set the fetched recipes into the state
    } catch (error) {
      console.error("Error fetching recipes:", error); // Log the error if it occurs
    }
  };

  useEffect(() => {
    // Fetch cuisine data when the component mounts
    if (params.type) {
      getCuisine(params.type);
    }
  }, [params.type]);

  return (
    <Grid
      style={{ margin: "0 auto", maxWidth: "1200px" }}
      animate={{ opacity: 1 }}
      initial={{ opacity: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      {cuisine.length > 0 ? (
        cuisine.map((item) => (
          <Card key={item.id}>
            <Link to={`/recipe/${item.id}`}>
              <img src={item.image} alt={item.title} />
              <h4>{item.title}</h4>
            </Link>
          </Card>
        ))
      ) : (
        <p>No recipes found for this cuisine.</p>
      )}
    </Grid>
  );
}

// Styled components for layout
const Grid = styled(motion.div)`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(15rem, 1fr));
  grid-gap: 2rem;
  padding: 2rem;
`;

const Card = styled.div`
  overflow: hidden;
  border-radius: 2rem;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  background: white;
  text-align: center;

  img {
    width: 100%;
    height: 12rem;
    object-fit: cover;
    border-top-left-radius: 2rem;
    border-top-right-radius: 2rem;
  }

  h4 {
    padding: 1rem;
    font-size: 1rem;
  }
`;

export default Cuisine;
