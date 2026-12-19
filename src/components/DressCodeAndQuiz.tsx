import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Palette, Crown, CheckCircle2, RotateCcw, Sparkles } from 'lucide-react';
import { CEREMONIES, COUPLE_QUIZ, WEDDING_CONFIG } from '../data/weddingConfig';
import { playLampSparkle, playPetalShimmer } from '../utils/soundEffects';

export const DressCodeAndQuiz: React.FC = () => {
  const [selectedDressIdx, setSelectedDressIdx] = useState(3); // Default to Muhurtham Chola silks
  const [copiedHex, setCopiedHex] = useState<string | null>(null);

  // Quiz state
  const [qIndex, setQIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);

  const currentCeremony = CEREMONIES[selectedDressIdx];
  const currentQuestion = COUPLE_QUIZ[qIndex];

  const handleAnswer = (optIdx: number) => {
    if (selectedOption !== null) return;
    setSelectedOption(optIdx);
    const isCorrect = optIdx === currentQuestion.correctIndex;
    if (isCorrect) {
      setScore((s) => s + 1);
      playLampSparkle(qIndex + 1, false);
    } else {
      playPetalShimmer();
    }
  };

  const nextQuestion = () => {
    if (qIndex + 1 < COUPLE_QUIZ.length) {
      setQIndex((i) => i + 1);
      setSelectedOption(null);
    } else {
      setQuizFinished(true);
      confetti({
        particleCount: 80,
        spread: 75,
        origin: { y: 0.65 },
        colors: ['#eab308', '#dc2626', '#10b981', '#fde047'],
      });
      playLampSparkle(4, true);
    }
  };

  const restartQuiz = () => {
    setQIndex(0);
    setSelectedOption(null);
    setScore(0);
    setQuizFinished(false);
  };

  const royalRank =
    score === COUPLE_QUIZ.length
      ? 'Grand Senapati & Chief Confidant of the Couple!'
      : score >= 2
        ? 'Honoured Noble of the Chola Royal Court!'
        : 'Beloved Guest of Tanjore — Ready to Make Memories!';

  return (
    <section id="play-zone" className="chola-section play-zone-section">
      <div className="play-zone-grid">
        {/* Left Card: Royal Court Attire & Color Swatch Lookbook */}
        <div className="chola-ornate-panel dresscode-panel">
          <div className="panel-header-inline">
            <Palette size={20} className="gold-icon" />
            <span className="chola-eyebrow">Royal Wardrobe Guide</span>
          </div>
          <h2 className="panel-title">What to Wear to the Chola Court</h2>
          <p className="panel-desc">
            Tap any ceremony below to explore silk palettes and outfit inspiration!
          </p>

          <div className="dress-ceremony-pills">
            {CEREMONIES.map((ev, idx) => (
              <button
                key={ev.id}
                type="button"
                className={`dress-tab-pill ${selectedDressIdx === idx ? 'active' : ''}`}
                onClick={() => setSelectedDressIdx(idx)}
              >
                {ev.title}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={currentCeremony.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="dress-showcase-card"
            >
              <div className="dress-visual-row">
                <img
                  src={WEDDING_CONFIG.assets.kuthuvilakku3D}
                  alt="3D Ceremonial Chola Brass Lamp and Florals"
                  className="dress-prop-thumb"
                  loading="lazy"
                />
                <div className="dress-copy">
                  <span className="dress-when">{currentCeremony.dateDisplay}</span>
                  <h3>{currentCeremony.dressCodeTitle}</h3>
                  <p>{currentCeremony.dressCodeTip}</p>
                </div>
              </div>

              <div className="swatch-cards-grid">
                {currentCeremony.swatches.map((sw) => (
                  <button
                    key={sw.name}
                    type="button"
                    className="silk-swatch-card"
                    onClick={() => {
                      navigator.clipboard?.writeText(sw.hex).catch(() => {});
                      setCopiedHex(sw.hex);
                      setTimeout(() => setCopiedHex(null), 1400);
                    }}
                    title="Tap to copy shade hex"
                  >
                    <span className="silk-color-circle" style={{ backgroundColor: sw.hex }} />
                    <span className="silk-color-name">{sw.name}</span>
                    <span className="silk-color-hex">
                      {copiedHex === sw.hex ? 'Copied!' : sw.hex}
                    </span>
                  </button>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Right Card: Playful Royal Chola Court Couple Quiz */}
        <div className="chola-ornate-panel quiz-panel">
          <div className="panel-header-inline">
            <Crown size={20} className="gold-icon" />
            <span className="chola-eyebrow">Playful Royal Trivia</span>
          </div>
          <h2 className="panel-title">How Well Do You Know Shraddha &amp; Vinayaka?</h2>

          {!quizFinished ? (
            <div className="quiz-active-box">
              <div className="quiz-progress-row">
                <span>
                  Decree {qIndex + 1} of {COUPLE_QUIZ.length}
                </span>
                <span>Score: {score}</span>
              </div>

              <h3 className="quiz-question-text">{currentQuestion.question}</h3>

              <div className="quiz-options-list">
                {currentQuestion.options.map((opt, idx) => {
                  const isPicked = selectedOption === idx;
                  const isRight = idx === currentQuestion.correctIndex;
                  let stateClass = '';
                  if (selectedOption !== null) {
                    if (isRight) stateClass = 'correct';
                    else if (isPicked) stateClass = 'picked-other';
                  }

                  return (
                    <button
                      key={opt}
                      type="button"
                      className={`quiz-option-btn ${stateClass}`}
                      onClick={() => handleAnswer(idx)}
                      disabled={selectedOption !== null}
                    >
                      <span className="opt-letter">{String.fromCharCode(65 + idx)}</span>
                      <span className="opt-label">{opt}</span>
                      {selectedOption !== null && isRight && <CheckCircle2 size={18} />}
                    </button>
                  );
                })}
              </div>

              <AnimatePresence>
                {selectedOption !== null && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="quiz-reveal-banner"
                  >
                    <img
                      src={currentQuestion.reactionImage}
                      alt="Shraddha and Vinayaka reaction"
                      className="quiz-reaction-avatar"
                    />
                    <div className="quiz-reveal-copy">
                      <p>{currentQuestion.funReveal}</p>
                      <button type="button" className="gold-primary-btn small" onClick={nextQuestion}>
                        <span>
                          {qIndex + 1 < COUPLE_QUIZ.length ? 'Next Royal Question' : 'Reveal My Chola Rank!'}
                        </span>
                        <Sparkles size={15} />
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              className="quiz-result-box"
            >
              <img
                src={WEDDING_CONFIG.assets.coupleSangeet3D}
                alt="3D Shraddha and Vinayaka celebrating"
                className="quiz-final-art"
              />
              <span className="quiz-score-pill">
                You scored {score} / {COUPLE_QUIZ.length}!
              </span>
              <h3 className="quiz-rank-title">{royalRank}</h3>
              <p className="quiz-rank-sub">
                See you on the dance floor at Miraya Greens &amp; Freshco in February 2027!
              </p>
              <button type="button" className="gold-outline-btn" onClick={restartQuiz}>
                <RotateCcw size={16} />
                <span>Play Again</span>
              </button>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
};
