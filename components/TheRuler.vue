<template>
    <div class="ruler-wrapper">
        <div class="ruler">
            <ul class="ruler-x">
                <li></li><li></li><li></li><li></li><li></li><li></li><li></li><li></li><li></li><li></li><li></li><li></li><li></li><li></li><li></li><li></li><li></li><li></li><li></li><li></li><li></li><li></li><li></li><li></li><li></li>
            </ul>
            <ul class="ruler-y">
                <li></li><li></li><li></li><li></li><li></li><li></li><li></li><li></li><li></li><li></li><li></li><li></li><li></li><li></li><li></li><li></li><li></li><li></li><li></li><li></li><li></li><li></li><li></li><li></li><li></li>
            </ul>
        </div>
    </div>
</template>

<script>
export default {
	
}
</script>

<style lang="scss">
.ruler-wrapper {
    position: fixed;
    top: calc(5rem + 1px);
    left: 0;
    right: 0;
    height: calc(100svh - 5.5rem);
    // bottom: 0;
    z-index: 100;
	pointer-events: none;
	user-select: none;
	// mix-blend-mode: difference;
	mix-blend-mode: exclusion;
}

.ruler {
	--ruler-color: #c295b9;
	// --ruler-color: #fff;
	
	--ruler-num-c: var(--ruler-color, #fff);
	--ruler-num-fz: .75rem;
	--ruler-num-pi: 0.75ch;
	--ruler-unit: .125rem;
	--ruler-x: 1;
	--ruler-y: 1;

	--ruler1-bdw: 2px;
	--ruler1-c:  var(--ruler-color, #fff);
	--ruler1-h: .375rem;
	--ruler1-space: 5;

	--ruler2-bdw: 2px;
	--ruler2-c:  var(--ruler-color, #fff);
	--ruler2-h: 1.375rem;
	--ruler2-space: 50;


position: absolute;
top: 0;
left: 0;
right: 0;
bottom: 0;

//   background-attachment: fixed;
	background-image:
		linear-gradient(90deg, var(--ruler1-c) 0 var(--ruler1-bdw), transparent 0),
		linear-gradient(90deg, var(--ruler2-c) 0 var(--ruler2-bdw), transparent 0),
		linear-gradient(0deg, var(--ruler1-c) 0 var(--ruler1-bdw), transparent 0),
		linear-gradient(0deg, var(--ruler2-c) 0 var(--ruler2-bdw), transparent 0);
	background-position: -2px 0;
	background-repeat: repeat-x, repeat-x, repeat-y, repeat-y;
	background-size:
		calc(var(--ruler-unit) * var(--ruler1-space) * var(--ruler-x)) var(--ruler1-h),
		calc(var(--ruler-unit) * var(--ruler2-space) * var(--ruler-x)) var(--ruler2-h),
		var(--ruler1-h) calc(var(--ruler-unit) * var(--ruler1-space) * var(--ruler-y)),
		var(--ruler2-h) calc(var(--ruler-unit) * var(--ruler2-space) * var(--ruler-y));
}

/* Ruler Numbers */
.ruler-x,
.ruler-y {
	color: var(--ruler-num-c);
	counter-reset: d 0;
	display: flex;
	font-size: var(--ruler-num-fz);
	line-height: 1;
	list-style: none;
	margin: 0;
	overflow: hidden;
	padding: 0;
	position: absolute;
    z-index: 100;
}
.ruler-x {
	height: var(--ruler2-h);
	inset-block-start: 0;
	inset-inline-start: calc(var(--ruler-unit) * var(--ruler2-space));
	opacity: var(--ruler-x);
	width: 100%;
}
.ruler-y {
	flex-direction: column;
	height: 100%;
	inset-block-start: calc(var(--ruler-unit) * var(--ruler2-space));
	inset-inline-start: 0;
	opacity: var(--ruler-y);
	width: var(--ruler2-h);
}
.ruler-x li {
	align-self: flex-end;
}
.ruler-x li,
.ruler-y li {
    font-weight: bold;
	counter-increment: d var(--ruler2-space);
	flex: 0 0 calc(var(--ruler-unit) * var(--ruler2-space));
}
.ruler-x li::after {
	content: counter(d)"";
	line-height: 1;
	padding-inline-start: var(--ruler-num-pi);
}
.ruler-y li::after {
	content: counter(d)"";
	display: block;
	padding-inline-end: var(--ruler-num-pi);
	transform: rotate(-90deg) translateY(-.875rem) translateX(-.125rem);
	transform-origin: 100% 0%;
	text-align: end;
	width: 100%;
}
</style>