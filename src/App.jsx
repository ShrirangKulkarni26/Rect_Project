import {lazy, Suspense} from "react";
import {BrowserRouter, Routes, Route} from "react-router-dom"
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import Header from "./components/Header.jsx";
import Home from "./pages/Home.jsx";

//importing the items layout, category picker and sub elements of the items page
import ItemsLayout, {CategoryPicker} from "./pages/Itemlist.jsx";
import Gadgets from "./pages/ItemSubElements/Gadgets.jsx"
import FashionElements from "./pages/ItemSubElements/FashionElements.jsx"
import HomeElements from "./pages/ItemSubElements/HomeElements.jsx"
import SportElements from "./pages/ItemSubElements/SportElements.jsx"

import Profile from "./pages/Profile.jsx";
// Not routed yet; kept for future use (pre-existing).
// eslint-disable-next-line no-unused-vars
const ErrorComponent = lazy(()=>import("./pages/ErrorPage.jsx"));
import {AuthProvider} from "./context/AuthProvider.jsx";

//Lazy Loading
const DashBoard = lazy(() => import("./pages/Dashboard.jsx"));
const Login = lazy(() => import("./pages/Login.jsx"));
const Payment = lazy(() => import("./pages/Payment.jsx"));
const Footer = lazy(()=>import('./components/CartFooter.jsx'));

const dotClass = "inline-block motion-safe:animate-pulse";

function App() {
  return (
    <>
        <BrowserRouter>
         <AuthProvider>
          <Header />
          {/*Suspense added*/}
          <Suspense fallback={
            <div className="flex min-h-[60vh] flex-1 flex-col items-center justify-center gap-5" role="status" aria-live="polite">
              <div className="size-14 animate-spin rounded-full border-[5px] border-emerald-600/15 border-t-emerald-600 border-r-emerald-600 shadow-[0_0_24px] shadow-emerald-600/15 motion-reduce:[animation-duration:2.5s] dark:border-emerald-400/15 dark:border-t-emerald-400 dark:border-r-emerald-400" />
              <p className="text-base font-medium tracking-[2px] text-slate-900 uppercase dark:text-white">
                Loading<span className={dotClass}>.</span><span className={`${dotClass} [animation-delay:200ms]`}>.</span><span className={`${dotClass} [animation-delay:400ms]`}>.</span>
              </p>
            </div>
          }>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
                <Route path="*" element={<ErrorComponent />} />
                <Route path="/items" element={<ItemsLayout />} >
                    <Route index element={<CategoryPicker />} />
                    <Route path="gadgets" element={<Gadgets />} />
                    <Route path="fashion" element={<FashionElements />} />
                    <Route path="home" element={<HomeElements />} />
                    <Route path="sports" element={<SportElements />} />
                </Route>
              <Route element={<ProtectedRoute/>}>
                  <Route path="/dashboard" element={<DashBoard />} >
                  </Route>
                <Route path="/payment" element={<Payment />} />
                <Route path="/profile" element={<Profile/>} />
              </Route>
            </Routes>
              <Footer />
          </Suspense>
         </AuthProvider>
        </BrowserRouter>
    </>
  )
}

export default App
