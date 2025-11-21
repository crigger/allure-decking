<template>
  <div class="testimonials">
    <div class="testimonials__inner">
      <h3 class="testimonials__title">
        <span>Customer Reviews</span>
      </h3>
      
      <div class="testimonials__list">
        <div 
          v-for="(testimonial, index) in testimonials" 
          :key="index"
          class="testimonials__item"
        >
          <div class="testimonials__card">
            <div class="testimonials__header">
              <div class="testimonials__initial">
                {{ testimonial.initial }}
              </div>
              <div class="testimonials__rating">
                <svg 
                  v-for="i in 5" 
                  :key="i"
                  viewBox="0 0 50 50" 
                  class="testimonials__star"
                >
                  <path d="m25,1 6,17h18l-14,11 5,17-15-10-15,10 5-17-14-11h18z" fill="#FBCF1E" />
                </svg>
              </div>
            </div>
            
            <div class="testimonials__content">
              <p class="testimonials__text">
                "{{ testimonial.text }}"
              </p>
              
              <div class="testimonials__footer">
                <p class="testimonials__author">
                  <strong>{{ testimonial.author }}</strong> — {{ testimonial.date }}
                </p>
                <a 
                  v-if="testimonial.link"
                  :href="testimonial.link" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  class="testimonials__link"
                >
                  Read full review
                  <svg viewBox="0 0 24 24" fill="currentColor" width="1em" height="1em" class="testimonials__link-icon">
                    <path fill-rule="evenodd" d="M7.861 4.125c-.335-.293-.84-.039-.84.424L7 19.362c0 .446.481.697.811.424l8.693-7.203a.56.56 0 0 0 .011-.836L7.861 4.125z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
const testimonials = [
	{
		initial: 'J',
		text: 'Very professional but also very easy to work with, discuss concerns, and treated us like family.',
		author: 'Melinda Mays',
		date: '9/21/2025',
		link: 'https://share.google/e9gOgjSbOmqD7FTap'
	},
	{
		initial: 'V',
		text: 'I simply cannot recommend Allure Decking strongly enough, we had an all around wonderful experience and our deck turned out so beautifully, on time and well priced.',
		author: 'Vicki Tung',
		date: '8/17/2025',
		link: 'https://share.google/fSgF5d7JqdGPbzEQA'
	},
	{
		initial: 'R',
		text: 'Manuel did an amazing job at our home in Vinton. He was fast, communicative, and we can\'t recommend him enough.',
		author: 'Rayne MacPhee',
		date: '10/14/2024',
		link: 'https://share.google/X8aRiFjJcn3nCAJjg'
	},
	{
		initial: 'R',
		text: 'It was a pleasure working with him and we wouldn\'t hesitate to hire him for any future construction projects.',
		author: 'Ronald Gordon',
		date: '8/10/2024',
		link: 'https://share.google/L4tgCO21v43iDFqvD'
	},
	{
		initial: 'T',
		text: 'Very professional and cleaned up the area everyday when done for the day.',
		author: 'Teresa Pence',
		date: '8/14/2023',
		link: 'https://share.google/25q4GEFbiYTyqJZz3'
	}
]
</script>

<style lang="scss">
.testimonials {
  background: var(--white, #fff);
  color: var(--black, #000);
  padding: 2rem 1rem 2rem 3rem;
  width: 100%;
  position: relative;
}

.testimonials__inner {
  display: flex;
  flex-direction: column;
  gap: 2rem;

  @media screen and (min-width: 1024px) {
    gap: 4rem;
  }
}

.testimonials__title {
  margin-top: 1rem;
  margin-left: 2rem;
  letter-spacing: .01em;
  
  @media screen and (min-width: 1024px) {
    margin-top: 3rem;
  }
}

.testimonials__list {
  display: flex;
  flex-direction: column;
  gap: 2rem;
  padding: 0 1rem;

  @media screen and (min-width: 1024px) {
    gap: 3rem;
    max-width: 80rem;
    margin: 0 auto;
  }
}

.testimonials__item {
  width: 100%;
}

.testimonials__card {
  background: var(--white, #fff);
  border: 1px solid rgba(0, 0, 0, 0.1);
  padding: 2rem;
  position: relative;

  // clip-path: polygon(0% var(--notchSize), var(--notchSize) 0%, calc(100% - var(--notchSize)) 0%, 100% var(--notchSize), 100% calc(100% - var(--notchSize)), calc(100% - var(--notchSize)) 100%, var(--notchSize) 100%, 0% calc(100% - var(--notchSize)));

  @media screen and (min-width: 1024px) {
    padding: 3rem;
  }
}

.testimonials__header {
  display: flex;
  align-items: center;
  gap: 1.5rem;
  margin-bottom: 1.5rem;
}

.testimonials__initial {
  width: 3rem;
  height: 3rem;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--purple, #3c2550);
  color: var(--white, #fff);
  border-radius: 50%;
  font-size: 1.5rem;
  font-weight: bold;
  flex-shrink: 0;

  @media screen and (min-width: 1024px) {
    width: 4rem;
    height: 4rem;
    font-size: 2rem;
  }
}

.testimonials__rating {
  display: flex;
  gap: 0.25rem;
}

.testimonials__star {
  width: 1.25rem;
  height: 1.25rem;
  flex-shrink: 0;
}

.testimonials__content {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.testimonials__text {
  font-size: 1rem;
  line-height: 1.6;
  margin: 0;

  @media screen and (min-width: 1024px) {
    font-size: 1.125rem;
  }
}

.testimonials__footer {
  margin-top: 1rem;
  padding-top: 1rem;
  border-top: 1px solid rgba(0, 0, 0, 0.1);
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.testimonials__author {
  font-size: 0.875rem;
  margin: 0;
  color: rgba(0, 0, 0, 0.7);

  strong {
    color: var(--black, #000);
  }
}

.testimonials__link {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  color: var(--purple, #3c2550);
  text-decoration: none;
  font-size: 0.875rem;
  font-weight: 500;
  transition: opacity 0.2s;

  &:hover {
    opacity: 0.7;
  }

  &:focus {
    outline: 2px solid var(--purple, #3c2550);
    outline-offset: 2px;
  }
}

.testimonials__link-icon {
  width: 1em;
  height: 1em;
  flex-shrink: 0;
}
</style>