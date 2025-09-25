import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Container } from 'react-bootstrap';
import Header from './components/Header';
import Footer from './components/Footer';
import PageBackground from './components/PageBackground';
import ThemeProvider from './context/ThemeContext';
import PrivateRoute from './components/PrivateRoute';
import HomeScreen from './pages/HomeScreen';
import CatalogScreen from './pages/CatalogScreen';
import ProductScreen from './pages/ProductScreen';
import CartScreen from './pages/CartScreen';
import LoginScreen from './pages/LoginScreen';
import RegisterScreen from './pages/RegisterScreen';
import ShippingScreen from './pages/ShippingScreen';
import PaymentScreen from './pages/PaymentScreen';
import PlaceOrderScreen from './pages/PlaceOrderScreen';
import OrderScreen from './pages/OrderScreen';
import UserDashboardScreen from './pages/UserDashboardScreen';
import AdminDashboardScreen from './pages/AdminDashboardScreen';
import TestPage from './pages/TestPage';
import MinimalPage from './pages/MinimalPage';
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';

// Wrapper component to use useLocation hook
const AppContent = () => {
  return (
    <div className="d-flex flex-column min-vh-100">
      <PageBackground />
      <Header />
      <main className='py-3 flex-grow-1'>
        <Container>
          <Routes>
            <Route path="/" element={<HomeScreen />} />
            <Route path="/search/:keyword" element={<HomeScreen />} />
            <Route path="/shop" element={<CatalogScreen />} />
            <Route path="/shop/new" element={<CatalogScreen />} />
            <Route path="/category/:categoryId" element={<CatalogScreen />} />
            <Route path="/minimal" element={<MinimalPage />} />
            <Route path="/test" element={<TestPage />} />
            <Route path="/product/:id" element={<ProductScreen />} />
            <Route path="/cart" element={<CartScreen />} />
            <Route path="/cart/:id" element={<CartScreen />} />
            <Route path="/login" element={<LoginScreen />} />
            <Route path="/register" element={<RegisterScreen />} />
            <Route path="/shipping" element={
              <PrivateRoute>
                <ShippingScreen />
              </PrivateRoute>
            } />
            <Route path="/payment" element={
              <PrivateRoute>
                <PaymentScreen />
              </PrivateRoute>
            } />
            <Route path="/placeorder" element={
              <PrivateRoute>
                <PlaceOrderScreen />
              </PrivateRoute>
            } />
            <Route path="/order/:id" element={
              <PrivateRoute>
                <OrderScreen />
              </PrivateRoute>
            } />
            <Route path="/dashboard" element={
              <PrivateRoute>
                <UserDashboardScreen />
              </PrivateRoute>
            } />
            <Route path="/admin/dashboard" element={
              <PrivateRoute adminOnly={true}>
                <AdminDashboardScreen />
              </PrivateRoute>
            } />
          </Routes>
        </Container>
      </main>
      <Footer />
    </div>
  );
};

function App() {
  return (
    <ThemeProvider>
      <Router>
        <AppContent />
      </Router>
    </ThemeProvider>
  );
}

export default App;
