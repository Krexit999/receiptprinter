(function () {
    const CALIBRATE_BASE_REQUIRED_LEVEL = 25;
    const MILESTONES = [
        {
            number: 1,
            name: 'RECEIPTS BOOST I',
            lines: ['Reward: +10% Receipts gain (non-gambling/crafting)', 'Stacks for all future shifts.']
        },
        {
            number: 2,
            name: 'XP BOOST I',
            lines: ['Reward: +10% XP gain (non-gambling)', 'Stacks for all future shifts.']
        },
        {
            number: 3,
            name: 'AUTOBUYER UPGRADE UNLOCK',
            lines: ['Reward: Unlock "Autobuyer" upgrade (appears in base upgrades list when unlocked)', 'Access gating only; buying/leveling is handled in upgrades.']
        },
        {
            number: 5,
            name: 'SPAWN TEMPO I',
            lines: ['Reward: +5% dot spawn rate', 'Stacks.']
        },
        {
            number: 7,
            name: 'UPGRADE DISCOUNT I',
            lines: ['Reward: -3% base upgrade costs', 'Stacks.']
        },
        {
            number: 8,
            name: 'RANGE QUALITY I',
            lines: ['Reward: +1% effectiveness of the Range upgrade', 'Stacks.']
        },
        {
            number: 9,
            name: 'OFFLINE SUMMARY',
            lines: ['Reward: Unlock offline gains summary panel/modal', 'Unlocked']
        },
        {
            number: 10,
            name: 'CALIBRATE CORE I',
            lines: ['Reward: +25% Receipts gain and +25% XP gain', 'Stacks.']
        },
        {
            number: 11,
            name: 'AUTO AIM UNLOCK',
            lines: ['Reward: Unlock "Auto Aim" upgrade (auto clicks dots)', 'Upgrade appears when unlocked.']
        },
        {
            number: 12,
            name: 'CHAIN EXTENSION I',
            lines: ['Reward: +1 dot to chain per click (multi-click chain count +1)', 'Stacks once per milestone unlock.']
        },
        {
            number: 13,
            name: 'SPAWN STABILITY',
            lines: ['Reward: Reduce edge spawns / clamp dots to safer zone', 'Applies to dot spawn positioning.']
        },
        {
            number: 14,
            name: 'UPGRADE DISCOUNT II',
            lines: ['Reward: another -3% base upgrade costs', 'Stacks.']
        },
        {
            number: 15,
            name: 'XP BOOST II',
            lines: ['Reward: +5% XP gain', 'Stacks.']
        },
        {
            number: 16,
            name: 'RECEIPTS BOOST II',
            lines: ['Reward: +15% Receipts gain', 'Stacks.']
        },
        {
            number: 17,
            name: 'WORLD MOMENTUM',
            lines: ['Reward: After switching worlds, gain +10% receipts gain for 30s', 'Real timed buff with countdown.']
        },
        {
            number: 18,
            name: 'AUTO AIM VALUE UNLOCK',
            lines: ['Reward: Unlock "Auto Aim Value" upgrade (boosts auto-click value)', 'Upgrade appears when unlocked.']
        },
        {
            number: 20,
            name: 'SERVICE PERKS UNLOCK',
            lines: ['Reward: Unlock "Service Perks" section/tab', 'Perks panel unlocked.']
        },
        {
            number: 21,
            name: 'SPAWN TEMPO II',
            lines: ['Reward: +10% dot spawn rate', 'Stacks.']
        },
        {
            number: 22,
            name: 'XP BOOST III',
            lines: ['Reward: +15% XP gain', 'Stacks.']
        },
        {
            number: 25,
            name: 'MORE RECOIL UNLOCK',
            lines: ['Reward: Unlock "More Recoil" service upgrade (doubles recoil limit).', 'Upgrade appears in Service upgrades.']
        },
        {
            number: 30,
            name: 'SHIFT STABILITY',
            lines: ['Reward: Keep 10% of current run receipts after starting a new shift (carryover)', 'Applies during shift reset.']
        }
    ];

    let overlayEl = null;
    let leftPanelEl = null;
    let rightPanelEl = null;
    let requirementEl = null;
    let researchRequirementEl = null;
    let rewardEl = null;
    let confirmBtn = null;
    let cancelBtn = null;
    let prestigeBtn = null;
    let benefitsEl = null;
    let calibrateBound = false;

    function getState() {
        const state = typeof window !== 'undefined' ? window.calibrateState : null;
        if (!state || typeof state !== 'object') {
            return { calibrationCount: 0, calibrationPoints: 0 };
        }
        return state;
    }

    function getCurrentLevel() {
        if (typeof gameState !== 'undefined' && gameState && Number.isFinite(gameState.level)) {
            return gameState.level;
        }
        if (typeof window !== 'undefined' && window.gameState && Number.isFinite(window.gameState.level)) {
            return window.gameState.level;
        }
        return 0;
    }

    function getCalibrateRequiredLevel() {
        const state = getState();
        const count = Math.max(0, Number(state.calibrationCount) || 0);
        return CALIBRATE_BASE_REQUIRED_LEVEL + count;
    }

    function canCalibrate() {
        return getCurrentLevel() >= getCalibrateRequiredLevel();
    }

    function previewCalibrateGain() {
        return canCalibrate() ? 1 : 0;
    }

    function getCalibrateMultipliers() {
        const state = getState();
        const count = Math.max(0, Number(state.calibrationCount) || 0);
        return {
            currencyMult: 1 + 0.1 * count,
            xpMult: 1 + 0.1 * count,
            efficiencyMult: 1 + 0.05 * count,
            autobuyerUnlocked: count >= 3
        };
    }

    function buildMilestones() {
        const state = getState();
        const reached = Math.max(0, Number(state.calibrationCount) || 0);
        return MILESTONES.map((milestone) => ({
            index: milestone.number,
            name: milestone.name,
            lines: milestone.lines,
            unlocked: reached >= milestone.number
        }));
    }

    function renderBenefits() {
        if (!benefitsEl) {
            return;
        }
        const benefits = buildMilestones();
        benefitsEl.innerHTML = '';
        benefits.forEach((benefit) => {
            const block = document.createElement('div');
            block.className = 'calibrate-benefit';
            if (benefit.unlocked) {
                block.classList.add('is-unlocked');
            }

            const label = document.createElement('div');
            label.className = 'benefit-label';
            label.textContent = `MILESTONE ${String(benefit.index).padStart(2, '0')} - ${benefit.name}`;

            const status = document.createElement('div');
            status.className = 'benefit-status';
            status.textContent = benefit.unlocked ? 'UNLOCKED' : `REQUIRES ${benefit.index} CALIBRATIONS`;

            const details = document.createElement('div');
            details.className = 'benefit-details';
            benefit.lines.forEach((lineText) => {
                const line = document.createElement('div');
                line.className = 'benefit-line';
                line.textContent = lineText;
                details.appendChild(line);
            });

            block.appendChild(label);
            block.appendChild(status);
            block.appendChild(details);
            benefitsEl.appendChild(block);
        });
    }

    function updateLeftPanel() {
        if (!requirementEl || !rewardEl || !confirmBtn) {
            return;
        }
        const gain = previewCalibrateGain();
        const state = getState();
        const nextCount = Math.max(0, Math.floor(Number(state.calibrationCount) || 0)) + 1;
        let gate = null;
        if (typeof window !== 'undefined' && typeof window.__getCalibrationResearchGate === 'function') {
            gate = window.__getCalibrationResearchGate(nextCount);
        }
        requirementEl.textContent = `Reach Level ${getCalibrateRequiredLevel()} to start a new shift.`;
        const isResearchGated = Boolean(gate && gate.ok === false);
        requirementEl.classList.toggle('is-research-gated', isResearchGated);
        if (researchRequirementEl) {
            if (isResearchGated) {
                const requiredLevel = Math.max(0, Math.floor(Number(gate.requiredLevel) || 0));
                researchRequirementEl.textContent = `You need Diagnostics Level ${requiredLevel} to start a new shift.`;
                researchRequirementEl.classList.add('is-research-gated');
            } else {
                researchRequirementEl.textContent = '';
                researchRequirementEl.classList.remove('is-research-gated');
            }
        }
        rewardEl.textContent = `You will gain: ${gain} Service Stamps`;
        const allow = canCalibrate() && gain > 0 && (!gate || gate.ok);
        confirmBtn.disabled = !allow;
        confirmBtn.setAttribute('aria-disabled', allow ? 'false' : 'true');
    }

    function openOverlay(fromManager = false) {
        if (!overlayEl) {
            return;
        }
        if (!fromManager && typeof window !== 'undefined' && typeof window.openOverlay === 'function') {
            window.openOverlay('calibrate');
            return;
        }
        overlayEl.classList.add('is-open');
        overlayEl.setAttribute('aria-hidden', 'false');
        if (typeof window !== 'undefined' && typeof window.__setOverlayState === 'function') {
            window.__setOverlayState('calibrate');
        }
        updateLeftPanel();
        renderBenefits();
    }

    function closeOverlay(fromManager = false) {
        if (!overlayEl) {
            return;
        }
        if (!fromManager && typeof window !== 'undefined' && typeof window.closeOverlay === 'function') {
            window.closeOverlay('calibrate');
            return;
        }
        overlayEl.classList.remove('is-open');
        overlayEl.setAttribute('aria-hidden', 'true');
        if (typeof window !== 'undefined' && typeof window.__clearOverlayState === 'function') {
            window.__clearOverlayState('calibrate');
        }
    }

    function handleOverlayClick(event) {
        if (!overlayEl) {
            return;
        }
        if (event.target === overlayEl) {
            closeOverlay();
        }
    }

    function handleKeydown(event) {
        if (!overlayEl || !overlayEl.classList.contains('is-open')) {
            return;
        }
        if (event.key === 'Escape') {
            closeOverlay();
        }
    }

    function performCalibrate() {
        if (!canCalibrate()) {
            return false;
        }
        let gain = previewCalibrateGain();
        if (gain <= 0) {
            return false;
        }
        if (typeof window !== 'undefined' && typeof window.__getActiveBlueprintEffects === 'function') {
            try {
                const effects = window.__getActiveBlueprintEffects();
                const bonus = effects ? Math.max(0, Math.floor(Number(effects.calibrationPointBonus) || 0)) : 0;
                if (bonus > 0) {
                    gain += bonus;
                }
            } catch (error) {
                // ignore
            }
        }
        const state = getState();
        const nextCount = Math.max(0, Math.floor(Number(state.calibrationCount) || 0)) + 1;
        if (typeof window !== 'undefined' && typeof window.__getCalibrationResearchGate === 'function') {
            const gate = window.__getCalibrationResearchGate(nextCount);
            if (gate && gate.ok === false) {
                if (requirementEl) {
                    requirementEl.classList.add('is-research-gated');
                }
                if (researchRequirementEl) {
                    const req = Math.max(0, Math.floor(Number(gate.requiredLevel) || 0));
                    researchRequirementEl.textContent = `You need Diagnostics Level ${req} to start a new shift.`;
                    researchRequirementEl.classList.add('is-research-gated');
                }
                return false;
            }
        }
        state.calibrationPoints = Math.max(0, Math.floor(Number(state.calibrationPoints) || 0)) + gain;
        state.calibrationCount = nextCount;
        if (typeof window !== 'undefined' && window.gameState && typeof window.gameState === 'object') {
            window.gameState.runStartTimeMs = Date.now();
        }
        if (typeof window.performCalibrateReset === 'function') {
            window.performCalibrateReset();
        } else if (typeof performCalibrateReset === 'function') {
            performCalibrateReset();
        }
        if (typeof window.updateMilestoneEffects === 'function') {
            window.updateMilestoneEffects();
        }
        if (typeof scheduleSave === 'function') {
            scheduleSave();
        }
        closeOverlay();
        return true;
    }

    function initCalibrateUI() {
        if (calibrateBound) {
            return;
        }
        overlayEl = document.getElementById('calibrate-overlay');
        leftPanelEl = document.getElementById('calibrate-left');
        rightPanelEl = document.getElementById('calibrate-right');
        requirementEl = document.getElementById('calibrate-requirement');
        researchRequirementEl = document.getElementById('calibrate-research-requirement');
        rewardEl = document.getElementById('calibrate-reward');
        confirmBtn = document.getElementById('calibrate-confirm');
        cancelBtn = document.getElementById('calibrate-cancel');
        prestigeBtn = document.getElementById('prestige-btn');
        benefitsEl = document.getElementById('calibrate-benefits');

        if (!overlayEl || !leftPanelEl || !rightPanelEl || !confirmBtn || !cancelBtn || !prestigeBtn) {
            return;
        }

        calibrateBound = true;
        prestigeBtn.addEventListener('click', openOverlay);
        cancelBtn.addEventListener('click', closeOverlay);
        confirmBtn.addEventListener('click', performCalibrate);
        overlayEl.addEventListener('click', handleOverlayClick);
        document.addEventListener('keydown', handleKeydown);
    }

    window.Calibrate = {
        initCalibrateUI,
        getCalibrateMultipliers,
        canCalibrate,
        previewCalibrateGain,
        performCalibrate,
        openOverlay,
        closeOverlay
    };
})();


