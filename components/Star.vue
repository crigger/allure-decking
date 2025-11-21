<template>
    <div class="star">
        <div class="star-holder">
            <!-- <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 950" preserveAspectRatio="xMidYMid meet">
                <defs>
                    <path id="star__1" d="M314.8501,583.82373L15.31348,366.17969l370.25732-.01367L500.00049,14.03369l114.42822,352.13232,370.25781.01367-299.53613,217.64404,114.40137,352.1416-299.55176-217.62207-299.5542,217.62305,114.4043-352.14258Z" stroke-miterlimit="1" vector-effect="non-scaling-stroke" />

                    <path id="star__2" d="M371.28 565.49 163.02 414.17h257.42L500 169.35l79.56 244.82h257.42L628.72 565.49l79.54 244.82L500 659.01l-208.26 151.3 79.54-244.82z" stroke-miterlimit="1" vector-effect="non-scaling-stroke" />

                    <path id="star__3" d="m500 599.68-116.97 84.98 44.67-137.5-116.96-84.99 144.58-.01L500 324.66l44.68 137.5 144.58.01-116.96 84.99 44.67 137.5L500 599.68z" stroke-miterlimit="1" vector-effect="non-scaling-stroke" />

                    <clipPath id="clip--star__1">
                        <use href="#star__1" />
                    </clipPath>

                    <clipPath id="clip--star__2">
                        <use href="#star__2" />
                    </clipPath>

                    <clipPath id="clip--star__3">
                        <use href="#star__3" />
                    </clipPath>
                </defs>
                
                <g clip-path="url(#clip--star__1)">
                    <use href="#star__1" fill="none" stroke="currentColor" stroke-width=".4em" />
                </g>
                <g clip-path="url(#clip--star__2)">
                    <use href="#star__2" fill="none" stroke="currentColor" stroke-width=".4em" />
                </g>
                <g clip-path="url(#clip--star__3)">
                    <use href="#star__3" fill="none" stroke="currentColor" stroke-width=".4em" />
                </g>
            </svg> -->
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 950" preserveAspectRatio="xMidYMid meet">
                <defs>
                    <path id="star__1" d="M314.8501,583.82373L15.31348,366.17969l370.25732-.01367L500.00049,14.03369l114.42822,352.13232,370.25781.01367-299.53613,217.64404,114.40137,352.1416-299.55176-217.62207-299.5542,217.62305,114.4043-352.14258Z" stroke-miterlimit="100" vector-effect="non-scaling-stroke" />

                    <clipPath id="clip--star__1">
                        <use href="#star__1" />
                    </clipPath>
                </defs>
                
                <g clip-path="url(#clip--star__1)">
                    <use href="#star__1" fill="none" stroke="currentColor" stroke-width=".4em" />
                </g>
            </svg>

            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 950" preserveAspectRatio="xMidYMid meet">
                <defs>
                    <path id="star__2" d="M371.28 565.49 163.02 414.17h257.42L500 169.35l79.56 244.82h257.42L628.72 565.49l79.54 244.82L500 659.01l-208.26 151.3 79.54-244.82z" stroke-miterlimit="100" vector-effect="non-scaling-stroke" />

                    <clipPath id="clip--star__2">
                        <use href="#star__2" />
                    </clipPath>
                </defs>

                <g clip-path="url(#clip--star__2)">
                    <use href="#star__2" fill="none" stroke="currentColor" stroke-width=".4em" />
                </g>
            </svg>

            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 950" preserveAspectRatio="xMidYMid meet">
                <defs>
                    <path id="star__3" d="m500 599.68-116.97 84.98 44.67-137.5-116.96-84.99 144.58-.01L500 324.66l44.68 137.5 144.58.01-116.96 84.99 44.67 137.5L500 599.68z" stroke-miterlimit="100" vector-effect="non-scaling-stroke" />

                    <clipPath id="clip--star__3">
                        <use href="#star__3" />
                    </clipPath>
                </defs>
                
                <g clip-path="url(#clip--star__3)">
                    <use href="#star__3" fill="none" stroke="currentColor" stroke-width=".4em" />
                </g>
            </svg>
        </div>
    </div>
  </template>
    
  <style lang="scss">

  @keyframes pulseMobile {
    //   0% {
    //       inset: 0;
    //   }

    //   50% {
    //       inset: 20svmin;
    //   }

    //   100% {
    //       inset: 0;
    //   }

    0% {
        // inset: 0;
        width: 50%;
      }

      50% {
        // inset: 0 -5%;
        width: 100%;
      }

      100% {
        // inset: 0;
        width: 50%;
      }
  }
  
  .star {
    align-items: center;

    // color: var(--white, #fff);
    background: var(--white, #fff);

    // background-image: linear-gradient(90deg, var(--white, #fff) 0%, var(--white, #fff) 48%, var(--black, #000) 48%, var(--black, #000) 52%, var(--white, #fff) 52%, var(--white, #fff) 100%);
    // background-size: 5rem;
    // background-position: center center;

    color: var(--black, #000);

    display: flex;
    flex-direction: column;
    align-content: center;

    overflow: visible;
    overflow-x: clip;
    padding: 1rem;
    position: relative;
    z-index: 2;
    width: 100%;
  
    // @media screen and (min-width: 1024px) and (min-aspect-ratio: 1/1) {
    //   display: grid;
    //   grid-template-columns: 1fr 1fr;
    //   gap: 2rem;
    //   align-items: flex-start;
    //   flex-direction: row;
    // }

    .star-holder {
        aspect-ratio: 100 / 96;
        display: flex;
        justify-content: center;
        align-items: center;

        width: calc(100svmin - 4rem);

        // flex: 1;
        overflow: visible;
        position: relative;

        @media screen and (min-width: 1024px) and (min-aspect-ratio: 1/1) {
            width: calc(100svmin - 6rem);
        }

        
    }
  
    svg {
        animation: pulseMobile 7.2s ease-in-out infinite;
        
        display: block;
        margin: auto;
        overflow: visible;
        position: absolute;
        transform-origin: center;
        inset: 0;

        width: 50%;
        
        &:nth-of-type(1) {
            animation-delay: 0s;
        }
        
        &:nth-of-type(2) {
            animation-delay: .2s;
        }
        
        &:nth-of-type(3) {
            animation-delay: .4s;
        }
    }
  
  }
  
  </style>