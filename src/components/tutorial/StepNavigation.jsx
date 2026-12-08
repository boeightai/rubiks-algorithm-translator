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
 * along with this program.  If not, see <https://www.gnu.org/licenses/>.
 */

import { RichText, Mascot } from './TutorialUI'
import { toPlainText } from '../../utils/tutorialText'

const ChevronLeft = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M15 18l-6-6 6-6" />
  </svg>
)

const ChevronRight = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M9 18l6-6-6-6" />
  </svg>
)

function ProgressDots({ steps, currentIndex, onGoTo }) {
  return (
    <nav className="step-dots" aria-label="Tutorial steps">
      {steps.map((step, index) => {
        const isCurrent = index === currentIndex
        const isDone = index < currentIndex
        const label = `Step ${step.number} of ${steps.length}: ${toPlainText(step.title)}`
        return (
          <button
            key={step.id}
            type="button"
            className="step-dot-hit"
            aria-label={label}
            title={label}
            aria-current={isCurrent ? 'step' : undefined}
            onClick={() => onGoTo(index)}
          >
            <span
              aria-hidden="true"
              className={`step-dot${isCurrent ? ' is-current' : ''}${isDone ? ' is-done' : ''}`}
            />
          </button>
        )
      })}
    </nav>
  )
}

function StepNavigation({ steps, currentIndex, onPrevious, onNext, onGoTo, variant = 'top' }) {
  const step = steps[currentIndex]
  const isFirst = currentIndex === 0
  const isLast = currentIndex === steps.length - 1
  const total = steps.length

  const previousButton = (
    <button
      type="button"
      className="step-nav-button step-nav-button--secondary"
      onClick={onPrevious}
      disabled={isFirst}
      aria-label={isFirst ? 'Previous step' : `Previous step: Step ${steps[currentIndex - 1].number}`}
    >
      <ChevronLeft />
      <span>Previous</span>
    </button>
  )

  const nextButton = (
    <button
      type="button"
      className="step-nav-button step-nav-button--primary"
      onClick={onNext}
      disabled={isLast}
      aria-label={isLast ? 'Next step' : `Next step: Step ${steps[currentIndex + 1].number}`}
    >
      <span>Next</span>
      <ChevronRight />
    </button>
  )

  if (variant === 'bottom') {
    return (
      <div className="step-nav step-nav--bottom">
        {previousButton}
        <ProgressDots steps={steps} currentIndex={currentIndex} onGoTo={onGoTo} />
        {nextButton}
      </div>
    )
  }

  // Step 1 doubles as the welcome screen, so Hailey's character greets the learner there.
  const showWelcomeMascot = currentIndex === 0

  return (
    <div className="step-nav-top">
      <div className="step-nav step-nav--top">
        <div className="step-nav-prev">{previousButton}</div>
        <div className={`step-heading${showWelcomeMascot ? ' has-mascot' : ''}`}>
          {showWelcomeMascot && <Mascot size={88} className="step-welcome-mascot mascot-wave" />}
          <div className="step-heading-text">
            <div className="step-counter">Step {step.number} of {total}</div>
            <h2 className="step-title"><RichText text={step.title} /></h2>
          </div>
        </div>
        <div className="step-nav-next">{nextButton}</div>
      </div>
      <ProgressDots steps={steps} currentIndex={currentIndex} onGoTo={onGoTo} />
    </div>
  )
}

export default StepNavigation
