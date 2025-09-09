const App = () => {
  let name = "shamodha"

  // JSX: JavaScript XML
  return (
    <>
      {console.log("")}
      <h1>{name}</h1>
      <h1
        style={{
          backgroundColor: "#000"
        }}
      >
        Hello, react
      </h1>
      <h2 className="test">RAD Day 01</h2>
    </>
  )
}

export default App
