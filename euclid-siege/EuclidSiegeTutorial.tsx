import GameTutorial from '../../ui/GameTutorial'
import {
  EUCLID_TUTORIAL_COPY,
  getEuclidTutorialCopy,
  type EuclidTutorialStep,
} from './euclidSiegeTutorialCopy'

export interface EuclidSiegeTutorialProps {
  readonly step: EuclidTutorialStep
  readonly onNext: () => void
  readonly onSkip: () => void
}

export const EUCLID_TUTORIAL_STEPS: readonly Exclude<EuclidTutorialStep, 0>[] = [1, 2, 3, 4, 5, 6, 7, 8]

/**
 * Passos do tutorial ja no formato esperado pelo componente compartilhado
 * GameTutorial. Cada passo preserva, sem alteracao, o conteudo visivel ao
 * jogador (title/body/hint) e o alvo/selector definidos em
 * euclidSiegeTutorialCopy.ts.
 */
const GAME_TUTORIAL_STEPS = EUCLID_TUTORIAL_STEPS.map((step) => {
  const copy = EUCLID_TUTORIAL_COPY[step]
  return {
    id: String(step),
    target: copy.target,
    selector: copy.selector,
    title: copy.title,
    body: copy.body,
    hint: copy.hint,
  }
})

/**
 * Adaptador que leva os passos do Cerco ao componente compartilhado
 * GameTutorial (issue #28), substituindo a antiga view dedicada sem mudar o
 * texto nem a quantidade de passos exibidos ao jogador.
 */
export default function EuclidSiegeTutorial({
  step,
  onNext,
  onSkip,
}: EuclidSiegeTutorialProps): JSX.Element | null {
  const copy = getEuclidTutorialCopy(step)
  if (step === 0 || !copy) return null

  const stepIndex = EUCLID_TUTORIAL_STEPS.indexOf(step)
  const isLastStep = stepIndex === EUCLID_TUTORIAL_STEPS.length - 1

  return (
    <GameTutorial
      className="euclid-tutorial"
      eyebrow="TUTORIAL"
      steps={GAME_TUTORIAL_STEPS}
      stepIndex={stepIndex}
      nextLabel={isLastStep ? 'Começar cerco' : 'Próximo'}
      skipLabel="Pular tutorial"
      onNext={onNext}
      onSkip={onSkip}
    />
  )
}
