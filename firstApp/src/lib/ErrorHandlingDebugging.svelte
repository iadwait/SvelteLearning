<script>
    import { onMount } from "svelte";

    let errorMessage = '';

    onMount(()=> {
        loadData();
    });

    async function loadData() {
        try {
            const res = await fetch('https://jsonplaceholder.typicode.com/invalid-endpoint');
            console.log('Response = ', res);
            if (!res.ok) {
                throw new Error('Failed to fetch');
            }
            const data = await res.json();
        } catch (err) {
            errorMessage = err.message;
        }
    }
</script>

{#if errorMessage}
    <p style="color: red">Error Message - {errorMessage}</p>
{/if}