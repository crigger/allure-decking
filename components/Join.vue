<template>
  <div class="join">
    <div class="join__title">
      <h2 class="h0">
        Join Us
      </h2>
      <div class="logo h3">
        <div class="logo-inner">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 860 1000">
            <path fill="currentColor" d="M746.71,613.72l88.91,355.64-89.55,22.39-92.42-369.68-1.27,2.1v299.89l-110.31-13.62-73.44-289.97-.87,1.73v361.63l-90.12,11.16-93.78-375.12-.72,1.57v297.78l-100.05-6.9-83.77-291.73-.8,1.6v358.35H6.2v-380.14l156.09-312.19H33.89v-92.31h262.2l-65.69,262.75-30.95,123.81,138.95-301.37,111.57,13.75-67.56,291.62,182.2-364.4,86.21,31.87-82.85,331.45,171.61-283.86,114.22,14.07-107.1,298.14ZM334.8,206.67l18.84,18.02,66.65-36.47,54.52,52.91,22.96-12.35-14.09-74.64,67.16-35.48-4.65-25.65-75.35-9.67-13-74.83-25.83-3.51-32.48,68.66-75.21-10.77-11.32,23.49,55.28,52.1-33.49,68.19Z" />
          </svg>

          <span class="logo__text">
            <span>Mill</span>
            <span>Mountain</span>
            <span>Mornings</span>
          </span>
        </div>
      </div>
    </div>
    <div class="join__copy">
      <p>
        Erh... well, join me. For now.
      </p>
      <p>
        A Roanoke native, I recently moved back after 10 years away from home. The last six of those years were spent in Charlottesville, where I made many friends through many running clubs. Most were brewery-based; you could (for a time) run with a different beer club every day of the week.
      </p>
      <p>
        I wasn't a morning person until I was invited to run the streets with a group that was to become the <a href="https://prolyfyck.com/">Prolyfyck Run Creww.</a> Their formation changed what I thought about running, community, priorites, and alarm settings. I miss the group, so I started running this hill the same time / day they run their hills— so we're still together in spirit. I'd love for you to join me. It's encouraging to [voluntarily] struggle alongside others and makes it easier to get out of the house when it's cold.
      </p>
      <p>
        —adam
      </p>
    </div>
  </div>
</template>

<script>
export default {

}
</script>

<style lang="scss">

.join {
  align-items: center;
  background: var(--white, #fff);
  border-bottom: .2rem solid currentColor;
  color: var(--black, #000);
  display: flex;
  gap: 2rem;
  // justify-content: space-between;
  // justify-content: flex-end;
  flex-direction: column;

  padding: 1rem;
  position: relative;
  width: 100%;
  z-index: 1;

  @media screen and (min-width: 1024px) and (min-aspect-ratio: 1/1) {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 2rem;
    align-items: flex-start;
    flex-direction: row;
    padding: 1rem 1rem 4rem;
  }

  .join__title {
    align-self: stretch;

    // align-self: stretch;
    display: flex;
    flex: 1;
    flex-direction: column;
    gap: 2rem;
    justify-content: center;
    width: 100%;

    @media screen and (min-width: 1024px) and (min-aspect-ratio: 1/1) {
      gap: 4rem;
    }
  }

  .h0 {
    border-bottom: .2rem solid currentColor;
    // border-radius: 1rem;
    // display: flex;
    // align-items: center;
    // justify-content: center;
    // flex: 1;
    line-height: 1;
    padding: .75em .75em .7em;
    text-align: center;

    @media screen and (min-width: 1024px) and (min-aspect-ratio: 1/1) {
      border-right: .2rem solid currentColor;
    }
  }
  
  .logo {
    display: flex;
    flex: 1;
    flex-direction: column;
    align-items: center;
    // justify-content: center;
    justify-content: flex-end;
    width: 100%;

    .logo-inner {
      align-items: center;
      display: flex;
      flex-direction: column;
      gap: .5em;
      justify-content: center;
    }

    svg {
      margin: auto;
      max-width: 3em;
    }

    .logo__text {
      display: flex;
      flex-direction: column;
      text-align: center;

      text-transform: uppercase;
    }
  }
  
  .join__copy {
    align-self: flex-end;
    display: flex;
    flex: 1;
    flex-direction: column;
    gap: 1rem;
    justify-content: center;
    padding: 0 1rem 2rem;
    width: 100%;

    @media screen and (min-width: 1024px) and (min-aspect-ratio: 1/1) {
      // padding-top: calc(50% - 3rem);
      padding-top: 4rem;
    }
  }

  .join__copy p {
    max-width: 36.5rem;
  }

}

</style>