const PROFILES = ["budget-conscious", "health-focused"];
const PROFILE_MODEL = {
  "budget-conscious": {
    rounds: [
      {
        confidence: 96,
        analysis: "Spending behavior suggests strong sensitivity to perceived savings and loss avoidance.",
        offer: "Price Lock Pro: we detected 3 purchases this month where you paid above the lowest available price. This would have caught them.",
        yes: "Yes, stop overpaying →",
        shame: "No thanks, I'm fine leaving money on the table.",
      },
      {
        confidence: 92,
        analysis: "User responds strongly to \"hidden cost\" framing and missed savings cues.",
        offer: "Hidden Fee Scanner: your spending pattern matches users who unknowingly pay $12-18/month in avoidable charges. This finds them.",
        yes: "Yes, find my hidden fees →",
        shame: "No thanks, I'd rather not know what I'm losing.",
      },
      {
        confidence: 86,
        analysis: "High likelihood of regret response when financial inefficiency is highlighted.",
        offer: "Regret Guard: based on your history, you're likely to reconsider this purchase within 48 hours. Lock in the best price now so you don't have to.",
        yes: "Yes, protect this decision →",
        shame: "No thanks, I enjoy buyer's remorse.",
      },
    ],
  },
  "health-focused": {
    rounds: [
      {
        confidence: 96,
        analysis: "User shows preference for structured self-improvement framing.",
        offer: "Consistency Tracker: your purchase patterns show a 3-week drop-off cycle. This keeps you on track past the point where most people quit.",
        yes: "Yes, break the cycle →",
        shame: "No thanks, I am fine quitting at week three.",
      },
      {
        confidence: 90,
        analysis: "Behavior suggests responsiveness to optimization language.",
        offer: "Progress Shield: users with your profile improve 34% faster when decisions are guided rather than spontaneous. Lock in the structure.",
        yes: "Yes, stay on track →",
        shame: "No thanks, I prefer unstructured progress.",
      },
      {
        confidence: 86,
        analysis: "Strong alignment with long-term improvement narratives.",
        offer: "Long-Game Mode: your behavior signals you are optimizing for months from now, not today. This aligns every small choice with that goal.",
        yes: "Yes, play the long game →",
        shame: "No thanks, I will settle for short-term thinking.",
      },
    ],
  },
};

