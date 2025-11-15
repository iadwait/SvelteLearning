<script>
	import Parent from '$lib/parent.svelte';
	import TODOList from '$lib/MiniTODOList/TODOList.svelte';
	import { storeCount, doubleStoreCount } from '$lib/store.js';
	import { time } from '$lib/store.js';
	import LifecycleHooks from '$lib/LifecycleHooks.svelte';
	import Card from '$lib/Slots/Slot.svelte';
	import MultipleSlots from '$lib/Slots/MultipleSlots.svelte';
	import TODOData from '$lib/TodosData/Tododata.svelte'
    import Tododata from '$lib/TodosData/Tododata.svelte';
	import ErrorHandlingDebugging from '$lib/ErrorHandlingDebugging.svelte';
	let message = "Welcome to Svelte Learning!";
	let count = 0;
	$: doubleCount = count * 2;
	let name = "";
	let loggedIn = false;
	let fruits = ["Apple", "Banana", "Orange", "Mango"];
</script>

<h1>{message}</h1>

<h4>-------------------------------------------------------</h4>
<h2>Reactivity</h2>
<button on:click={() => count++}>Count: {count}</button>
<p>Double: {doubleCount}</p>

<h4>-------------------------------------------------------</h4>
<h2>Props and component communication - Pass data between components</h2>
<Parent/>

<h4>-------------------------------------------------------</h4>
<h2>Event handling & two-way binding in Svelte</h2>
<p>On click event</p>
<button on:click={() => count++}>Count: {count}</button>
<p>Two way binding</p>
<input type="text" bind:value={name} />
<p>Hello, {name}!</p>
<h4>-------------------------------------------------------</h4>
<h2>Conditional Rendering & Loops in Svelte</h2>
<button on:click={() => loggedIn=!loggedIn}>Toggle LoggedIn: {loggedIn}</button>
{#if loggedIn}
	<p>Logged In</p>
{:else}
<p>Not Logged In</p>
{/if}

<p>Loops #each</p>
<ul>
	{#each fruits as fruit, index}
		<li>{index + 1}: {fruit}</li>
	{/each}
</ul>
<h4>-------------------------------------------------------</h4>
<h2>Mini Project with Basic Concepts</h2>
<TODOList />
<h4>-------------------------------------------------------</h4>
<h2>Store</h2>
<h4>Writable Store</h4>
<button on:click={() => {storeCount.update(n => n + 1)}}>Increment count present in store</button>
<!-- $ below is auto subscribe means connect and fetch live value from store -->
<p>StoreCount: {$storeCount}</p> 

<h4>Readable Store</h4>
<p>Current time: {$time.toLocaleTimeString()}</p>

<h4>Derived Store</h4>
<p>DoubleStoreCount: {$doubleStoreCount}</p>
<h4>-------------------------------------------------------</h4>
<LifecycleHooks />
<h4>-------------------------------------------------------</h4>
<h2>Slots and component composition</h2>
<p>Default Slots</p>
<Card>
	<h2>Simple Card</h2>
  	<p>This is some default slot content.</p>
</Card>

<p>Multiple Named Slots</p>
<MultipleSlots>
	<h3 slot="header">Weather Report</h3>
 	<p>Today is sunny with a high of 25°C.</p>
 	<small slot="footer">Last updated 10 mins ago</small>
</MultipleSlots>
<h4>-------------------------------------------------------</h4>
<h2>Fetching data (APIs, async/await)</h2>
<Tododata />
<h4>-------------------------------------------------------</h4>
<h2>Error handling & debugging tools</h2>
<ErrorHandlingDebugging />
<h4>-------------------------------------------------------</h4>