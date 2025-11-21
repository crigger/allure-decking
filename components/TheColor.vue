<template>
		<form class="color-picker">
      <div>
        <label for="theme-black">
          <input id="theme-black" type="radio" name="theme-color" value="black" checked>
          <span class="selector selector--black"></span>
        </label>
      </div>
			<div>
        <label for="theme-green">
          <input id="theme-green" type="radio" name="theme-color" value="green">
          <span class="selector selector--green"></span>
        </label>
      </div>
			<div>
        <label for="theme-blue">
          <input id="theme-blue" type="radio" name="theme-color" value="blue">
          <span class="selector selector--blue"></span>
        </label>
      </div>
      <div>
        <label for="theme-red">
          <input id="theme-red" type="radio" name="theme-color" value="red">
          <span class="selector selector--red"></span>
        </label>
      </div>
		</form>
</template>

<style lang="scss" scoped>
.color-picker {
  // background: yellow;;
  position: fixed;

  bottom: -1rem;
  left: 1rem;
  right: 1rem;

  align-items: center;
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  user-select: none;

  

  height: 2rem;
  // width: 100%;
  
  > div {
    position: relative;
    height: 2rem;
    width: 2rem;
  }

  z-index: 100;

  input {
    position: absolute;
    opacity: 0;
    cursor: pointer;
    height: 0;
    width: 0;
  }

  .selector {
    position: absolute;
    border: .2rem solid currentColor;
    border-radius: 50%;
    inset: 0;
    margin: auto;
  
    &--black {
      background: #000;
    }

    &--green {
      background: #196432;
    }

    &--blue {
      background: #053282;
    }

    &--red {
      background: #e10f1e;
    }

  }

}
</style>
