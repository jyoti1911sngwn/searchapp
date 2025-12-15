import logo from './logo.svg';
import './App.css';
import { useEffect, useState } from 'react';

function App() {
  const [inpt, setInpt] = useState("")
  const [list, setList] = useState([])
  const [srch, setSrch] = useState("")
    const [srchbouncerch, setdebounceSrch] = useState("")

  const [newSearched, newSetSearched] =useState([])
  function func(e){
    setInpt(e.target.value)
  }
  function funclick(){
    setList([...list, inpt])
    setInpt("")
  }
  function funcSeaching(e){
    setSrch(e.target.value)
  }
  useEffect(()=>{
    const timer = setTimeout(()=>{
      setdebounceSrch(srch)
    }, 5000)
    return clearTimeout(timer)
  }, [srch])
  function funSearch(){
    const searched = list.filter((val, idx)=>{
      if(val.includes(srchbouncerch)){
        return val
      }
    })
    newSetSearched(searched)
  }
  return (
    <div className="App">
      <h3>input</h3>
     <input value={inpt} onChange={func}/>
    <button onClick={funclick}>Submit</button>
    {list.map((val,idx)=>(
      <div>{val}</div>
    ))}
    <input value={srch} onChange={funcSeaching}/>
    <button onClick={funSearch}>Search</button>
    {newSearched.map((val, idx)=>(
      <div>{val}</div>
    ))}
    </div>
  );
}

export default App;
