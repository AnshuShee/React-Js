import React from 'react'
import { useState } from 'react'
//API -> fetch, then, then -> function -> api
// function -> fecth related -> btn -> user-> hit -> function call -> api -> request
//useEffect -> API , -> Behaviour(3) and Syntax
//1. UseEffect(callback function(//kaam), dependency -> [](array))
//2. syntax same, empty dependency -> []-> blank 


export default function Cardholder(Element) {
    var [name,setName] = useState(null);

return (
    //install package(library) -> terminal -> npm install react-route-dom
<div className="content">
<div className="card">
<div className='imageContainer'><img src= {Element. image} alt="" className="image" /></div>
<p className="title">{Element.title}</p>
<p className="desc">{Element.desc}</p>
<p className=""></p>
<p>{Element.num}</p>
<button className='btn' >Read More</button>
</div>
</div>

)

}