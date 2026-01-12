import React from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
//import { useAuth } from "./context/AuthContext";
import Layout from "./components/layout/Layout";
import TasksPage from "./pages/TasksPage";


const App: React.FC = () => {
  return (
    <Router>
      
        <Layout >
          <main>
            <Routes>
              <Route path="/dashboard" />
              <Route path="/projects" />
              <Route path="/tasks" element={<Layout> <TasksPage /> </Layout>} />
              <Route path="/settings" element={<div>Settings Page</div>} />
            </Routes>
          </main> 
        
        </Layout>
     

    </Router>
    
  );
}
export default App;