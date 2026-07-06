import { useEffect, useState } from "react";
import { onboardingStats, personalities, questions } from "./data/quizData";
import { resolveResult } from "./lib/scoring";
import { renderStoryCard } from "./lib/shareCard";

function TopBar({ stageLabel }) {
  return (
    <div className="topbar">
      <div className="topbar-badge">
        <span className="topbar-dot" />
        Hall of Apothecary MVP
      </div>
      <div className="status-pill is-ready">{stageLabel}</div>
    </div>
  );
}

function LandingScreen({ onContinue }) {
  return (
    <div className="screen-card hero-grid">
      <section className="hero-panel">
        <span className="eyebrow">Pharmania personality MVP</span>
        <h1 className="display-title">What Kind of Healer Are You?</h1>
        <p className="lead">
          ควิซเวอร์ชัน MVP นี้ตั้งใจทำให้ product logic ชัดก่อน artwork:
          มี onboarding, flow ที่เล่นจบไว, scoring ที่ถ่วงน้ำหนักจริง,
          และหน้าผลลัพธ์ที่พร้อมแตกต่อเป็น share card หรือ IG story ได้ง่าย
        </p>
        <div className="stats-grid">
          {onboardingStats.map((stat) => (
            <article className="stat-card" key={stat.label}>
              <div className="stat-card-label">{stat.label}</div>
              <div className="stat-card-value">{stat.value}</div>
            </article>
          ))}
        </div>
        <div className="hero-actions">
          <button className="button-primary" onClick={onContinue} type="button">
            Start onboarding
          </button>
          <button className="button-secondary" onClick={onContinue} type="button">
            Preview the quiz flow
          </button>
        </div>
      </section>
      <aside className="hero-panel ornament-panel">
        <div className="academy-lines">
          <div className="academy-seal">
            <span>
              6 Archetypes
              <br />
              1 Academy
            </span>
          </div>
          <div className="detail-card">
            <div className="small-label">Built for the design handoff</div>
            <h3>What’s already solved</h3>
            <p className="muted-copy">
              The MVP already covers screen structure, question pacing, answer state,
              tie-breaking, result hierarchy, and a story-sized share export. Your design team
              can focus on illustration, motion, and brand expression instead of rewriting product logic.
            </p>
          </div>
        </div>
      </aside>
    </div>
  );
}

