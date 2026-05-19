import { Routes, Route } from 'react-router-dom'
import Layout from './components/layout/Layout'
import HomePage from './pages/Home/HomePage'
import TeamPage from './pages/Team/TeamPage'
import ProjectsPage from './pages/Projects/ProjectsPage'
import StatusPage from './pages/Status/StatusPage'
import ApprovalsPage from './pages/Approvals/ApprovalsPage'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="team" element={<TeamPage />} />
        <Route path="projects" element={<ProjectsPage />} />
        <Route path="status" element={<StatusPage />} />
        <Route path="approvals" element={<ApprovalsPage />} />
      </Route>
    </Routes>
  )
}

export default App