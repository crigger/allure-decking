<template>
  <div class="photo-gallery">
    <div class="photo-gallery__inner">
      <h3 class="photo-gallery__title">
        <span>Recent Builds</span>
      </h3>
      <div class="photo-gallery__item">
        <img src="/images/photo-gallery/01.jpg" alt="Custom Deck Build, Roanoke, VA">
      </div>
      <div class="photo-gallery__item">
        <img src="/images/photo-gallery/02.jpg" alt="Custom Deck Build, Roanoke, VA">
      </div>
      <div class="photo-gallery__item">
        <img src="/images/photo-gallery/03.jpg" alt="Custom Deck Build, Roanoke, VA">
      </div>
      <div class="photo-gallery__item">
        <img src="/images/photo-gallery/04.jpg" alt="Custom Deck Build, Roanoke, VA">
      </div>
      <div class="photo-gallery__item">
        <img src="/images/photo-gallery/05.jpg" alt="Custom Deck Build, Roanoke, VA">
      </div>
      <div class="photo-gallery__item">
        <img src="/images/photo-gallery/06.jpg" alt="Custom Deck Build, Roanoke, VA">
      </div>
      <div class="photo-gallery__item">
        <img src="/images/photo-gallery/07.jpg" alt="Custom Deck Build, Roanoke, VA">
      </div>
      <div class="photo-gallery__item">
        <img src="/images/photo-gallery/08.jpg" alt="Custom Playground Build, Roanoke, VA">
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>

</script>

<style lang="scss">
.photo-gallery {
  background: var(--purple, #3c2550);
  color: var(--white, #fff);
  padding: 2rem 1rem 2rem 3rem;
  width: 100%;
  position: relative;

}

.photo-gallery__inner {
  display: flex;
  flex-direction: column;
  gap: 2rem;

  @media screen and (min-width: 1024px) {
    gap: 8rem;
  }

  .photo-gallery__item {
    background: var(--white);
    position: sticky;
    top: 8rem;
    width: 100%;
    z-index: 1;
    max-height: calc(100svh - 10rem);
    margin: auto;
    max-width: 80rem;
    overflow: hidden;

    clip-path: polygon(0% var(--notchSize), var(--notchSize) 0%, calc(100% - var(--notchSize)) 0%, 100% var(--notchSize), 100% calc(100% - var(--notchSize)), calc(100% - var(--notchSize)) 100%, var(--notchSize) 100%, 0% calc(100% - var(--notchSize)));



    &:nth-child(2) { z-index: 2; }
    &:nth-child(3) { z-index: 3; }
    &:nth-child(4) { z-index: 4; }
    &:nth-child(5) { z-index: 5; }
    &:nth-child(6) { z-index: 6; }
    &:nth-child(7) { z-index: 7; }
    &:nth-child(8) { z-index: 8; }
    &:nth-child(9) { z-index: 9; }
    
  }

  .photo-gallery__item img {
    width: 100%;
    aspect-ratio: 4 / 3;
    object-fit: cover;
    object-position: center 80%;
    display: block;
  }

  .photo-gallery__title {
    // font-family: var(--acumin);
    margin-top: 1rem;
    margin-left: 2rem;
    letter-spacing: .01em;
    
    @media screen and (min-width: 1024px) {
      margin-top: 3rem;
      margin-bottom: -4rem;
    }
  }
}
</style>