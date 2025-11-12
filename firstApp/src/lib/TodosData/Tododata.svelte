<script>
    import { onMount } from "svelte";
    let todos = [];
    let postDataResponse = {};
    onMount(async ()=> {
        const res = await fetch('https://jsonplaceholder.typicode.com/todos/');
        todos = await res.json();
        sendData();
    });

    async function sendData() {
        const data = {"title": "My Post", "body": "Test Body", "userId": 1 }
        const res = await fetch('https://jsonplaceholder.typicode.com/posts',{
            method: "POST",
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify(data)
        });
        const result = await res.json();
        postDataResponse = result;
        console.log(result);
    }
</script>

<h2>Todo List</h2>
<p>Get Api</p>
{#if todos.length === 0}
    <p>Loading...</p>
{:else}
    <ul>
        {#each todos.slice(0, 10) as todo}
            <li>
                <strong>{todo.title}</strong> - {todo.completed ? '✅' : '❌'}
            </li>
        {/each}
    </ul>
{/if}

<p>Post Api</p>
{#if Object.keys(postDataResponse).length === 0}
    <p>Api Call in progress or empty results</p>
{:else}
    <pre>{JSON.stringify(postDataResponse, null, 2)}</pre>
{/if}