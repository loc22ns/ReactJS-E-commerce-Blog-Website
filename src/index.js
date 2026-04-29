import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import { BrowserRouter,Routes,Route} from 'react-router-dom';
import App from './App';
import reportWebVitals from './reportWebVitals';
import Blog from './blog/Blog';
import BlogDetail from './blog/BlogDetail';
import Index from './member/Index';
import Account from './member/Account';
import MyProduct from './member/MyProduct';
import AddProduct from './member/AddProduct';
import EditProduct from './member/EditProduct';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <BrowserRouter>
      <App>
        <Routes>
          <Route path='/blog/list' element={<Blog/>}/>
          <Route path='/blog/detail/:id' element={<BlogDetail/>}/>
          <Route path='/member/login-register' element={<Index />}/> 
          <Route path='/account' element={<Account/>}/> 
          <Route path='/account/product/list' element={<MyProduct/>}/>
          <Route path='/account/product/add' element={<AddProduct/>}/>
          <Route path='/account/member/product_edit/:id' element={<EditProduct/>}/>
        </Routes>
      </App>
      </BrowserRouter>
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
