import React from 'react';
import { Outlet } from "react-router";
// import Footer from './ui/components/common/Footer';

function App() {
  return (
     <main >
      <Outlet />
      {/* <Footer/> */}
      </main>
  );
}

export default App;