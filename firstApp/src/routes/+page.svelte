<script>
	let message = "Welcome to Svelte Learning!";
	let count = 0;
	$: doubleCount = count * 2;
</script>

<h1>{message}</h1>
<h4>-------------------------------------------------------</h4>
<h2>Reactivity</h2>
<button on:click={() => count++}>Count: {count}</button>
<p>Double: {doubleCount}</p>

<h4>-------------------------------------------------------</h4>