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

import { lazy, Suspense } from 'react'
import VisualSequence from '../../VisualSequence'
import PatternDisplay from '../PatternDisplay'
import YouTubeEmbed from '../YouTubeEmbed'
import { getPatternImages } from '../../utils/patternMapping'
import { toPlainText } from '../../utils/tutorialText'
import { RichText, Placeholder, StepSection, InstructionList } from './TutorialUI'

const InteractiveCubeDemo = lazy(() => import('../InteractiveCubeDemo'))

// Cube state shown when a step has no algorithm (Step 2): the engine's default cube, not animated.
const STATIC_CUBE_ID = 'static-start'

function CubeLoading() {
  return (
    <div className="cube-loading" role="status">
      Loading cube demo...
    </div>
  )
}

function CaseSwitcher({ cases, activeIndex, onChange, stepNumber }) {
  return (
    <div className="case-switcher" role="tablist" aria-label={`Step ${stepNumber} cases`}>
      {cases.map((stepCase, index) => {
        const isActive = index === activeIndex
        return (
          <button
            key={stepCase.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            className={`case-tab${isActive ? ' is-active' : ''}`}
            onClick={() => onChange(index)}
          >
            {stepCase.label}
          </button>
        )
      })}
    </div>
  )
}

function MediaCard({ label, children, className = '' }) {
  return (
    <div className={`pattern-display step-media-card${className ? ` ${className}` : ''}`}>
      <div className="pattern-label">{label}</div>
      {children}
    </div>
  )
}

function TutorialStep({
  step,
  caseIndex,
  onCaseChange,
  sequenceIndex,
  onSequenceChange,
  activeMoveIndex,
  onActiveMoveChange,
  completionCount,
  onSequenceComplete,
}) {
  const cases = step.cases || []
  const activeCase = cases[caseIndex] || cases[0]
  const sequences = activeCase?.sequences || []
  const activeSequence = sequences[sequenceIndex] || sequences[0] || null
  const hasMultipleSequences = sequences.length > 1
  const patternImages = activeCase?.patternId ? getPatternImages(activeCase.patternId) : null
  const plainTitle = toPlainText(step.title)

  const cubeId = activeSequence?.cubeId || STATIC_CUBE_ID
  const cubeNotation = activeSequence?.notation || ''
  const cubeKey = `${step.id}-${activeCase?.id}-${sequenceIndex}`

  return (
    <div className="step-body">
      {cases.length > 1 && (
        <CaseSwitcher
          cases={cases}
          activeIndex={caseIndex}
          onChange={onCaseChange}
          stepNumber={step.number}
        />
      )}

      <div className="step-grid">
        {/* LEFT: what to look for, plus how to hold the cube */}
        <div className="step-col step-col-side step-col-left">
          {patternImages && patternImages.length > 1 ? (
            <MediaCard label="Pattern to Look For" className="step-media-card--multi">
              <div className="pattern-image-grid">
                {patternImages.map((src, index) => (
                  <img
                    key={src}
                    src={src}
                    alt={`Pattern to Look For, ${plainTitle}, image ${index + 1} of ${patternImages.length}`}
                    className="pattern-image"
                    draggable="false"
                  />
                ))}
              </div>
            </MediaCard>
          ) : patternImages && patternImages.length === 1 ? (
            <PatternDisplay
              algorithmId={activeCase.patternId}
              patternIndex={0}
              alt={`Pattern to Look For, ${plainTitle}, image 1 of 1`}
            />
          ) : (
            <MediaCard label="Pattern to Look For">
              <Placeholder label="Pattern image coming soon" shape="square" />
            </MediaCard>
          )}
          <MediaCard label="Holding Guide">
            <Placeholder label="Holding guide coming soon" shape="square" />
          </MediaCard>
        </div>

        {/* MIDDLE: the solve. Arrow pictures and letters first, then the cube. */}
        <div className="step-col step-col-middle">
          {activeCase?.note && (
            <p className="case-note"><RichText text={activeCase.note} /></p>
          )}

          {sequences.length === 0 ? (
            <Placeholder label="Visual notation coming soon" shape="wide" />
          ) : (
            sequences.map((sequence, index) => {
              const isActiveSequence = index === sequenceIndex
              return (
                <div
                  key={`${activeCase.id}-${index}`}
                  className={`sequence-block${hasMultipleSequences && isActiveSequence ? ' is-active' : ''}`}
                >
                  {(sequence.label || hasMultipleSequences) && (
                    <div className="sequence-header">
                      {sequence.label && <span className="sequence-label">{sequence.label}</span>}
                      {hasMultipleSequences && (
                        <button
                          type="button"
                          className={`sequence-cube-toggle${isActiveSequence ? ' is-active' : ''}`}
                          onClick={() => onSequenceChange(index)}
                          aria-pressed={isActiveSequence}
                        >
                          {isActiveSequence ? 'On the cube' : 'Show on cube'}
                        </button>
                      )}
                    </div>
                  )}
                  <VisualSequence
                    notation={sequence.notation}
                    algorithmId={sequence.cubeId}
                    activeMoveIndex={isActiveSequence ? activeMoveIndex : null}
                    notationKeyDefaultOpen={false}
                    showNotationKey={index === 0}
                    prominent
                  />
                </div>
              )
            })
          )}

          {Array.isArray(activeCase?.containedAlgorithms) && activeCase.containedAlgorithms.length > 0 && (
            <div className="contains-line">
              Contains: {activeCase.containedAlgorithms.join(', ')}
            </div>
          )}

          {activeCase?.afterNote && (
            <div className="after-note">
              <p><RichText text={activeCase.afterNote.text} /></p>
              <Placeholder label={activeCase.afterNote.placeholder} shape="inline" />
            </div>
          )}

          <div className="step-cube">
            <Suspense fallback={<CubeLoading />}>
              <InteractiveCubeDemo
                key={cubeKey}
                algorithmId={cubeId}
                notation={cubeNotation}
                onActiveMoveChange={onActiveMoveChange}
                onSequenceComplete={onSequenceComplete}
              />
            </Suspense>
          </div>
        </div>

        {/* RIGHT: what the cube looks like when this step is finished */}
        <div className="step-col step-col-side step-col-right">
          <MediaCard label="Done State">
            <Placeholder
              key={completionCount}
              label="Done-state image coming soon"
              shape="square"
              mascot={64}
              mascotClassName={completionCount > 0 ? 'mascot-hop' : ''}
            />
          </MediaCard>
        </div>
      </div>

      {/* Below the three columns: instructions, tips, video */}
      <div className="step-below">
        <StepSection title="Instructions" className="step-instructions">
          <InstructionList blocks={step.instructions} />
        </StepSection>
        <div className="step-below-grid">
          <StepSection title="Tips">
            <Placeholder label="Tips coming soon" shape="inline" />
          </StepSection>
          <StepSection title="Video">
            <YouTubeEmbed />
          </StepSection>
        </div>
      </div>
    </div>
  )
}

export default TutorialStep
