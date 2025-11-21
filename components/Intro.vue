<template>
    <div class="intro">
        <h1 class="intro__title">
          <span class="word">
            disruptive optimism
          </span>
          <span class="word word--thru">
            <span class="thru thru--arrow on-off">
              &xlarr; 
            </span>
            <span class="thru">
              [
            </span>
            <span class="thru thru--thru">
              thru
            </span>
            <span class="thru">
              ]
            </span>
            <span class="thru thru--arrow on-off">
              &xrarr; 
            </span>
          </span>
          <span class="word">
            rebellious kindness
          </span>

          <div class="intro__extras">
            <span class="thru thru--arrow on-off on-off--downbeat">
              &xlarr; 
            </span>
            <span class="thru thru--arrow on-off on-off--downbeat">
              &xrarr; 
            </span>
          </div>
        </h1>
    </div>
</template>

<style lang="scss">
.intro {
  background-color: #000;
  // border-bottom: 1px solid currentColor;
  border-bottom: 1px solid #000;
  border-top: 1px solid currentColor;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: stretch;
  min-height: 75vh;
  min-height: 75svh;
  margin: 0;
  text-align: center;
  padding: 8rem 2rem;
  position: relative;
  width: 100%;
  z-index: 2;

  &::before {
    border-bottom: 1px solid currentColor;
    border-top: 1px solid currentColor;
    content: '';
    margin: auto;
    position: absolute;
    pointer-events: none;
    inset: 2rem 0;
    z-index: 2;
  }

  .intro__title {
    display: flex;
    flex: 1;
    flex-direction: column;
    font-size: 1rem;
    justify-content: space-between;
    align-items: center;
    line-height: 1;
    margin: 0;
    gap: 12rem;
    // font-family: monospace;

    .word {
      letter-spacing: .2em;
      line-height: 1;
      text-transform: uppercase;
    }
  }

  .thru--arrow {
    padding-bottom: .3em;
  }

  .word--thru {
    position: relative;
    display: flex;
    // flex-direction: column;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    width: 100%;

    .thru {
      letter-spacing: 0;
    }

    .thru--thru {
      letter-spacing: .2em;
    }
  }

  .intro__extras {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: space-between;
    position: absolute;
    margin: auto;
    inset: calc(25% + 4rem) 0;
    // inset: 30%;
    gap: 1rem;
  }

  .on-off--downbeat {
		transform-origin: center;
		transform: rotate(90deg) translateZ(0);
	}
}
</style>