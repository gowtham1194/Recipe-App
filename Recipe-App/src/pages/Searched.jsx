import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import styled from "styled-components";

function Searched() {
  const [searchedRecipes, setSearchedRecipes] = useState([]);
  const [loading, setLoading] = useState(true);  // Added loading state
  const [error, setError] = useState(""); // Added error state
  const params = useParams();

  const getSearched = async (name) => {
    const apiKey = import.meta.env.VITE_API_KEY;
    const ApiURL = `https://api.spoonacular.com/recipes/complexSearch?apiKey=${apiKey}&query=${name}`;

    try {
      const data = await fetch(ApiURL);
      if (!data.ok) {
        throw new Error("Failed to fetch recipes.");
      }
      const recipes = await data.json();
      setSearchedRecipes(recipes.results);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    setLoading(true);  // Reset loading state when search query changes
    getSearched(params.search);
  }, [params.search]);

  if (loading) return <LoadingMessage>Loading recipes...</LoadingMessage>;
  if (error) return <ErrorMessage>{error}</ErrorMessage>;

  return (
    <Grid style={{ margin: "0 auto", maxWidth: "1200px" }}>
      {searchedRecipes.length === 0 ? (
        <NoResults>No recipes found for "{params.search}"</NoResults>
      ) : (
        searchedRecipes.map((item) => (
          <Card key={item.id}>
            <Link to={`/recipe/${item.id}`}>
              <img src={item.image} alt={item.title} />
              <h4>{item.title}</h4>
            </Link>
          </Card>
        ))
      )}
    </Grid>
  );
}

const LoadingMessage = styled.div`
  text-align: center;
  font-size: 1.5rem;
  margin-top: 2rem;
`;

const ErrorMessage = styled.div`
  text-align: center;
  font-size: 1.5rem;
  margin-top: 2rem;
  color: red;
`;

const NoResults = styled.div`
  text-align: center;
  font-size: 1.5rem;
  margin-top: 2rem;
  color: gray;
`;

const Grid = styled.div`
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

export default Searched;
