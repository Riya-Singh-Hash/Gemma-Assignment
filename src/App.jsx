import React, { useState } from 'react'
import Header from './components/Header'
import ScoreCard from './components/ScoreCard'
import SkillBreakdown from './components/SkillBreakdown'
import ScoreChart from './components/ScoreChart'
import FeedbackSection from './components/FeedbackSection'
import ScoreAnalysis from './components/ScoreAnalysis'
import studentData from './data/student.json'

function App() {
  const [data] = useState(studentData);

  return (
    <>
      <Header />
      <main className="container pb-12">
        <div style={{ marginTop: '2rem' }}>
          <h1 className="font-bold mb-4" style={{ fontSize: '1.5rem' }}>Speaking Assessment Report</h1>

        </div>

        {/* Dashboard Grid */}
        <div className="grid-dashboard" style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '1.5rem',
          marginTop: '1.5rem'
        }}>
          {/* Top Left: Score */}
          <ScoreCard score={data.overall_score} />

          {/* Top Right: Skills */}
          <SkillBreakdown skills={data.scores} />

          {/* Full Width or Bottom: Chart */}
          <div style={{ gridColumn: 'span 1' /* Adjust as needed or keep flexible */ }}>
            <ScoreChart skills={data.scores} />
          </div>
        </div>

        <FeedbackSection score={data.overall_score} />

        <ScoreAnalysis skills={data.scores} />
      </main>
    </>
  )
}

export default App
