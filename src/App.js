import img1 from './logo.svg';
import './App.css'
import { Link } from 'react-router-dom';
function App()
{
    return(
       
          <>
         {/* 4 */}
            {/* <a></a> */}
            <Link to="/">Home</Link>
            <Link to="/about">About</Link>
            <Link to="/product">Product</Link>

          </>
    )
}

export default App;