function OnboardingScreen({
  displayName,
  onBack,
  onNameChange,
  onStartQuiz,
}) {
  return (
    <div className="screen-card">
      <div className="setup-grid">
        <section className="hero-panel">
          <span className="eyebrow">Onboarding</span>
          <h2 className="display-title">Set the tone before the first question</h2>
          <p className="lead">
            หน้านี้ตั้งใจแทน intro flow จริงของโปรดักต์: อธิบายวิธีเล่นเร็ว ๆ,
            บอกว่าควิซนี้ไม่มีคำตอบผิด, และเปิดทางให้ผู้เล่นใส่ชื่อเล่นเพื่อ personal share card
            ในตอนท้าย
          </p>
          <div className="setup-actions">
            <button className="button-secondary" onClick={onBack} type="button">
              Back
            </button>
            <button className="button-primary" onClick={onStartQuiz} type="button">
              Begin the quiz
            </button>
          </div>
        </section>
        <section className="hero-panel">
          <div className="setup-card">
            <div className="setup-card-label">Optional personalization</div>
            <h3>Name for the result card</h3>
            <p className="muted-copy">
              ชื่อเล่นนี้จะไม่กระทบการคำนวณผลลัพธ์ ใช้แค่เพื่อทำให้ share card
              รู้สึกเป็นของผู้เล่นมากขึ้น
            </p>
            <input
              className="name-input"
              maxLength={24}
              onChange={(event) => onNameChange(event.target.value)}
              placeholder="เช่น Ploy, Nut, ทีมเวชภัณฑ์"
              type="text"
              value={displayName}
            />
          </div>
          <div className="setup-card">
            <div className="setup-card-label">Product rules</div>
            <h3>How the scoring works</h3>
            <p className="muted-copy">
              ทุกคำตอบมี 1 บุคลิกหลัก (+2) และ 1 บุคลิกรอง (+1)
              ถ้าคะแนนรวมเสมอ ระบบจะดูจำนวนครั้งที่ได้เป็นคำตอบหลักก่อน
              แล้วค่อยใช้ latest decisive primary เป็น tie-break
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}

function QuizScreen({
  answers,
  currentIndex,
  onAnswer,
  onBack,
}) {
  const question = questions[currentIndex];
  const selectedOptionId = answers[currentIndex]?.optionId ?? null;
  const progress = ((currentIndex + 1) / questions.length) * 100;

  return (
    <div className="screen-card quiz-layout">
      <section className="question-aside">
        <div className="progress-card">
          <div className="progress-row">
            <span className="section-label">Question {currentIndex + 1} of {questions.length}</span>
            <span className="small-label">{question.scene}</span>
          </div>
          <div className="progress-bar">
            <span style={{ width: `${progress}%` }} />
          </div>
        </div>
        <div className="detail-card">
          <div className="small-label">Flow note</div>
          <h3>Auto-advance after selection</h3>
          <p className="muted-copy">
            เพื่อให้เหมาะกับ QR-to-mobile flow ผู้เล่นแตะคำตอบครั้งเดียวแล้วไปต่อได้เลย
            แต่ยังมีปุ่ม back ให้ย้อนกลับมาดูคำถามก่อนหน้าได้
          </p>
        </div>
        <div className="message-card">
          <strong>No right answer</strong>
          <div className="feedback-copy">
            ทุกตัวเลือกตั้งใจเขียนให้เป็นวิธีช่วยเหลือที่ดีคนละแบบ
            ไม่มีคำตอบที่ดูแย่หรือเหมือนกำลังถูกตัดสิน
          </div>
        </div>
      </section>
      <section className="hero-panel">
        <span className="eyebrow">{question.title}</span>
        <h2 className="question-title">{question.prompt}</h2>
        <p className="question-body">{question.body}</p>

        <div className="question-stack" style={{ marginTop: "22px" }}>
          {question.options.map((option, optionIndex) => (
            <button
              className={`answer-card ${selectedOptionId === option.id ? "is-selected" : ""}`}
              disabled={selectedOptionId !== null}
              key={option.id}
              onClick={() => onAnswer(option)}
              type="button"
            >
              <div className="answer-letter">{String.fromCharCode(65 + optionIndex)}</div>
              <p className="answer-copy">{option.label}</p>
            </button>
          ))}
        </div>

        <div className="quiz-actions">
          <button
            className="button-secondary"
            disabled={currentIndex === 0}
            onClick={onBack}
            type="button"
          >
            Back one question
          </button>
        </div>
      </section>
    </div>
  );
}

function BreakdownBars({ ranking, totals }) {
  return (
    <div className="breakdown-card">
      <div className="small-label">Score breakdown</div>
      <h3>Visible enough for QA, hidden enough for players</h3>
      <p className="muted-copy">
        หน้านี้โชว์คะแนนเพื่อให้ทีมตรวจ flow ได้ง่าย ใน production
        จะคงไว้หรือซ่อนไว้หลัง debug flag ก็ได้
      </p>
      <div className="breakdown-grid" style={{ marginTop: "18px" }}>
        {ranking.map((personalityId) => {
          const personality = personalities[personalityId];
          return (
            <div className="breakdown-row" key={personalityId}>
              <strong>{personality.name}</strong>
              <div className="breakdown-track">
                <span
                  style={{
                    width: `${(totals[personalityId] / 18) * 100}%`,
                    background: personality.palette.accent,
                  }}
                />
              </div>
              <strong>{totals[personalityId]}</strong>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function ResultScreen({
  displayName,
  onCopyText,
  onReset,
  onShareStory,
  shareMessage,
  shareState,
  resolved,
}) {
  const { ranking, totals, winner, winnerId } = resolved;
  const compatible = personalities[winner.worksWellWith];
  const difficult = personalities[winner.hardToSyncWith];
  const runnerUp = ranking[1] ? personalities[ranking[1]] : null;

  return (
    <div className="screen-card result-grid">
      <section className="result-panel">
        <span className="eyebrow">Result</span>
        <h2 className="result-name">{winner.name}</h2>
        <div className="section-label" style={{ color: winner.palette.accent }}>
          {winner.thaiName} • Inspired by {winner.inspiredBy}
        </div>
        <div className="result-card" style={{ marginTop: "18px" }}>
          <div className="small-label">
            {displayName.trim() ? `${displayName.trim()}, your archetype is` : "Your archetype is"}
          </div>
          <p>{winner.summary}</p>
          <div className="result-chip-row">
            {winner.keywords.map((keyword) => (
              <span className="keyword-chip" key={keyword}>
                {keyword}
              </span>
            ))}
          </div>
        </div>

        <div className="traits-grid" style={{ marginTop: "18px" }}>
          <article className="trait-card">
            <div className="small-label">Strengths</div>
            <h4>What this result is known for</h4>
            <ul>
              {winner.strengths.map((strength) => (
                <li key={strength}>{strength}</li>
              ))}
            </ul>
          </article>
          <article className="trait-card">
            <div className="small-label">Watchout</div>
            <h4>What to keep in check</h4>
            <p className="muted-copy">{winner.caution}</p>
          </article>
          <article className="trait-card">
            <div className="small-label">Blend</div>
            <h4>Closest secondary energy</h4>
            <p className="muted-copy">
              {runnerUp
                ? `${runnerUp.name} often appears as your supporting tone in the score mix.`
                : "Your profile landed clearly enough that the lead result stands on its own."}
            </p>
          </article>
        </div>

        <div className="compatibility-grid" style={{ marginTop: "18px" }}>
          <article className="compatibility-card">
            <div className="small-label">Good match</div>
            <h3>{compatible.name}</h3>
            <p className="compatibility-copy">
              เข้าจังหวะกันได้ดีกับ {compatible.thaiName} เพราะพลังของทั้งคู่ไปในทิศที่เกื้อกัน
            </p>
          </article>
          <article className="compatibility-card">
            <div className="small-label">Needs more care</div>
            <h3>{difficult.name}</h3>
            <p className="compatibility-copy">
              อาจต้องใช้ความเข้าใจกันมากเป็นพิเศษกับ {difficult.thaiName}
            </p>
          </article>
        </div>
      </section>

      <aside className="result-panel">
        <div className={`status-pill ${shareState === "working" ? "is-working" : "is-ready"}`}>
          {shareState === "working" ? "Preparing story card" : "Story card ready flow"}
        </div>
        <div className="detail-card" style={{ marginTop: "18px" }}>
          <div className="small-label">IG story handoff</div>
          <h3>Share-first result page</h3>
          <p className="muted-copy">
            ปุ่มนี้จะพยายามเปิด native share sheet พร้อมไฟล์ PNG ขนาด story ก่อน
            ถ้าอุปกรณ์นั้น share file ไม่ได้ ระบบจะ fallback ไปที่การดาวน์โหลดการ์ดให้แทน
          </p>
          <div className="result-actions">
            <button className="button-primary" onClick={onShareStory} type="button">
              Share IG story card
            </button>
            <button className="button-secondary" onClick={onCopyText} type="button">
              Copy result text
            </button>
            <button className="button-ghost" onClick={onReset} type="button">
              Play again
            </button>
          </div>
          <p className="share-note">
            ถ้า Instagram ไม่โผล่ใน share sheet ให้เซฟภาพแล้วเพิ่มเข้า Story ด้วยมือ
            ซึ่งเป็น fallback ที่เสถียรกว่าบน mobile web
          </p>
          {shareMessage ? <p className="share-note">{shareMessage}</p> : null}
        </div>

        <BreakdownBars ranking={ranking} totals={totals} />

        <div className="detail-card">
          <div className="small-label">QA note</div>
          <h3>Balanced scoring repair</h3>
          <p className="muted-copy">
            ไฟล์ PDF ต้นทางมี 6 archetypes แต่ matrix เดิมไม่เปิดทางให้{" "}
            <strong>{personalities.energizer.name}</strong> เกิดขึ้นจริงใน flow หลัก
            เวอร์ชัน MVP นี้เลยซ่อม scoring ให้ทั้ง 6 บุคลิกมีโอกาสออกได้ครบ
            พร้อม tie-break ที่ deterministic
          </p>
        </div>
      </aside>
    </div>
  );
}

export default function App() {
  const [screen, setScreen] = useState("landing");
  const [displayName, setDisplayName] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [resolved, setResolved] = useState(null);
  const [shareState, setShareState] = useState("idle");
  const [shareMessage, setShareMessage] = useState("");

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [screen, currentIndex]);

  useEffect(() => {
    const activePersonality = resolved?.winner;
    if (!activePersonality) {
      document.documentElement.style.setProperty("--accent", "#95624a");
      document.documentElement.style.setProperty("--accent-soft", "#ead5c7");
      document.documentElement.style.setProperty("--accent-glow", "#f8efe8");
      return;
    }

    document.documentElement.style.setProperty("--accent", activePersonality.palette.accent);
    document.documentElement.style.setProperty("--accent-soft", activePersonality.palette.accentSoft);
    document.documentElement.style.setProperty("--accent-glow", activePersonality.palette.glow);
  }, [resolved]);

  function resetQuiz() {
    setScreen("landing");
    setCurrentIndex(0);
    setAnswers([]);
    setResolved(null);
    setShareState("idle");
    setShareMessage("");
  }

  function handleAnswer(option) {
    const nextAnswers = [...answers];
    nextAnswers[currentIndex] = {
      questionId: questions[currentIndex].id,
      optionId: option.id,
      primary: option.primary,
      secondary: option.secondary,
    };

    setAnswers(nextAnswers);

    window.setTimeout(() => {
      if (currentIndex === questions.length - 1) {
        setResolved(resolveResult(nextAnswers));
        setScreen("result");
        return;
      }

      setCurrentIndex((previousIndex) => previousIndex + 1);
    }, 220);
  }

  function handleBackOneQuestion() {
    if (currentIndex === 0) {
      return;
    }

    setCurrentIndex((previousIndex) => previousIndex - 1);
  }

  async function handleShareStory() {
    if (!resolved) {
      return;
    }

    const compatibleName = personalities[resolved.winner.worksWellWith].name;
    const shareUrl = `${window.location.origin}${window.location.pathname}`;

    setShareState("working");
    setShareMessage("");

    try {
      const blob = await renderStoryCard({
        personality: resolved.winner,
        displayName,
        compatibleName,
        shareUrl,
      });

      const fileName = `${resolved.winnerId}-story-card.png`;
      const file = new File([blob], fileName, { type: "image/png" });
      const shareText = `I got ${resolved.winner.name} (${resolved.winner.thaiName}) in the Pharmania Personality Quiz`;

      if (navigator.canShare?.({ files: [file] })) {
        await navigator.share({
          files: [file],
          text: shareText,
          title: resolved.winner.name,
        });
        setShareMessage("Opened the share sheet with a story-sized card.");
        setShareState("idle");
        return;
      }

      const objectUrl = URL.createObjectURL(blob);
      const anchor = document.createElement("a");
      anchor.href = objectUrl;
      anchor.download = fileName;
      document.body.append(anchor);
      anchor.click();
      anchor.remove();
      URL.revokeObjectURL(objectUrl);
      setShareMessage("Downloaded a 1080 x 1920 story card. Upload it to Instagram Story from your gallery.");
    } catch (error) {
      if (error?.name === "AbortError") {
        setShareMessage("Share was canceled.");
      } else {
        setShareMessage("Could not prepare the story card on this browser.");
      }
    } finally {
      setShareState("idle");
    }
  }

  async function handleCopyText() {
    if (!resolved) {
      return;
    }

    const text = [
      displayName.trim() ? `${displayName.trim()} got ${resolved.winner.name}` : `I got ${resolved.winner.name}`,
      `${resolved.winner.thaiName} • Inspired by ${resolved.winner.inspiredBy}`,
      resolved.winner.shareLine,
      `${window.location.origin}${window.location.pathname}`,
    ].join("\n");

    try {
      await navigator.clipboard.writeText(text);
      setShareMessage("Copied the result text and link.");
    } catch (_error) {
      setShareMessage("Clipboard access was blocked on this browser.");
    }
  }

  let stageLabel = "Landing";

  if (screen === "onboarding") {
    stageLabel = "Onboarding";
  } else if (screen === "quiz") {
    stageLabel = `Question ${currentIndex + 1}/${questions.length}`;
  } else if (screen === "result") {
    stageLabel = "Result and share";
  }

  return (
    <div className="app-shell">
      <div className="app-frame">
        <TopBar stageLabel={stageLabel} />

        {screen === "landing" ? (
          <LandingScreen onContinue={() => setScreen("onboarding")} />
        ) : null}

        {screen === "onboarding" ? (
          <OnboardingScreen
            displayName={displayName}
            onBack={() => setScreen("landing")}
            onNameChange={setDisplayName}
            onStartQuiz={() => setScreen("quiz")}
          />
        ) : null}

        {screen === "quiz" ? (
          <QuizScreen
            answers={answers}
            currentIndex={currentIndex}
            onAnswer={handleAnswer}
            onBack={handleBackOneQuestion}
          />
        ) : null}

        {screen === "result" && resolved ? (
          <ResultScreen
            displayName={displayName}
            onCopyText={handleCopyText}
            onReset={resetQuiz}
            onShareStory={handleShareStory}
            resolved={resolved}
            shareMessage={shareMessage}
            shareState={shareState}
          />
        ) : null}
      </div>
    </div>
  );
}
