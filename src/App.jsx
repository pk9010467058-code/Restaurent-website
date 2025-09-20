import React from "react"
import {BrowserRouter ,Routes ,Route} from "react-router-dom";
import Home from "./pages/Home";
import Menu from "./pages/Menu";
import About from "./pages/about";
import Contact from "./pages/contactUs";
import PageNotFound from "./pages/pageNotFound"
function App(){
  return(
     <>
      <div>
     <BrowserRouter>
         <Routes>
           <Route  path ="/" element={<Home/>}/>
           <Route  path ="/menu" element={<Menu/>}/>
           <Route  path ="/about" element={<About/>}/>
           <Route path ="/contact" element={<Contact/>}/>
           <Route path ="/pageNotFound" element={<PageNotFound/>}/>
         </Routes>
        </BrowserRouter>
      </div>
     </>
  )
}
export default App