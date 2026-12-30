import { useState } from 'react'

const tabs = {
  Phone: (
    <p>
      <strong>Cell:</strong> <span>507-530-4551</span>
    </p>
  ),
  Email: (
    <p>
      <strong>General:</strong> <a href="mailto:ericgbruns@gmail.com">ericgbruns@gmail.com</a>
    </p>
  ),
  Address: (
    <p>
      Eric Bruns - Owner of Bruns Headering Inc. <br />
      525 South Byron Ave <br />
      Tea, SD 57064
    </p>
  ),
}

export default function Contact() {
  const [selected, setSelected] = useState('Phone')

  return (
    <>
      <title>Contact</title>
      <h1>Contact</h1>
      <br />
      <div className="tabs" role="tablist">
        {Object.keys(tabs).map((name) => (
          <button
            type="button"
            role="tab"
            key={name}
            id={`tab-${name}`}
            aria-selected={selected === name}
            aria-controls="tab-panel"
            onClick={() => setSelected(name)}
          >
            {name}
          </button>
        ))}
      </div>
      <div className="tab-panel" role="tabpanel" id="tab-panel" aria-labelledby={`tab-${selected}`}>
        {tabs[selected]}
      </div>
    </>
  )
}
