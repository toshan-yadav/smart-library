import { Route, Routes, useNavigate } from "react-router-dom";
import Login from "./components/auth/Login";
import StudentList from "./components/StudentList";
import StudentForm from "./components/StudentForm";
import { useEffect } from "react";

const Router = () => {

      const navigation = useNavigate();
    
      useEffect(() => {
          navigation("/login");
      }, []);

    return (
        <Routes>
            <Route path="/" element={<Login />} />
            <Route path="/login" element={<Login />} />
            <Route path="/form" element={<StudentForm />} />
            <Route path="/admin" element={
                <div className="p-6">
                    <StudentList />
                </div>
            } />
        </Routes>
    )
}

export default Router;