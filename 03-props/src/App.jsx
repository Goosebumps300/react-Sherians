import React from 'react'
import Card from './components/Card'

const App = () => {
  return (
    <>
    <div className="parent">
      <Card name="Sandipan Debanath" age={23} occupation="Software Engineer" image="https://images.unsplash.com/photo-1691265045209-707cec1a9fe5?q=80&w=855&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" />
      <Card name="Kinjal Debnath" age={21} occupation="Lawer" image="https://plus.unsplash.com/premium_photo-1796756293332-e7f025648d22?q=80&w=715&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"/>
      <Card name="Dipesh Debnath" age={24} occupation="Doctor" image="https://images.unsplash.com/photo-1788543733174-0cb17568713c?q=80&w=765&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"/>
      <Card name="Hriddhiman Debnath" age={13} occupation="Student" image="https://images.unsplash.com/photo-1733858864100-138aaea0917b?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" />

    </div>

    </>
  )
}

export default App