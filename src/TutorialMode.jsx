/*
 * Rubik's Cube Algorithm Translator
 * Copyright (C) 2025 Bo Nam
 *
 * This program is free software: you can redistribute it and/or modify
 * it under the terms of the GNU General Public License as published by
 * the Free Software Foundation, either version 3 of the License, or
 * (at your option) any later version.
 *
 * This program is distributed in the hope that it will be useful,
 * but WITHOUT ANY WARRANTY; without even the implied warranty of
 * MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
 * GNU General Public License for more details.
 *
 * You should have received a copy of the GNU General Public License
 * along with this program.  If not, see &lt;https://www.gnu.org/licenses/&gt;.
 */

import { useState, useEffect, useRef, useCallback } from 'react'
import tutorialSteps from './data/tutorialAlgorithms.json'
import { colors, spacing, typography } from './styles/designSystem'
import Header from './components/Header'
import StepNavigation from './components/tutorial/StepNavigation'
import TutorialStep from './components/tutorial/TutorialStep'

const hasValidSteps = Array.isArray(tutorialSteps) && tutorialSteps.length > 0

function CenteredMessage({ icon, children, tone = 'neutral' }) {
  return (
    <div style={{
      backgroundColor: colors.background.primary,
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: spacing[4],
    }}>
      <div style={{
        textAlign: 'center',
        color: tone === 'error' ? colors.error[600] : colors.neutral[600],
        maxWidth: '400px',
      }}>
        <div style={{ fontSize: typography.fontSize.xl, marginBottom: spacing[2] }}>{icon}</div>
        <div style={{ fontSize: typography.fontSize.sm }}>{children}</div>
      </div>
    </div>
  )
}

function TutorialMode({ onModeToggle }) {
  const [stepIndex, setStepIndex] = useState(0)
  const [caseIndex, setCaseIndex] = useState(0)
  const [sequenceIndex, setSequenceIndex] = useState(0)
  const [activeMoveIndex, setActiveMoveIndex] = useState(null)
  const [completionCount, setCompletionCount] = useState(0)
  const stepCardRef = useRef(null)
  const hasNavigatedRef = useRef(false)

  const resetSolveState = () => {
    setSequenceIndex(0)
    setActiveMoveIndex(null)
    setCompletionCount(0)
  }

  const goToStep = (targetIndex) => {
    if (!hasValidSteps) return
    const nextIndex = Math.max(0, Math.min(targetIndex, tutorialSteps.length - 1))
    if (nextIndex === stepIndex) return
    hasNavigatedRef.current = true
    setStepIndex(nextIndex)
    setCaseIndex(0)
    resetSolveState()
  }

  const handleCaseChange = (nextCaseIndex) => {
    if (nextCaseIndex === caseIndex) return
    setCaseIndex(nextCaseIndex)
    resetSolveState()
  }

  const handleSequenceChange = (nextSequenceIndex) => {
    if (nextSequenceIndex === sequenceIndex) return
    setSequenceIndex(nextSequenceIndex)
    setActiveMoveIndex(null)
  }

  // Stable so the cube demo never restarts because of a parent re-render
  const handleSequenceComplete = useCallback(() => {
    setCompletionCount((count) => count + 1)
  }, [])

  // After moving to another step (for example from the bottom navigation on a phone),
  // bring the top of the step card back into view.
  useEffect(() => {
    if (!hasNavigatedRef.current) return
    const card = stepCardRef.current
    if (!card) return
    if (card.getBoundingClientRect().top < 0) {
      const prefersReducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
      card.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' })
    }
  }, [stepIndex])

  if (!hasValidSteps) {
    return <CenteredMessage icon="📚">No tutorial steps available</CenteredMessage>
  }

  const step = tutorialSteps[stepIndex]

  return (
    <div style={{
      backgroundColor: colors.background.primary,
      minHeight: '100vh',
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        padding: `${spacing[4]} ${spacing[4]} 0`,
      }}>
        <Header
          title="A Visual Way to Solve Rubik's Cubes"
          subtitle="Step-by-step tutorial using Bo and Hailey's Visual Notation System"
          onModeToggle={onModeToggle}
          currentMode="tutorial"
        />
      </div>

      <main className="tutorial-shell">
        <article
          ref={stepCardRef}
          className="step-card"
          aria-label={`Step ${step.number} of ${tutorialSteps.length}`}
        >
          <StepNavigation
            steps={tutorialSteps}
            currentIndex={stepIndex}
            onPrevious={() => goToStep(stepIndex - 1)}
            onNext={() => goToStep(stepIndex + 1)}
            onGoTo={goToStep}
          />

          <TutorialStep
            key={step.id}
            step={step}
            caseIndex={caseIndex}
            onCaseChange={handleCaseChange}
            sequenceIndex={sequenceIndex}
            onSequenceChange={handleSequenceChange}
            activeMoveIndex={activeMoveIndex}
            onActiveMoveChange={setActiveMoveIndex}
            completionCount={completionCount}
            onSequenceComplete={handleSequenceComplete}
          />

          <StepNavigation
            steps={tutorialSteps}
            currentIndex={stepIndex}
            onPrevious={() => goToStep(stepIndex - 1)}
            onNext={() => goToStep(stepIndex + 1)}
            onGoTo={goToStep}
            variant="bottom"
          />
        </article>
      </main>
    </div>
  )
}

export default TutorialMode
