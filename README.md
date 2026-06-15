# Frontend Mentor - Interactive Rating Component Solution

This is my solution to the [Interactive Rating Component challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/interactive-rating-component-koxpeBUmI).

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
- [Author](#author)

---

## Overview

### The challenge

Users should be able to:

- Select and submit a number rating from 1 to 5
- See the "Thank you" card state after submitting a rating
- See the selected rating displayed in the "Thank you" card
- See hover and active states for all interactive elements on the page

### Screenshot

![Rating screen](./src/assets/images/design.png)
![Thank you screen](./src/assets/images/design-2.png)

### Links

- Solution URL: [Frontend Mentor](https://www.frontendmentor.io/profile/Ismaellerakotoson)
- Live Site URL: [Live Demo](https://ismaellerakotoson.github.io/interactive-rating-component/)

---

## My process

### Built with

- Semantic HTML5 markup
- [Tailwind CSS v4](https://tailwindcss.com/) - For styles
- [React](https://reactjs.org/) - JS library
- [Vite](https://vitejs.dev/) - Build tool
- Mobile-first workflow

### What I learned

This project helped me understand how **state management** works in React. The key insight was understanding where state should live — since both `RatingCard` and `ThankYouCard` need access to the selected rating, the state belongs in the closest common parent (`App`).

```jsx
// App.jsx manages state shared between both screens
const [step, setStep] = useState("rating");
const [rating, setRating] = useState(null);
```

I also learned how to pass functions down as props to let child components update the parent's state:

```jsx
const handleSelectRating = (value) => {
  setRating(value);
};

const handleSubmit = (e) => {
  e.preventDefault();
  if (rating !== null) {
    setStep("thankyou");
  }
};
```

And how to conditionally render components based on state:

```jsx
{step === "rating" ? (
  <RatingCard
    selected={rating}
    handleSelectRating={handleSelectRating}
    handleSubmit={handleSubmit}
  />
) : (
  <ThankYouCard rating={rating} />
)}
```

### Continued development

In future projects, I want to continue focusing on:

- Understanding React props and state flow more deeply
- Exploring more complex state management patterns
- Improving accessibility with proper ARIA attributes
- Adding smooth transitions between the two card states

---

## Author

- Frontend Mentor - [@Ismaellerakotoson](https://www.frontendmentor.io/profile/Ismaellerakotoson)
- GitHub - [@Ismaellerakotoson](https://github.com/ismaellerakotoson)