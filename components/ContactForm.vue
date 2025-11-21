<template>
<div class="contact">
  <span class="contact__title">
      <span class="h1">Get in touch</span>
  </span>
  <div class="form-holder">
    <form 
    name="contact" 
    action="/thanks" 
    method="post" 
    netlify
    netlify-honeypot="bot-field"
    autocomplete="off"
  >
      <input type="hidden" name="form-name" value="contact">
      <div class="name">  
        <div class="form__inner">  
          <label for="name">Name:</label>
          <input id="name" type="text" name="name" required data-lpignore="true">
        </div>
        <div class="form__inner">
          <label for="email">Email:</label>
          <input id="email" type="email" name="email" required data-lpignore="true">
        </div>
      </div>
      <div class="form__inner">
        <label for="message">Message:</label>
        <textarea id="message" name="message" rows="8" required />
      </div>
      <button type="submit" value="Send message">
        Send
      </button>
    </form>
  </div>
</div>
</template>

<style scoped>
.contact {
	background: var(--white, #fff);
	color: var(--black, #000);

  border-bottom: 3px solid currentColor;

	display: flex;
	flex-direction: column;
	justify-content: flex-end;
	overflow: hidden;
  padding: 1rem 1rem 3rem 2rem;
	position: relative;
  z-index: 10;
}

.contact__title {
  border-bottom: .2rem solid currentColor;
  text-align: center;
  /* font-size: 1rem; */
  /* line-height: 1.5; */
  /* text-align: right; */
  /* padding: 1.2rem; */
}

.contact__title span {
  display: block;
  padding: 4rem 1rem 2rem;
}

.message {
	align-items: center;
	display: flex;
	flex: 1;;
	flex-direction: column;
	font-size: 16px;
	font-weight: bold;
	gap: 6px;
	justify-content: center;
	letter-spacing: .1em;
  line-height: 1.5;
	text-transform: uppercase;
	padding: 60px 24px 60px;
	position: relative;
  text-align-last: center;
	z-index: 1;
}

.form-holder {
  align-items: center;

	display: flex;
	flex: 1;
	flex-direction: column;
	font-weight: bold;
	justify-content: center;
	letter-spacing: .1em;
	padding: 2rem 1rem;
	position: relative;
  /* width: 100%; */
	z-index: 1;
}

form {
  background: var(--white);
  /* border-radius: 1rem; */
  color: var(--green);
  display: flex;
  flex: 1;
  flex-direction: column;
  font-size: 1rem;
  gap: 2rem;

  /* max-width: 60rem; */


  position: relative;
  text-transform: uppercase;
  z-index: 1;
  width: 100%
}

form div {
  display: flex;
  gap: 1.2rem;
}

label {
  min-width: 100px;
}

.name {
  display: flex;
  flex-direction: column;
  gap: 2rem;

  @media screen and (min-aspect-ratio: 1/1) {
    flex-direction: row;
  }
}

.name > div {
  flex: 1;
}

.form__inner {
  display: flex;
  flex-direction: column;
  gap: .5rem;
}

.form__inner > div {
    display: none !important;
  }

  .form__inner label, .form__inner input, .form__inner textarea {
    display: block !important;
  }

  input,
  textarea {
    all: unset;
    border: .2rem solid currentColor;
    flex: 1;
    padding: 1rem;
  }

  input:focus,
  textarea:focus {
    border: .2rem solid var(--white, transparent);
  }

  button {
    -webkit-box-shadow: none;
    -moz-box-shadow: none;
    box-shadow: none;
    -webkit-appearance:none;
    -webkit-appearance: none;
    -moz-appearance: none;


    align-items: center;
    background: var(--black, #000);
    /* border-bottom-left-radius: 1rem; */
    /* border-bottom-right-radius: 1rem; */
    /* border: .2rem solid var(--black, #000); */
    /* border-radius: 1rem; */
    color: var(--white, #fff);
    cursor: pointer;
    appearance: none;
    outline: none;
    display: flex;
    flex: 1;
    flex-direction: column;
    font-family: monospace;
    font-size: 1rem;
    font-weight: bold;
    gap: .5rem;
    justify-content: center;
    letter-spacing: .2em;
    text-transform: uppercase;
    overflow: hidden;
    /* margin: 0 2rem; */
    padding: 1.5rem 2rem;
    width: 100%;


    clip-path: polygon(0% var(--notchSize), var(--notchSize) 0%, calc(100% - var(--notchSize)) 0%, 100% var(--notchSize), 100% calc(100% - var(--notchSize)), calc(100% - var(--notchSize)) 100%, var(--notchSize) 100%, 0% calc(100% - var(--notchSize)));
  }

  button:hover,
  button:focus {
    background: var(--white, #fff);
    color: var(--black, #000);
  }
</style>
