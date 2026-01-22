import React from 'react'
import './NewBooking.css'
function NewBooking() {
  return (
    <div>
      <header>
        <h1>ShipFast – Master UI Styles</h1>
        <button onclick="toggleMode()">Toggle Light / Dark</button>
      </header>

      <section>
        <h2>Backgrounds</h2>
        <div class="box bg-auth">Auth Background</div>
        <div class="box bg-landing">Landing Background</div>
        <div class="box bg-dashboard">Dashboard Background</div>
        <div class="box bg-cta">CTA Background</div>
      </section>

      <section>
        <h2>Cards</h2>
        <div class="row">
          <div class="card">Default Card</div>
          <div class="card hover">Hover Card</div>
        </div>
      </section>

      <section>
        <h2>Buttons</h2>
        <div class="row">
          <button class="btn">Primary</button>
          <button class="btn hover">Hover</button>
          <button class="btn disabled">Disabled</button>
        </div>
      </section>

      <section>
        <h2>Status Buttons</h2>
        <div class="row">
          <button class="btn success">Success</button>
          <button class="btn warning">Warning</button>
          <button class="btn error">Error</button>
        </div>
      </section>

      <section>
        <h2>Text Colors</h2>
        <p class="text-main">Main Text</p>
        <p class="text-muted">Muted Text</p>
        <a href="#" class="text-link">Link Text</a>
      </section>
    </div>
  )
}

export default NewBooking