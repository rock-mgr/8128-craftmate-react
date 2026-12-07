import { useState } from 'react'

export default function PlannerPage() {
  const [idea, setIdea] = useState('')
  const [color, setColor] = useState('')
  const [occasion, setOccasion] = useState('')
  const [plan, setPlan] = useState(null)

  function handleSubmit(event) {
    event.preventDefault()
    setPlan({ idea: idea.trim(), color, occasion })
  }

  return <section className="planner-card">
    <p className="eyebrow">CRAFT PLANNER</p>
    <h1>Plan a craft</h1>
    <p>Enter an idea and choose options to make a simple project brief.</p>
    <form onSubmit={handleSubmit}>
      <label htmlFor="idea">What would you like to make?</label>
      <input id="idea" value={idea} onChange={event => setIdea(event.target.value)} placeholder="A handmade decoration" />
      <label htmlFor="color">Choose a colour</label>
      <select id="color" value={color} onChange={event => setColor(event.target.value)}>
        <option value="">Choose a colour</option>
        <option>Red</option><option>Blue</option><option>Green</option><option>Pink</option>
      </select>
      <label htmlFor="occasion">Choose an occasion</label>
      <select id="occasion" value={occasion} onChange={event => setOccasion(event.target.value)}>
        <option value="">Choose an occasion</option>
        <option>New Year</option><option>Christmas</option><option>Anniversary</option>
      </select>
      <button type="submit" disabled={!idea.trim() && !color && !occasion}>Create project brief</button>
    </form>
    {plan && <aside className="plan-result" aria-live="polite">
      <h2>Your project brief</h2>
      <p>Idea: {plan.idea || 'Not specified'}</p>
      <p>Colour: {plan.color || 'Not specified'}</p>
      <p>Occasion: {plan.occasion || 'Not specified'}</p>
    </aside>}
  </section>
}
