<template>
    <div class="header">
      <a href="tel:5408085069">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" class="phone__icon">
          <path fill="currentColor" d="M6.62 10.79a15.05 15.05 0 006.59 6.59l2.2-2.2a1 1 0 01.96-.27c1.05.28 2.18.43 3.37.43a1 1 0 011 1V20a1 1 0 01-1 1C10.07 21 3 13.93 3 5a1 1 0 011-1h3.5a1 1 0 011 1c0 1.19.15 2.32.43 3.37a1 1 0 01-.27.96l-2.2 2.2z" />
        </svg>
      </a>

      <a href="https://calendly.com/alluredecking/free-estimate" target="_blank" class="header__link">
        <span>Book Your Free Estimate Now</span>
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" class="arrow__icon">
          <path fill="currentColor" d="M14.89 6.61 6.93 2.66v2.88l2.33 1.07H1v2.78h8.38L6.93 10.5v2.84l7.99-3.95H15V6.61z" />
        </svg>
      </a>
    </div>
</template>

<style lang="scss" scoped>
.header {
  align-items: flex-start;
  border-bottom: 3px solid currentColor;

  backdrop-filter: blur(6px);
  color: var(--white, #fff);

  display: flex;
  justify-content: space-between;
  position: fixed;
  // gap: 2rem;
  gap: 1rem;
  left: 0;
  // mix-blend-mode: difference;
  padding: 1rem .75rem ;
  top: 0;
  right: 0;
  // width: 100%;
  z-index: 100;
  
  .phone__icon {
    display: block;
    position: relative;
    max-width: 100%;
    height: 1.5rem;
  }

  a {
    background: var(--black, #000);
    border: 3px solid currentColor;
    font-size: 1rem;
    padding: .5rem;
    text-decoration: none;
    text-transform: uppercase;
    letter-spacing: .08em;
    font-family: var(--carta);
  }

  .header__link {
    align-self: stretch;
    padding: .75rem 1rem .625rem;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: .75rem;

    svg {
      display: block;
      position: relative;
      max-width: 100%;
      height: 1rem;
      margin-top: -.175rem;
    }
  }
}

</style>
