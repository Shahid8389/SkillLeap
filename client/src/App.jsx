import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Detail from "./pages/Detail";
import Login from "./pages/Login";
import Register from "./pages/Register";
import MyCourses from "./pages/account/MyCourses";
import CoursesEnrolled from "./pages/account/MyLearning";
import WatchCourse from "./pages/account/WatchCourse";
import ChangePassword from "./pages/account/ChangePassword";
import Courses from "./Pages/Courses";
import { Toaster } from "react-hot-toast";
import Dashboard from "./pages/account/Dashboard";
import RequireAuth from "./components/RequireAuth";
import CreateCourse from "./pages/account/courses/CreateCourse";
import EditCourse from "./pages/account/courses/EditCourse";

function App() {
  return (
    <>
      <Toaster position="top-center" reverseOrder={false} />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/detail" element={<Detail />} />
        <Route path="/account/login" element={<Login />} />
        <Route path="/account/register" element={<Register />} />
        <Route path="/account/my-courses" element={<MyCourses />} />
        <Route path="/account/courses-enrolled" element={<CoursesEnrolled />} />
        <Route path="/account/watch-course" element={<WatchCourse />} />
        <Route path="/account/change-password" element={<ChangePassword />} />

        <Route
          path="/account/dashboard"
          element={
            <RequireAuth>
              <Dashboard />
            </RequireAuth>
          }
        />

        <Route
          path="/account/courses/create"
          element={
            <RequireAuth>
              <CreateCourse />
            </RequireAuth>
          }
        />

        <Route
          path="/account/courses/edit/:id"
          element={
            <RequireAuth>
              <EditCourse />
            </RequireAuth>
          }
        />
      </Routes>
    </>
  );
}

export default App;
