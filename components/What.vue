<template>
  <div class="what">
    <div class="what__title">
      <h2>We do it all</h2>
    </div>
    <div class="what-inner">
      <div class="what__copy">
        <h3>Decking & Construction, Custom Builds, Fencing, & More. We have extensive experience in home building from start to finish.</h3>
        <p>
          We maintain constant communication with our customers throughout the project, ensuring that every aspect of their home building needs is met with quality craftsmanship. Whether you're interested in unique decking designs or need a contractor for your decking project, feel free to drop us a line for a free quote or if you have any questions or special requests.
        </p>
      </div>
    </div>
  </div>
</template>

<script>
export default {

}
</script>

<style lang="scss">

.what {
  align-items: center;
  background: var(--white, #fff);
  color: var(--black, #000);
  display: flex;
  gap: 2rem;
  // justify-content: space-between;
  // justify-content: flex-end;
  flex-direction: column;

  overflow: visible;
  overflow-x: clip;
  
  padding: 2rem;
  position: relative;
  width: 100%;

  .what__title {
    // border: .2rem solid currentColor;
    // border-radius: 50%;

    word-break: keep-all;
    display: flex;
    flex: 1;
    flex-direction: column;
    gap: 3rem;
    justify-content: center;

    // padding: 6.25svmin 1rem;
    overflow: visible;
    padding: 4rem 1rem;
    position: relative;

    width: 100%;

    @media screen and (min-width: 1024px) and (min-aspect-ratio: 1/1) {
      gap: 4rem;
      // padding: 25svmin 4rem;
    }

    &::before {
      // aspect-ratio: 1 / 1;
      // animation: spin 60s linear infinite;

      background: radial-gradient(currentColor, 25%, transparent 0);
      background-position: top;
      background-size: .25rem .25rem;

      clip-path: polygon(0% var(--notchSize), var(--notchSize) 0%, calc(100% - var(--notchSize)) 0%, 100% var(--notchSize), 100% calc(100% - var(--notchSize)), calc(100% - var(--notchSize)) 100%, var(--notchSize) 100%, 0% calc(100% - var(--notchSize)));

      // border: .2rem solid currentColor;
      // border-radius: 50%;
      content: '';
      pointer-events: none;
      position: absolute;
      margin: auto;
      max-height: 100svh;
      inset: 0;
      z-index: 0;

      @media screen and (min-width: 1024px) and (min-aspect-ratio: 1/1) {
        inset: 0;
      }
    }

    > * {
      position: relative;
      z-index: 1;
    }
    
  }

  .what__title h2 {
    // border-top: 3px solid currentColor;
    padding-top: .2em;
    font-family: var(--acumin);
    font-size: clamp(7rem, 18vw, 100rem);
    text-align: center;
    text-transform: uppercase;
    letter-spacing: .01em;
    word-spacing: .125em;
    line-height: .8;
  }

  .what__copy {
    display: flex;
    flex-direction: column;
    gap: 1rem;
    justify-content: center;
    padding: 0 1rem 2rem;
    width: 100%;

    p {
      max-width: 40rem;
    }
  }

}

</style>