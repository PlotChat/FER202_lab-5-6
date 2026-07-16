import { BrowserRouter, Route, Routes } from "react-router-dom"
import HomePage from "./pages/HomePage"
import EmployeeDetailsPage from "./pages/EmployeeDetailsPage"
import "bootstrap/dist/css/bootstrap.min.css"
import "bootstrap/dist/js/bootstrap.min.js"

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<HomePage></HomePage>}></Route>
                <Route path="/details/:id" element={<EmployeeDetailsPage />}></Route>
            </Routes>
        </BrowserRouter>
    )
}

export default App;