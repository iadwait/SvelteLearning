<script>
    let todos = [];
    let newTodo = "";
</script>

<h3>TODO List</h3>

<input type="text" bind:value={newTodo} placeholder="Add task" />
<button on:click={() => {
    if(newTodo) {
        todos = [...todos, newTodo];
        newTodo = "";
    }
    }}>Add Task</button>

<ul>
    {#each todos as todo, index}
        <li>
            {todo}
            <button on:click={() => {
                    todos.splice(index, 1); 
                    todos = [...todos];
                }}>Delete</button>
        </li>
    {/each}
</ul>

{#if todos.length === 0}
    <p>No Todo's added !!</p>
{/if}