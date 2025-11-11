<div class="mycard">
    <header class="mycard-header">
        <slot name="header"></slot>
    </header>

    <section class="mycard-section">
        <slot></slot>
    </section>

    <footer class="mycard-footer">
        <slot name="footer"></slot>
    </footer>
</div>

<style>
    .mycard {
    border: 1px solid #ccc;
    border-radius: 8px;
    background: #f9f9f9;
    width: 300px;
    margin: 1rem;
  }
  .mycard-header, .mycard-footer {
    background: #eee;
    padding: 0.5rem 1rem;
    font-weight: bold;
  }
  .mycard-section {
    padding: 1rem;
  }
</style>