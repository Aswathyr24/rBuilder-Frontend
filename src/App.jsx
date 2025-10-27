import Header from "./components/Header"
import Footer from "./components/Footer"
import { Route, Routes } from "react-router-dom"
import Landing from "./pages/Landing"
import History from "./pages/History"
import ResumeGeneratorPage from "./pages/ResumeGeneratorPage"
import PageNotFound from "./pages/PageNotFound"

import Form from "./components/Form"
function App() {
  

  return (
    <>
      <Header/>
        <Routes>
          <Route path="/" element={<Landing/>}/>
          <Route path="/resumeGenerator" element={<ResumeGeneratorPage/>}/>
          <Route path="/form" element={<Form/>}/>
          <Route path="/history" element={<History/>}/>
          <Route path="*" element={<PageNotFound/>}/>
        </Routes>
      <Footer/>
    </>
  )
}

export default App
