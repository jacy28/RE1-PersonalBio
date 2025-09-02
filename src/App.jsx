import { useState } from 'react'
import PersonalBio from './components/PersonalBio'

function App() {

  return (
    
      <div>
        <PersonalBio 
           name="Christy Methila"
           age={25}
           bio="I'm a Python Full Stack Developer."
        />
      </div>

  )
}

export default App;
