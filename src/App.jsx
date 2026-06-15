import { useState } from "react";
import RatingCard from "./components/RatingCard";
import ThankYouCard from "./components/ThankYouCard";

function App() {
  const [step, setStep] = useState("rating");
  const [rating, setRating] = useState(null);

  const handleSelectRating = (value) => {
    setRating(value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (rating !== null) {
      setStep("thankyou");
    }
  };

  return (
    <>
      {step === "rating" ? (
        <RatingCard
          selected={rating}
          handleSelectRating={handleSelectRating}
          handleSubmit={handleSubmit}
        />
      ) : (
        <ThankYouCard rating={rating}/>
      )}
    </>
  );
}

export default App;