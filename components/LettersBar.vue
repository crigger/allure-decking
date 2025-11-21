<template>
  <div class="letters-bar">
      <div class="title">
        <span v-for="(char, index) in formattedWords" :key="index" :class="char === ' ' ? 'space' : 'letter'">
          {{ char === ' ' ? '\u00A0' : char }}
        </span>
      </div>
  </div>
</template>

<script>
export default {
	props: {
		words: {
			type: String,
			default: ''
		}
	},
	computed: {
		formattedWords() {
			return this.words.split('')
		},
	},
}
</script>

<style lang="scss" scoped>
.letters-bar {
  background: var(--white, #fff);
  color: var(--black, #000);
  border-bottom: .2rem solid currentColor;
  border-top: .2rem solid currentColor;

  align-items: center;
  display: flex;
  justify-content: center;
  position: relative;
  padding: 1em;
  width: 100%;
}

.title {
  color: var(--black, #000);
  display: flex;
  flex: 1;
  justify-content: space-between;
  font-family: monospace;
  font-weight: bolder;
  text-transform: uppercase;
  position: relative;

  > span {
    background: var(--white, #fff);
    display: flex;
    justify-content: center;
    text-align: center;
    padding: 0 .5em;
    position: relative;
  }

  &::before {
    background: var(--black, #000);
    content: '';
    height: .2rem;
    inset: 0;
    margin: auto;
    position: absolute;
  }

}
</style>
