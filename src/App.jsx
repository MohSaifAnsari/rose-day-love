import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import PageOne from "./components/PageOne";
import PageTwo from "./components/PageTwo";
import PageThree from "./components/PageThree";


export default function App() {
  const [page, setPage] = useState(1);

  const myName = "Saif";
  const herName = "Chandani";

  return (
    <div className="bg-gradient-to-br from-rose-900 via-pink-700 to-red-800 min-h-screen text-white overflow-hidden">
     
      <AnimatePresence mode="wait">
        {page === 1 && <PageOne key="p1" next={() => setPage(2)} my={myName} her={herName} />}
        {page === 2 && <PageTwo key="p2" next={() => setPage(3)} my={myName} her={herName} />}
        {page === 3 && <PageThree key="p3" my={myName} her={herName} />}
      </AnimatePresence>
    </div>
  );
}
