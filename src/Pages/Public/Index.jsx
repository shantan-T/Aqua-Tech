import React, { useEffect } from "react";
import { Suspense } from "react";
import { LoadingOutlined } from "@ant-design/icons";
import { Route, Routes, useLocation } from "react-router-dom";


const PageNotFound = React.lazy(() => import("../PageNotFound/Index"));
const LandingPage = React.lazy(() => import("./LandingPage/Index"));
const About = React.lazy(() => import("./About/Index"));
const Contact = React.lazy(() => import("./Contact/Index"));


const Products = React.lazy(() => import("./Products/Index"));
const Services = React.lazy(() => import("./Services/Index"));
import ScrollToTop from "../../components/utils/ScrollToTop";
import AquaHeader from "../../components/layout/AquaHeader";

const Index = () => {
  const location = useLocation();





  return (
    <>
      <ScrollToTop />
      <AquaHeader />
      <Suspense
        fallback={
          <div className="text-center mt-10">
            <LoadingOutlined />
          </div>
        }
      >
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />

          <Route path="/products" element={<Products />} />
          <Route path="/services" element={<Services />} />
          <Route path="*" element={<PageNotFound />} /> {/* Catch-all 404 */}
        </Routes>
      </Suspense>
    </>
  );
};
export default Index;
