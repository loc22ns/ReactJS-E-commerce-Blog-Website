import logo from './logo.svg';
import './App.css';
import Header from './layout/Header';
import Footer from './layout/Footer';
import Menuleft from './layout/Menuleft';
import { useLocation } from 'react-router-dom';
import MenuAccount from './layout/MenuAccount';

function App(props) {
  let params1 = useLocation();

  // log ra thi thay tham so caanf lays
  // console.log(params1);
  return (
    <>
      <Header />

      <section>
        <div className='container'>
          <div className='row'>
            {params1['pathname'].includes("account")? <MenuAccount/> : <Menuleft/>}
            {props.children}
            
          </div>
        </div>
      </section>


      <Footer />
    </>
  );
}

export default App;
