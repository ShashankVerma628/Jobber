import { Alert, Header, Footer, AllJobs, AddJob, ClientStats, EditJob, AllCandidateJobs, SavedJobs, CandidateProfile } from "./components";
import { JobSearchPage, ClientLoginPage, ErrorPage, CandidateLoginPage, IntroPage, ClientSharedLayout, JobDetailsPage, CandidateSharedLayout, CandidateProfilePage } from "./pages";

import RequireRole from "./utils/RequireRole";

import { BrowserRouter, Routes, Route } from "react-router-dom"

function App() {
  return (
    <div className="app">
      <BrowserRouter>
        <Header />
        <Alert />
        <main>
        <Routes>
          <Route path="/" element={<JobSearchPage />} />
          <Route path="/login" element={<CandidateLoginPage />} />
          <Route path="/client/login" element={<ClientLoginPage />} />
          <Route path="/why-jobber" element={<IntroPage />} />
          <Route path="/dashboard/" element={
            <RequireRole role="candidate">
              <CandidateSharedLayout />
            </RequireRole>
          }>
            <Route index element={<AllCandidateJobs />} />
            <Route path="saved-jobs" element={<SavedJobs />} />
            <Route path="profile" element={<CandidateProfile />} />
          </Route>
          <Route path="/client/dashboard/" element={
            <RequireRole role="client">
              <ClientSharedLayout />
            </RequireRole>
          }>
            <Route index element={<ClientStats />} />
            <Route path="all-jobs" element={<AllJobs />} />
            <Route path="add-job" element={<AddJob />} />
            <Route path="edit-job/:jobId" element={<EditJob />} />
          </Route>
          <Route path="/jobs/:jobId" element={<JobDetailsPage />} />
          <Route path="/profile/:candidateId" element={<CandidateProfilePage />} />
          <Route path="*" element={<ErrorPage />} />
        </Routes>
        </main>
        <Footer />
      </BrowserRouter>
    </div>
  );
}

export default App;
