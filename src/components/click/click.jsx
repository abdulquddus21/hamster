import React from 'react'
import { useState } from 'react'
import "./click.css"
import hamster from '../../assets/hamster.png'
import coin from '../../assets/coin.png'
import bin from '../../assets/bin.png'
import mine from '../../assets/mine.png'
import friend from '../../assets/Group.png'
import earn from '../../assets/earn.png'
import vise from '../../assets/vite.png'
function click() {
    const [count, setCount] = useState(0)
    const [flash, setFlash] = useState(50)
 let button = document.querySelector("button");
   if (flash === 0) {
   button.disabled = true;
   }

   setInterval(() => {
    if (flash < 50) {
      setFlash(flash + 1)
    }
  }, 4000) 
  

  return (
    <div style={{background:"#2C2F35" , width:"20%", display:"flex", flexDirection:"column", alignItems:"center", padding:"20px 20px 0px 20px", margin:"0 auto", marginTop:"27px", minHeight:"90vh", borderRadius:"20px"}}>
        <h2 style={{color:"white"}}>Hamster Kombat</h2>
        <h1 style={{display:"flex", alignItems:"center"}}><img style={{height:"40px"}} src={coin} alt="" /><h1 style={{fontSize:"30px", color:"white"}}>{count}</h1></h1>
        <button className='click' 
  style={{
    padding: "9px", 
    background: "linear-gradient(181.41deg, #5155DA 1.2%, #2B2D74 65.02%)",
    borderRadius: "50%",
    border: "none",
    cursor: "pointer"
  }} 
  onClick={() => (setCount(count + 1), setFlash(flash - 1))}>
  <div style={{
    padding: "0px 50px",
    background: "linear-gradient(180deg, #35389E 0%, #1D294B 94.23%, #1C2848 98%)",
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center"
  }}>
    <img src={hamster} alt="" />
  </div>
</button>

<h2 style={{fontSize:"16px", marginTop:"35px", marginRight:"220px", color:"white"}}> <img src={vise} alt="" /> 50/{flash}</h2>

<div style={{
  display: "flex",
  gap: "5px",
  background: "linear-gradient(180deg, rgba(42, 42, 68, 0.9) 0%, rgba(28, 28, 48, 0.95) 100%)",
  borderRadius: "30px 30px 0 0",
  padding: "15px 10px 25px",
  boxShadow: "0 -10px 40px rgba(0, 0, 0, 0.5)"
}}>
  <button style={{
    cursor: "pointer",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    gap: "8px",
    padding: "12px 16px",
    border: "none",
    background: "transparent",
    borderRadius: "15px",
    flex: 1,
    transition: "all 0.3s ease"
  }}>
    <img src={bin} alt="" style={{
      width: "32px",
      height: "32px",
      filter: "drop-shadow(0 2px 4px rgba(0, 0, 0, 0.3))"
    }} /> 
    <p style={{
      margin: 0,
      fontSize: "13px",
      fontWeight: "600",
      color: "#8b8b9f"
    }}>Exchange</p>
  </button>
  
  <button style={{
    cursor: "pointer",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    gap: "8px",
    padding: "12px 16px",
    border: "none",
    background: "transparent",
    borderRadius: "15px",
    flex: 1,
    transition: "all 0.3s ease"
  }}>
    <img src={mine} alt="" style={{
      width: "32px",
      height: "32px",
      filter: "drop-shadow(0 2px 4px rgba(0, 0, 0, 0.3))"
    }} /> 
    <p style={{
      margin: 0,
      fontSize: "13px",
      fontWeight: "600",
      color: "#8b8b9f"
    }}>Mine</p>
  </button>
  
  <button style={{
    cursor: "pointer",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    gap: "8px",
    padding: "12px 16px",
    border: "none",
    background: "transparent",
    borderRadius: "15px",
    flex: 1,
    transition: "all 0.3s ease"
  }}>
    <img src={friend} alt="" style={{
      width: "32px",
      height: "32px",
      filter: "drop-shadow(0 2px 4px rgba(0, 0, 0, 0.3))"
    }} /> 
    <p style={{
      margin: 0,
      fontSize: "13px",
      fontWeight: "600",
      color: "#8b8b9f"
    }}>Friends</p>
  </button>
  
  <button style={{
    cursor: "pointer",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    gap: "8px",
    padding: "12px 16px",
    border: "none",
    background: "transparent",
    borderRadius: "15px",
    flex: 1,
    transition: "all 0.3s ease"
  }}>
    <img src={earn} alt="" style={{
      width: "32px",
      height: "32px",
      filter: "drop-shadow(0 2px 4px rgba(0, 0, 0, 0.3))"
    }} /> 
    <p style={{
      margin: 0,
      fontSize: "13px",
      fontWeight: "600",
      color: "#8b8b9f"
    }}>Earn</p>
  </button>
</div>
    </div>
  )
}

export default click