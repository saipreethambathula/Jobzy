import { BrowserRouter, Routes, Route } from "react-router-dom";
import Auth from "./components/Auth";
import Layout from "./components/Layout";
import CustomerProtectedRoute from "./protectedRoutes/CustomerProtectedRoute";
import AdminProtectedRoute from "./protectedRoutes/AdminProtectedRoute";
import PostJobs from "./admin/PostJobs";
import AllJobs from "./components/AllJobs";
import Hero from "./components/Hero";
import FullJob from "./components/FullJob";
import EditJob from "./admin/EditJob";
import SavedJobs from "./users/SavedJobs";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Hero />} />
        <Route path="/login" element={<Auth />} />
        <Route path="/signup" element={<Auth isTrue={true} />} />

        <Route element={<CustomerProtectedRoute />}>
          <Route path="/jobs" element={<Layout />}>
            <Route index element={<AllJobs />} />
            <Route path="job/:id" element={<FullJob />} />
            <Route path="saved-jobs" element={<SavedJobs />} />
          </Route>
        </Route>

        <Route element={<AdminProtectedRoute />}>
          <Route path="/admin" element={<Layout />}>
            <Route index element={<AllJobs />} />
            <Route path="post-job" element={<PostJobs />} />
            <Route path="job/:id" element={<FullJob />} />
            <Route path="edit/:id" element={<EditJob />} />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
