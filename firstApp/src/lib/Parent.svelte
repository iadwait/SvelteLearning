<script>
    import Child from './child.svelte';
    let userName = "Adwait Barkale";
</script>

<h3>This is Parent Component</h3>
<Child name={userName} />