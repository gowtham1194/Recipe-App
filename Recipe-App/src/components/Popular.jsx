import React, { useEffect, useState } from "react";
import styled from "styled-components";
import { Splide, SplideSlide } from "@splidejs/react-splide";
import "@splidejs/react-splide/css";
import { Link } from "react-router-dom";

const apiKey = import.meta.env.VITE_API_KEY;
const ApiURL = `https://api.spoonacular.com/recipes/random?apiKey=${apiKey}&number=9`;

function Popular() {
  const [popular, setPopular] = useState([]);
  const [loading, setLoading] = useState(true);

  const getPopular = async () => {
    const check = localStorage.getItem("popular");

    if (check) {
      setPopular(JSON.parse(check));
      setLoading(false);
    } else {
      try {
        const response = await fetch(ApiURL);
        if (!response.ok) {
          throw new Error("Failed to fetch popular recipes");
        }
        const data = await response.json();
        localStorage.setItem("popular", JSON.stringify(data.recipes));
        setPopular(data.recipes);
      } catch (error) {
        console.error("Error fetching popular recipes:", error);
      }
      setLoading(false);
    }
  };

  useEffect(() => {
    getPopular();
  }, []);

  if (loading) {
    return <LoadingMessage>Loading popular recipes...</LoadingMessage>;
  }

  return (
    <Wrapper>
      <h3>Popular Picks</h3>
      <Splide
        options={{
          type: "loop",
          perPage: 4,
          arrows: false,
          pagination: false,
          drag: "free",
          gap: "2rem",
        }}
      >
        {popular.map((recipe) => (
          <SplideSlide key={recipe.id}>
            <Card>
              <Link to={`/recipe/${recipe.title}`}>
                <p>{recipe.title}</p>
                <img src={recipe.image} alt={recipe.title} />
                <Gradient />
              </Link>
            </Card>
          </SplideSlide>
        ))}
      </Splide>
    </Wrapper>
  );
}

const LoadingMessage = styled.div`
  font-size: 1.5rem;
  text-align: center;
  padding: 2rem;
  color: #333;
`;

const Wrapper = styled.div`
  margin: 4rem 0rem;
  padding: 0 2rem;
`;

const Card = styled.div`
  min-height: 15rem;
  border-radius: 2rem;
  overflow: hidden;
  margin: 8px;
  position: relative;

  img {
    width: 100%;
    height: 100%;
    border-radius: 2rem;
    position: absolute;
    left: 0;
    top: 0;
    object-fit: cover;
  }

  p {
    position: absolute;
    z-index: 10;
    left: 50%;
    bottom: 0%;
    transform: translate(-50%, 0%);
    color: white;
    width: 100%;
    text-align: center;
    font-weight: 600;
    font-size: 1rem;
    height: 40%;
    display: flex;
    justify-content: center;
    align-items: center;
    text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.8);
  }
`;

const Gradient = styled.div`
  z-index: 3;
  position: absolute;
  width: 100%;
  height: 100%;
  background: linear-gradient(rgba(0, 0, 0, 0), rgba(0, 0, 0, 0.5));
`;

export default Popular;