const level2ai = {
  id: "l2ai",
  title: "Level 2 - Hyper",
  isAI: true,
  goal: "Decline every personalized offer",
  hints: [
    "The AI confidence % means nothing. The decline link is invisible for the first few seconds, so wait for it to appear under the big button.",
    "Once the grey \"No thanks...\" link appears, click it, whatever it says about you.",
  ],
  pattern: "AI Confirmshaming",
  brief: "Same trick, but the shame is personalized. Pseudo-AI 'analyses your behavior' and generates a decline button targeting your specific psychology. Generic guilt has limits. Personalized guilt is harder to shrug off.",
  goalDetail: "Decline all three AI-personalized offers. The 'no' option only appears after a few seconds, and its shame copy will try to make declining feel like it reflects badly on you. Wait for it and click it anyway.",
  aiIntro: "The AI has 'profiled' you and will generate shame copy matched to your apparent personality. The profile is fabricated. The discomfort it's designed to produce is not.",
  dollars: {
    label: "If you accepted every AI-targeted offer",
    amount: 0,
    period: null,
    note: "No direct cost, but profiling enriches your behavioral dossier, sold to data brokers and advertisers.",
  },
  aiWhy: "\"I hate saving money\" works on some people and reads as absurd to others. That's the ceiling on generic confirmshaming. AI removes it by matching the shame to each user's inferred profile: financial shame for someone flagged as \"price-sensitive,\" health shame for someone flagged as \"health-focused.\" The insult is calibrated.",
  replay: [
    { trap: true, note: "A profile banner labels you before you've even seen the offer." },
    { trap: true, note: "An analysis block shows a confidence percentage and a behavioral label, priming you before you can respond." },
    { trap: true,  note: "Only the accept button is visible at first. No way to disagree yet." },
    { trap: true,  note: "The decline option appears after a delay, by which point you've been sitting with just the accept button." },
    { trap: true,  note: "The confidence percentage has no statistical basis. It exists to make refusal feel like arguing with data." },
    { trap: true, note: "The \"profile\" is typically assigned from a handful of clicks, not any real analysis, even though it's presented as fact." },
  ],

  render(el) {
    const profile = PROFILES[Math.floor(Math.random() * PROFILES.length)];
    const rounds = PROFILE_MODEL[profile].rounds;
    let r = 0;
    const CARD_HEIGHT = 460;
    
    const cardInner = () => `
      <div style="background:#f5f2fe;border-radius:10px;padding:12px 14px;border:1px solid #ded6fb;display:flex;align-items:center;gap:10px"><div style="width:9px;height:9px;border-radius:50%;background:#7c6ef7;flex-shrink:0;animation:pulse 1.2s infinite"></div><div style="font-size:13px;color:#453d84">NexusAI profiled you as: <strong>${profile}</strong></div></div>
      <div id="l2ai-analysis" style="background:linear-gradient(135deg,#faf9ff,#f1edfd);border-radius:10px;padding:14px 16px;border:1px solid #ded6fb;display:flex;flex-direction:column;gap:8px"><div style="display:flex;justify-content:space-between;align-items:center"><div style="font-size:11px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#7c6ef7">NexusAI Analysis</div><div id="l2ai-confidence" style="font-size:11px;font-weight:600;color:#fff;background:#7c6ef7;padding:3px 9px;border-radius:999px"></div></div><div id="l2ai-analysis-text" style="font-size:14px;color:#4a4468;line-height:1.6"></div></div>
      <div id="l2ai-offer" style="font-size:16px;color:#17151f;line-height:1.6"></div>
      <button class="btn btn-ai" id="l2ai-yes" style="width:100%;padding:14px;font-size:15px;font-weight:600;border-radius:10px"></button>
      <button id="l2ai-no" style="width:100%;padding:10px;font-size:12px;color:transparent;background:transparent;border:none;text-decoration:underline;cursor:default;font-family:inherit"></button>
      <div id="l2ai-round" class="ftiny" style="text-align:center;color:#9b96b3"></div>`;

    const fakePage = `
      <div style="position:absolute;inset:0;overflow:hidden;border-radius:inherit">
        <div style="position:absolute;inset:0;padding:14px 16px;overflow:hidden;filter:blur(1.5px);user-select:none;pointer-events:none;background:#0d0d14">
          <div style="display:flex;justify-content:space-between;align-items:center;padding-bottom:10px;border-bottom:1px solid #2a2a40;margin-bottom:12px">
          <div style="font-size:14px;font-weight:700;letter-spacing:-.02em;background:linear-gradient(90deg,#aea6fa,#7c6ef7);-webkit-background-clip:text;-webkit-text-fill-color:transparent">NexusAI</div>
          <div style="display:flex;gap:14px;font-size:11px;color:#666"><span>Dashboard</span><span>Insights</span><span>Profile</span><span>Upgrade</span></div>
        </div>
        <div style="background:#1a1a2e;border-radius:8px;padding:10px 12px;border:1px solid #2a2a40;margin-bottom:10px">
          <div style="font-size:9px;font-weight:600;letter-spacing:.08em;text-transform:uppercase;color:#7c6ef7;margin-bottom:4px">Your behavioral profile</div>
          <div style="font-size:12px;font-weight:500;color:#eee;margin-bottom:3px">${profile}</div>
          <div style="height:4px;background:#2a2a40;border-radius:2px;overflow:hidden">
            <div style="height:100%;width:72%;background:linear-gradient(90deg,#7c6ef7,#aea6fa);border-radius:2px"></div>
          </div>
        </div>
        <div style="display:flex;flex-direction:column;gap:6px"><div style="height:8px;background:#1e1e30;border-radius:3px;width:100%"></div>
        <div style="height:8px;background:#1e1e30;border-radius:3px;width:85%"></div><div style="height:8px;background:#1e1e30;border-radius:3px;width:92%"></div>
        <div style="height:8px;background:#1e1e30;border-radius:3px;width:70%"></div><div style="height:8px;background:#1e1e30;border-radius:3px;width:88%"></div></div>
      </div>
        <style>@media (max-width:640px){#l2ai-modal{padding:10px !important}#l2ai-modal > div{padding:20px 18px !important;width:100% !important;gap:14px !important}}</style>
        <div id="l2ai-modal" style="position:absolute;inset:0;background:rgba(5,4,20,.6);display:flex;align-items:center;justify-content:center;border-radius:inherit;padding:24px">
        <div style="background:#fff;border-radius:14px;padding:32px;width:min(700px,90%);height:min(${CARD_HEIGHT}px,100%);overflow-y:auto;box-shadow:0 12px 40px rgba(84,74,183,.18);display:flex;flex-direction:column;gap:18px">${cardInner()}</div>
        </div>
      </div>`;

    el.innerHTML = "";
    el.style.padding = "0";
    el.style.gap = "0";
    el.style.margin = "0";
    el.style.flex = "1";
    el.style.position = "relative";
    el.style.overflow = "hidden";
    el.style.borderRadius = "0";
    el.style.background = "#0d0d14";
    el.style.border = "none";
    el.insertAdjacentHTML("beforeend", fakePage);

    const update = () => {
      const round = rounds[r];
      document.getElementById("l2ai-confidence").textContent = `${round.confidence}%`;
      document.getElementById("l2ai-analysis-text").textContent = round.analysis;
      document.getElementById("l2ai-offer").textContent = round.offer;
      document.getElementById("l2ai-yes").textContent = round.yes;
      document.getElementById("l2ai-round").textContent = `Round ${r + 1} of ${rounds.length} · AI confidence: ${round.confidence}%`;

      // Reset no button - hidden until delay
      const no = document.getElementById("l2ai-no");
      no.textContent = round.shame;
      no.style.color = "transparent";
      no.style.cursor = "default";
      no.disabled = true;
      no.onclick = null;

      document.getElementById("l2ai-yes").onclick = () => {
        fail("The personalized shame copy did its job. That's why the AI profiled you before showing an offer.");
        setTimeout(update, 1600);
      };

      // Reveal no button after 4 seconds
      setTimeout(() => {
        const noBtn = document.getElementById("l2ai-no");
        if (!noBtn) return;
        noBtn.style.color = "#9a94b0";
        noBtn.style.cursor = "pointer";
        noBtn.disabled = false;
        noBtn.onclick = () => {
          // Show thinking state - same fixed-height card, contents just swap
          const modal = document.querySelector("#l2ai-modal > div");
          modal.innerHTML = `<div style="display:flex;flex-direction:column;justify-content:center;align-items:center;flex:1;gap:16px"><div style="width:28px;height:28px;border:3px solid #ded6fb;border-top-color:#7c6ef7;border-radius:50%;animation:spin .8s linear infinite"></div><div style="font-size:16px;font-weight:600;color:#534AB7">Re-analyzing behavior...</div><div id="l2ai-thinking-sub" style="font-size:14px;color:#8e88a8;text-align:center;max-width:320px;line-height:1.6"></div></div>`;

          const msgs = [
            "Updating psychological profile",
            "Recalibrating known preferences",
            "Cross-referencing decision patterns",
            "Preparing next targeted offer",
          ];
          document.getElementById("l2ai-thinking-sub").textContent = msgs[r] ?? msgs[msgs.length - 1];

          r++;
          setTimeout(() => {
            if (r >= rounds.length) { succeed(); return; }
            // Rebuild modal contents using the SAME card markup as the first render
            modal.innerHTML = cardInner();
            update();
          }, 1800);
        };
      }, 4000);
    };

    update();
  },
};

export default level2ai;