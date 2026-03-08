import { Routes, Route } from "react-router-dom";
import HeroSection from "./components/HeroSection";
import MainLayout from "./layouts/mainLayout";
import SignIN from "./components/SignIN";
import SignUp from "./components/SignUp";
import Service from "./components/Service";
import ProviderDetails from "./components/Provider-Details";
import { Toaster } from "@/components/ui/sonner"
import SearchService from "./components/SearchService";
import CreateServiceReq from "./components/CreateServiceReq";
import MyBookings from "./components/MyServiceRequests";
import MyServiceRequests from "./components/MyServiceRequests";


function App() {
  return (
    <>
    <Toaster position={"bottom-right"}/>
    <Routes>
      {/* routes without navbar */}
      <Route path="/signin" element={<SignIN />} />
      <Route path="/signup" element={<SignUp />} />
      <Route path="/signup/onboarding/:id" element={<ProviderDetails />} />

      {/* routes with navbar */}
      <Route element={<MainLayout />}>
        <Route path="/" element={<HeroSection />} />
        <Route path="/search" element={<SearchService/>}/>
        <Route path="/service/:category" element={<Service />} />
        <Route path="/service-req/:service" element={<CreateServiceReq/>}/>
        <Route path="/my-bookings" element={<MyServiceRequests/>}/>
      </Route>
    </Routes></>
  );
}

export default App;
