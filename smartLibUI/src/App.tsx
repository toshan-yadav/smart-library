import React from "react";
import StudentForm from "./components/StudentForm";
import StudentList from "./components/StudentList";

const App: React.FC = () => {
  return (
    <div className="p-6">
      <StudentForm />
      <StudentList />
    </div>
  );
};

export default App;
