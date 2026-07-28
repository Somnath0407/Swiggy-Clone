import React from "react";
import { BrowserRouter, Route, Routes } from "react-router";
import { Provider } from "react-redux";
import { store } from "./store/store";

import Home from "./pages/Home";
import SecondaryHome from "./pages/SecondaryHome";
import Restaurant from "./pages/Restaurant";
import RestaurantMenu from "./pages/RestaurantMenu";
import Searchfood from "./pages/Searchfood";
import Checkout from "./pages/Checkout";

import Instamart from "./pages/Instamart";
import Dineout from "./pages/Dineout";
import Genie from "./pages/Genie";

export default function App() {
  return (
    <>
      <Provider store={store}>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route element={<SecondaryHome />}>
              <Route path="/restaurant" element={<Restaurant />} />
              <Route path="/city/delhi/:id" element={<RestaurantMenu />} />
              <Route path="/city/delhi/:id/search" element={<Searchfood />} />
              <Route path="/instamart" element={<Instamart />} />
              <Route path="/dineout" element={<Dineout />} />
              <Route path="/genie" element={<Genie />} />
            </Route>
            <Route path="/Checkout" element={<Checkout />} />
          </Routes>
        </BrowserRouter>
      </Provider>
    </>
  );
}
