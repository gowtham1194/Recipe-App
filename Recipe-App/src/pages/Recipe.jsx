import React, { useState, useEffect } from "react";
import styled from "styled-components";
import { useParams } from "react-router-dom";

function Recipe() {
  const [details, setDetails] = useState();
  const [activeTab, setActiveTab] = useState("instructions");
  let params = useParams();

  const fetchDetails = async () => {
    const apiKey = import.meta.env.VITE_API_KEY;
    const ApiURL = `https://api.spoonacular.com/recipes/${params.name}/information?apiKey=${apiKey}`;
    const data = await fetch(ApiURL);
    const detailsData = await data.json();
    setDetails(detailsData);
  };

  useEffect(() => {
    fetchDetails();
  }, [params.name]);

  if (!details) return <div>Loading...</div>;

  return (
    <DetailWrapper>
      <div>
        <h2>{details.title}</h2>
        <img src={details.image} alt={details.title} />
      </div>
      <Info>
        <ButtonWrapper>
          <Button
            className={activeTab === "instructions" ? "active" : ""}
            onClick={() => setActiveTab("instructions")}
          >
            Instructions
          </Button>
          <Button
            className={activeTab === "ingredients" ? "active" : ""}
            onClick={() => setActiveTab("ingredients")}
          >
            Ingredients
          </Button>
        </ButtonWrapper>

        {activeTab === "instructions" && (
          <div>
            <h3
              dangerouslySetInnerHTML={{
                __html: details.summary.substring(0, 250) + "...", // Truncate the summary
              }}
            ></h3>
            <h3
              dangerouslySetInnerHTML={{
                __html: details.instructions,
              }}
            ></h3>
          </div>
        )}

        {activeTab === "ingredients" && (
          <ul>
            {details.extendedIngredients.map((ingredient) => (
              <li key={ingredient.id}>{ingredient.original}</li>
            ))}
          </ul>
        )}
      </Info>
    </DetailWrapper>
  );
}

const DetailWrapper = styled.div`
  margin-top: 10px;
  margin-bottom: 5rem;
  display: flex;

  .active {
    background: linear-gradient(35deg, #494949, #313131);
    color: white;
  }

  h2 {
    margin-bottom: 1rem;
     margin-left:10rem;
  }

  li {
    font-size: 1.2rem;
    line-height: 2.5rem;
  }

  ul {
    margin-top: 2rem;
  }
  img {
    width: 500px; /* adjust size */
    border-radius: 1rem;
    margin-right: 2rem; /* space between image and text */
    margin-left:5rem;
  }
`;

const ButtonWrapper = styled.div`
  display: flex; /* Makes buttons side by side */
  margin-bottom: 2rem; /* Adds space between the buttons and content */
`;

const Button = styled.div`
  padding: 1rem 2rem;
  color: #313131;
  background: white;
  border: 2px solid black;
  margin-right: 2rem;
  font-weight: 600;
  cursor: pointer;

  &:last-child {
    margin-right: 0; /* Removes margin from the last button */
  }
`;

const Info = styled.div`
  margin-left: 3rem; /* Adds margin to the left of the content */
`;

export default Recipe;
