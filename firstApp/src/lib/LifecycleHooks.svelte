<script>
    import { onMount, beforeUpdate, afterUpdate } from "svelte";
    let count = 0;
    let beforeMountmessage = '';
    let afterMountMessage = '';

    // Runs once when the component is first rendered
    onMount(() => {
        console.log("Component has been mounted");
        const timer = setInterval(() => count += 1, 1000);
        // cleanup
        return () => clearInterval(timer);
    });

    // Runs before DOM updates (when 'count' changes)
    beforeUpdate(() => {
        console.log("Before update: Count is about to change to", count + 1);
        beforeMountmessage = "Before update: Count is about to change to " + (count + 1);
    });

    // Runs after DOM updates
    afterUpdate(() => {
        console.log("After update: Count has changed to", count);
        afterMountMessage = "afterUpdate called: Count is " + count;
    });

</script>

<h1>Lifecycle hooks (onMount, beforeUpdate, afterUpdate)</h1>
<h3>Count: {count}</h3>
<h3>{beforeMountmessage}</h3>
<h3>{afterMountMessage}</h3>
