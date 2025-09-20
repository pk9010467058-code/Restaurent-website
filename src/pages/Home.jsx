import Layout from "../components/layout"
import { Link } from "react-router-dom"
import Image from "../Images/banner.jpeg"
import "../styles/HomeStyles.css"
function PageNotFound(){

    return (
        <>
            <Layout>
               <div className="Home"  style={{backgroundImage:`url(${Image})`}}>
                <div className="HeadingContainer">
                    <h1>Food Website</h1>
                    <p>Best Food In India</p>
                    <Link to="./Menu">
                    <button>
                     Order Now
                    </button>
                    </Link>
                </div>
               </div>
            </Layout>
       </>
          
    )
}
export default PageNotFound