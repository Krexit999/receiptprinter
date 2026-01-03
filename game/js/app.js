const ORB_DIAG = false;
const REBRAND = {
    panels: {
        gather: 'PRINT'
    },
    tabs: {
        currency: 'RECEIPTS',
        calibration: 'SERVICE',
        research: 'DIAGNOSTICS'
    },
    currencies: {
        currency: 'Receipts',
        qcCredits: 'Ink Credits',
        qcCreditsLower: 'ink credits',
        calibrationPoints: 'Service Stamps',
        calibrationPointsShort: 'SS',
        calibrationPointsLong: 'Service Stamps (SS)',
        fragments: 'Paper Scraps',
        fragmentsWithTiers: 'Paper Scraps (T1–T5)',
        tonerDust: 'Toner Dust',
        toner: 'Toner'
    },
    scan: {
        toggle: 'INSPECT',
        toast: {
            scraps: 'Paper Scraps'
        }
    },
    research: {
        title: 'Diagnostics / QC',
        blueprints: 'TEMPLATES',
        back: 'BACK',
        levelLabel: 'Diagnostics Level',
        creditsLabel: 'Ink Credits',
        xpLabel: 'XP',
        scrapsLabel: 'Paper Scraps',
        upgradesLabel: 'Inspect Upgrades',
        inspectSpeed: 'Inspect Speed',
        tierOdds: 'Tier Odds',
        multiFragment: 'Multi-Scrap',
        rareTypeChance: 'Special Chance',
        qcYield: 'INK YIELD',
        successZone: 'Success Zone',
        buy: 'BUY',
        merge1: 'MERGE 1',
        mergeMax: 'MERGE MAX',
        mergePrefix: 'MERGE'
    },
    blueprints: {
        title: 'TEMPLATES',
        inventoryTitle: 'SUPPLY DRAWER',
        caseNames: {
            qcCache: 'PAPER BUNDLE',
            archiveCase: 'INK CRATE',
            encryptedCanister: 'SERVICE CANISTER'
        },
        revealOpening: 'PRINTING...',
        revealContinue: 'TAKE RECEIPT',
        equipTitle: 'Equip Template',
        noCompleted: 'No completed templates yet.',
        noUnlocked: 'No templates unlocked yet.'
    },
    rarityLabels: {
        common: 'STANDARD',
        rare: 'PREMIUM',
        legendary: 'INDUSTRIAL',
        mythic: 'PROTOTYPE',
        scope: 'MASTER'
    },
    errors: {
        targetFee: 'Not enough Ink Credits for target fee.'
    },
    hud: {
        xpLabel: 'SHIFT XP:'
    },
    calibration: {
        action: 'START NEW SHIFT',
        prompt: 'Start a new shift?',
        reachLevel: 'Reach Level {LEVEL} to start a new shift.',
        gainPoints: 'You will gain: {AMOUNT} Service Stamps',
        needsDiagnostics: 'You need Diagnostics Level {LEVEL} to start a new shift.',
        pointsName: 'Service Stamps',
        runsName: 'Shifts Completed'
    },
    dotTypes: {
        normal: 'Normal',
        shielded: 'JAM GUARD',
        split: 'DOUBLE-FEED',
        charged: 'OVERDRIVE',
        leech: 'INK LEAK',
        link: 'TANDEM PRINT',
        overload: 'THERMAL SPIKE'
    }
};

const currencyValueEl = document.getElementById('currencyValue');
const progressValueEl = document.getElementById('progressValue');
const progressTargetValueEl = document.getElementById('progressTargetValue');
const hexGrid = document.getElementById('hexGrid');
const networkPillSlot = document.getElementById('networkPillSlot');
const detailsStage = document.getElementById('detailsStage');
const panelIndicatorEl = document.getElementById('panelIndicator');
const panelPrevBtn = document.getElementById('panelPrev');
const panelNextBtn = document.getElementById('panelNext');
const panelTrackEl = document.querySelector('.panel-track');
const progressPillEl = document.querySelector('.progress-pill');
const docEl = document.documentElement;
const detailsHeadEl = document.querySelector('.details-head');
const scrollBlockKeys = new Set(['Space', 'Spacebar', 'PageDown', 'PageUp', 'ArrowDown', 'ArrowUp', 'End', 'Home']);
const buyModeToggle = document.getElementById('buyModeToggle');
const buyModeMenu = document.getElementById('buyModeMenu');
const buyModeLabelEl = document.getElementById('buyModeLabel');
const buyModeWrapper = document.querySelector('[data-buy-mode]');
const buyModeOptions = buyModeMenu ? Array.from(buyModeMenu.querySelectorAll('.buy-mode-option')) : [];
const currencyBtn = document.getElementById('currency-btn');
const currencyMenu = document.getElementById('currencyMenu');
const currencyLabelEl = document.getElementById('currencyLabel');
const currencySelectorEl = currencyBtn ? currencyBtn.closest('.currency-selector') : null;
const worldStackEl = document.querySelector('.world-stack');
const worldPillEl = document.querySelector('.world-pill');
const dotCounterEl = document.getElementById('dotCounterPill');
const hudDotBarEl = document.getElementById('hudDotBar');
const adminButton = document.getElementById('admin-button');
const adminMenuEl = document.getElementById('admin-menu');
const adminCurrencySelect = document.getElementById('adminCurrencySelect');
const adminCurrencyInput = document.getElementById('adminCurrencyInput');
const adminCurrencyApplyBtn = document.getElementById('adminCurrencyApply');
const adminCurrencyErrorEl = document.getElementById('adminCurrencyError');
const adminXpTargetSelect = document.getElementById('adminXpTargetSelect');
const adminXPInput = document.getElementById('adminXPInput');
const adminXPApplyBtn = document.getElementById('adminXPApply');
const adminXPErrorEl = document.getElementById('adminXPError');
const adminWorldSelect = document.getElementById('adminWorldSelect');
const adminWorldApplyBtn = document.getElementById('adminWorldApply');
const adminWorldErrorEl = document.getElementById('adminWorldError');
const adminUpgradeWorldSelect = document.getElementById('adminUpgradeWorldSelect');
const adminUpgradeSelect = document.getElementById('adminUpgradeSelect');
const adminUpgradeLevelInput = document.getElementById('adminUpgradeLevelInput');
const adminUpgradeApplyBtn = document.getElementById('adminUpgradeApply');
const adminUpgradeErrorEl = document.getElementById('adminUpgradeError');
const adminResetLayerSelect = document.getElementById('adminResetLayerSelect');
const adminResetLayerLevelInput = document.getElementById('adminResetLayerLevelInput');
const adminResetLayerApplyBtn = document.getElementById('adminResetLayerApply');
const adminResetLayerErrorEl = document.getElementById('adminResetLayerError');
const adminResetBtn = document.getElementById('adminResetBtn');
const adminResetErrorEl = document.getElementById('adminResetError');
const perksOverlay = document.getElementById('perks-overlay');
const perksWindow = document.getElementById('perks-window');
const perksCloseBtn = document.getElementById('perks-close');
const trainingModeTitleEl = document.getElementById('training-mode-title');
const moduleInventoryOverlay = document.getElementById('module-inventory-overlay');
const moduleInventoryWindow = document.getElementById('module-inventory-window');
const moduleInventoryCloseBtn = document.getElementById('module-inventory-close');
const moduleInventoryTrigger = document.getElementById('module-inventory-trigger');
const deleteModeToggleBtn = document.getElementById('delete-mode-toggle');
const deleteModeSelectAllBtn = document.getElementById('delete-mode-select-all');
const deleteModeCancelBtn = document.getElementById('delete-mode-cancel');
const deleteModeDoneBtn = document.getElementById('delete-mode-done');
const routingToggleBtn = document.getElementById('routing-toggle');
const routingCancelBtn = document.getElementById('routing-cancel');
const routingConfirmBtn = document.getElementById('routing-confirm');
const trainingStatusEl = document.getElementById('training-status');
const trainingHeaderEl = document.getElementById('training-header');
const trainingAmplifierPillEl = document.getElementById('training-amplifier-pill');
const trainingAmplifierIconWrapEl = document.querySelector('.training-amplifier-icon');
const trainingAmplifierTextEl = document.querySelector('.training-amplifier-text');
const trainingSlotEl = document.getElementById('training-slot');
const trainingSlotWindowEl = document.getElementById('training-slot-window');
const trainingSlotListEl = document.getElementById('training-slot-list');
const routingCablesEl = document.getElementById('routing-cables');
const signalInEl = document.getElementById('signal-in');
const signalOutEl = document.getElementById('signal-out');
const moduleInventoryListEl = document.getElementById('module-inventory-list');
const moduleInventoryInfoEl = document.getElementById('module-inventory-info');
const moduleInventoryIconEl = document.getElementById('module-inventory-icon');
const moduleInventoryNameEl = document.getElementById('module-inventory-name');
const moduleInventoryDescEl = document.getElementById('module-inventory-desc');
const moduleInventoryRecoilEl = document.getElementById('module-inventory-recoil');
const moduleInventoryCapEl = document.getElementById('module-inventory-cap');
const moduleInventoryTypeEl = document.getElementById('module-inventory-type');
const moduleInventoryXpEl = document.getElementById('module-inventory-xp');
const moduleInventoryXpFillEl = document.getElementById('module-inventory-xp-fill');
const moduleListEl = document.getElementById('module-list');
const moduleGridEl = document.getElementById('module-grid');
const moduleInfoEl = document.getElementById('module-info');
const moduleInfoIconEl = document.getElementById('module-info-icon');
const moduleInfoNameEl = document.getElementById('module-info-name');
const moduleInfoDescEl = document.getElementById('module-info-desc');
const moduleInfoPlacementsEl = document.getElementById('module-info-placements');
const moduleInfoRecoilEl = document.getElementById('module-info-recoil');
const routingInfoEl = document.getElementById('routing-info');
const routingPanelEmptyEl = document.getElementById('routing-panel-empty');
const routingPanelContentEl = document.getElementById('routing-panel-content');
const modulePlacementHintsEl = document.getElementById('module-placement-hints');
const modulePlacementListEl = document.getElementById('module-placement-list');
const recoilBarEl = document.getElementById('recoil-bar');
const recoilValueEl = document.getElementById('recoil-text') || document.getElementById('recoil-value');
let signalXpValueEl = document.getElementById('signal-xp-value');
let orbCanvas = document.getElementById('orbCanvas');
const gatherPanelEl = document.getElementById('panel-gather');
const upgradesScreenEl = document.querySelector('#panel-upgrades .upgrades-screen');
const researchViewEl = document.getElementById('research-view');
const scanModeToggleBtn = document.getElementById('scan-mode-toggle');
const blueprintInventoryBtn = document.getElementById('blueprint-inventory-button');
const blueprintsOverlay = document.getElementById('blueprints-overlay');
const blueprintsWindow = document.getElementById('blueprints-window');
const blueprintsCloseBtn = document.getElementById('blueprints-close');
const blueprintsContentEl = document.getElementById('blueprints-content');
const blueprintInventoryOverlay = document.getElementById('blueprint-inventory-overlay');
const blueprintInventoryWindow = document.getElementById('blueprint-inventory-window');
const blueprintInventoryCloseBtn = document.getElementById('blueprint-inventory-close');
const blueprintInventoryContentEl = document.getElementById('blueprint-inventory-content');
const scannerOverlayEl = document.getElementById('scanner-overlay');
const scannerWindowEl = document.getElementById('scanner-window');
const scannerCloseEl = document.getElementById('scanner-close');
const scannerContentEl = document.getElementById('scanner-content');


const scanProgressBarEl = document.getElementById('scan-progress-bar');
const scanProgressFillEl = document.getElementById('scan-progress-fill');
const scanProgressLabelEl = document.getElementById('scan-progress-label');
const scanSuccessZoneEl = document.getElementById('scan-success-zone');
const scanToastContainerEl = document.getElementById('scan-toast-container');
const settingsNavButtons = Array.from(document.querySelectorAll('[data-settings-nav]'));
const settingsSections = Array.from(document.querySelectorAll('[data-settings-section]'));
const settingsToggleRows = Array.from(document.querySelectorAll('.toggle-row'));
const settingsToggleLookup = new Map();
const DEFAULT_TOGGLE_STATES = new Map();
const settingsToggleState = {};
let pendingScientificNotationSetting = null;
let pendingSettingsToggleState = null;
let activeSettingsSection = 'settings';
let buyMode = '1x';
let isBuyModeMenuOpen = false;
let isAdminMenuOpen = false;
let isPerksOverlayOpen = false;
let isModuleInventoryOpen = false;
let isBlueprintsOverlayOpen = false;
let isBlueprintInventoryOverlayOpen = false;
let isScannerOverlayOpen = false;
let perksInitialized = false;
let perksGridBuilt = false;
let selectedPerkModuleId = null;
let selectedInventoryModuleId = null;
let blueprintsActiveRarity = 'common';
let blueprintsSelectedSetId = null;
let blueprintsSearchQuery = '';
let blueprintOpeningState = { isOpening: false, reveal: null, openedChestType: null };
let isChestRevealAnimating = false;
const CHEST_REVEAL_TOTAL_MS = 1400;
let isBlueprintEquipOverlayOpen = false;
let blueprintEquipSearchQuery = '';
let bpChestRevealUi = {
    isOpen: false,
    phase: 'idle', // idle | animating | finished
    animTimer: null
};
let scannerOverlayMounted = false;
let scannerUiEls = null;

function clearBpChestRevealTimers() {
    if (bpChestRevealUi.animTimer) {
        clearTimeout(bpChestRevealUi.animTimer);
        bpChestRevealUi.animTimer = null;
    }
}

function ensureBpChestRevealOverlay() {
    let overlay = document.getElementById('bpChestRevealOverlay');
    if (overlay) {
        return overlay;
    }
    overlay = document.createElement('div');
    overlay.id = 'bpChestRevealOverlay';
    overlay.className = 'bp-chest-reveal-overlay';
    overlay.setAttribute('aria-hidden', 'true');
    overlay.innerHTML = `
        <div class="bp-chest-reveal-card" role="dialog" aria-modal="true" aria-label="Chest opening">
            <div class="bp-chest-opening-text" id="bpChestOpeningText">${REBRAND.blueprints.revealOpening}</div>
            <div class="bp-chest-speedlines" aria-hidden="true"></div>
            <div class="bp-chest-flash" aria-hidden="true"></div>
            <div class="bp-piece-reveal" id="bpPieceReveal">
                <div class="bp-piece-tile" id="bpPieceTile">
                    <span class="bp-piece-tile-text" id="bpPieceTileText"></span>
                    <div class="bp-dup-stamp" id="bpDupStamp" aria-hidden="true">DUPLICATE!</div>
                </div>
                <div class="bp-piece-id" id="bpPieceId"></div>
                <div class="bp-piece-setname" id="bpPieceSetName"></div>
                <div class="bp-piece-dust" id="bpPieceDust"></div>
                <button type="button" class="buy-button bp-chest-continue" id="bpChestContinueBtn">${REBRAND.blueprints.revealContinue}</button>
            </div>
        </div>
    `;
    overlay.addEventListener('click', (event) => {
        event.preventDefault();
        event.stopPropagation();
    });
    const continueBtn = overlay.querySelector('#bpChestContinueBtn');
    if (continueBtn) {
        continueBtn.addEventListener('click', (event) => {
            event.preventDefault();
            event.stopPropagation();
            if (!bpChestRevealUi.isOpen) return;
            if (isChestRevealAnimating) return;
            closeBpChestRevealOverlay();
        });
    }
    document.addEventListener('keydown', (event) => {
        if (!bpChestRevealUi.isOpen) return;
        if (event.key !== 'Escape') return;
        event.preventDefault();
        event.stopImmediatePropagation();
        if (isChestRevealAnimating) {
            return;
        }
        if (bpChestRevealUi.phase === 'finished') {
            closeBpChestRevealOverlay();
        }
    });
    document.body.appendChild(overlay);
    return overlay;
}

function closeBpChestRevealOverlay() {
    const overlay = document.getElementById('bpChestRevealOverlay');
    if (!overlay) return;
    clearBpChestRevealTimers();
    bpChestRevealUi.isOpen = false;
    bpChestRevealUi.phase = 'idle';
    isChestRevealAnimating = false;
    overlay.classList.remove('is-open', 'is-opening-seq', 'is-hold', 'is-finished', 'is-reduced-motion', 'is-duplicate');
    overlay.setAttribute('aria-hidden', 'true');
}

function finishBpChestRevealToFinished() {
    const overlay = document.getElementById('bpChestRevealOverlay');
    if (!overlay) return;
    clearBpChestRevealTimers();
    bpChestRevealUi.phase = 'finished';
    isChestRevealAnimating = false;
    overlay.classList.add('is-hold', 'is-finished');
    overlay.classList.remove('is-opening-seq');
}

function playChestOpenAnimation(result, caseType) {
    if (!result || !result.pieceId) {
        return;
    }
    if (isChestRevealAnimating) {
        return;
    }
    const overlay = ensureBpChestRevealOverlay();
    clearBpChestRevealTimers();

    const pieceId = String(result.pieceId || '');
    const rarityLetter = result.rarityLetter ? String(result.rarityLetter) : pieceId.slice(0, 1);
    const setIndex = Number.isFinite(result.setIndex)
        ? Math.max(1, Math.floor(Number(result.setIndex)))
        : Math.max(1, Math.floor(Number(pieceId.slice(1).split('-')[0]) || 1));
    const setName = BLUEPRINT_SETS
        && BLUEPRINT_SETS[rarityLetter]
        && BLUEPRINT_SETS[rarityLetter][setIndex]
        && BLUEPRINT_SETS[rarityLetter][setIndex].name
        ? BLUEPRINT_SETS[rarityLetter][setIndex].name
        : String(result.setName || '');

    const tileText = overlay.querySelector('#bpPieceTileText');
    const idEl = overlay.querySelector('#bpPieceId');
    const nameEl = overlay.querySelector('#bpPieceSetName');
    const dustEl = overlay.querySelector('#bpPieceDust');
    const isDuplicate = Boolean(result.isDuplicate ?? result.duplicate);
    const dustAwarded = Math.max(0, Math.floor(Number(result.duplicateDustAwarded) || 0));

    overlay.classList.toggle('is-duplicate', isDuplicate);
    if (tileText) tileText.textContent = pieceId;
    if (idEl) idEl.textContent = pieceId;
    if (nameEl) nameEl.textContent = setName;
    if (dustEl) {
        dustEl.textContent = isDuplicate && dustAwarded > 0 ? `+${formatInt(dustAwarded)} ${REBRAND.currencies.toner}` : '';
    }

    const reduced = typeof window !== 'undefined'
        && window.matchMedia
        && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    bpChestRevealUi.isOpen = true;
    bpChestRevealUi.phase = 'animating';
    isChestRevealAnimating = true;
    overlay.setAttribute('aria-hidden', 'false');
    overlay.classList.add('is-open');
    overlay.classList.toggle('is-reduced-motion', Boolean(reduced));

    overlay.classList.remove('is-opening-seq', 'is-hold', 'is-finished');
    void overlay.offsetWidth; // restart animations
    overlay.classList.add('is-opening-seq');

    if (reduced) {
        bpChestRevealUi.animTimer = setTimeout(() => finishBpChestRevealToFinished(), 60);
        return;
    }
    bpChestRevealUi.animTimer = setTimeout(() => finishBpChestRevealToFinished(), CHEST_REVEAL_TOTAL_MS);
}
let blueprintInventoryMounted = false;
let blueprintInventoryEls = null;
let blueprintInventorySelectedChest = 'qcCache';
let lastBlueprintInventoryOptionsKey = '';
let blueprintTargetDropdownOpen = false;
let blueprintTargetDropdownQueuedDir = 0;
let blueprintPrintMode = false;
const TRAINING_SLOT_ROW_HEIGHT = 56;
const TRAINING_SLOT_WHEEL_THRESHOLD = 40;
const TRAINING_SLOT_SCROLL_DEBOUNCE_MS = 110;
// Tuning: aim ~1 hour for level 1→2 at ~100 power and neutral modifiers.
const TRAINING_XP_RATE_MULT = 50;
const TIER_SCALE = Array.from({ length: 10 }, (_, index) => Math.pow(10, 3 * index));

function clampPerkLevel(level) {
    const numeric = Math.floor(Number(level) || 1);
    return Math.max(1, Math.min(10, numeric));
}

function getTierScale(level) {
    return TIER_SCALE[clampPerkLevel(level) - 1] || 1;
}
let trainingSlotIndex = 0;
let trainingSlotWheelAccum = 0;
let trainingSlotWheelLock = false;
let trainingSlotWheelUnlockTimeout = null;
let perksTriggerBtn = null;
let scannerTriggerBtn = null;
let recoilWarningEl = null;
let perkWarningEl = null;
let perkWarningTimeoutId = null;
let perkSummaryEl = null;
let perkSummaryValues = null;
let perkSummaryOverchargeEl = null;
let isPerkDragPlacing = false;
let isPerkDragRemoving = false;
let isDeleteModeActive = false;
let deleteDragMode = null;
let isRoutingModeActive = false;
let isRoutingArmed = false;
let routingStartNode = null;
let isRoutingDragActive = false;
let routingDragLastNode = null;
let lastPerkBuilderEffects = null;

function isRoutingSystemEnabled(builder = getPerkBuilderState()) {
    if (!builder) {
        return false;
    }
    if (builder.routingEnabled) {
        return true;
    }
    return Array.isArray(builder.routingCables) && builder.routingCables.length > 0;
}

function getOverclockBoostState(builder = getPerkBuilderState(), now = Date.now()) {
    const activeUntil = Math.max(0, Number(builder?.overclockBoostActiveUntilMs) || 0);
    const cooldownUntil = Math.max(0, Number(builder?.overclockBoostCooldownUntilMs) || 0);
    const activeRemainingMs = Math.max(0, activeUntil - now);
    const cooldownRemainingMs = Math.max(0, cooldownUntil - now);
    return {
        active: activeRemainingMs > 0,
        activeRemainingMs,
        cooldownRemainingMs
    };
}

function activateOverclockBoost(builder = getPerkBuilderState(), now = Date.now()) {
    const state = getOverclockBoostState(builder, now);
    if (state.active || state.cooldownRemainingMs > 0) {
        return false;
    }
    const activeUntil = now + OVERCLOCK_BOOST_DURATION_MS;
    builder.overclockBoostActiveUntilMs = activeUntil;
    builder.overclockBoostCooldownUntilMs = activeUntil + OVERCLOCK_BOOST_COOLDOWN_MS;
    scheduleSave();
    return true;
}

function updatePerksModeTitle() {
    if (!trainingModeTitleEl) {
        return;
    }
    if (isDeleteModeActive) {
        trainingModeTitleEl.textContent = 'Deleting';
        return;
    }
    if (isRoutingModeActive && isRoutingArmed) {
        trainingModeTitleEl.textContent = 'Routing';
        return;
    }
    const routingState = lastRoutingState;
    const trainingActive = Boolean(
        routingState
        && routingState.trainingActive
        && !routingState.unstable
        && routingState.trainingTargetStatus
        && routingState.trainingTargetStatus.requirementMet
    );
    trainingModeTitleEl.textContent = trainingActive ? 'Training' : 'Inactive';
}
let trainingTickMs = 0;
let lastRoutingState = null;
let moduleInfoRefreshMs = 0;
let perkUiRenderFrameId = null;
let perkUiRenderReason = null;
let routingRefreshFrameId = null;
let routingRefreshRetriesLeft = 0;
let trainingLoopIntervalId = null;
let trainingLoopLastMs = 0;
let activeCurrencyKey = 'currency';

function startTrainingBackgroundLoop() {
    if (trainingLoopIntervalId) {
        return;
    }
    trainingLoopLastMs = performance.now();
    trainingLoopIntervalId = setInterval(() => {
        const now = performance.now();
        let dt = now - trainingLoopLastMs;
        trainingLoopLastMs = now;
        if (!Number.isFinite(dt) || dt <= 0) {
            return;
        }
        dt = Math.min(dt, 250);
        updateSignalRoutingTraining(dt);
        updateSpecialDotTimers(dt);
    }, 100);
}

function getCurrentPanelId() {
    const def = panelDefinitions[currentPanelIndex];
    return def ? def.id : null;
}

function getActiveCurrencyKeyForUi() {
    const panelId = getCurrentPanelId();
    if (panelId === 'panel-upgrades') {
        if (activeCurrencyType === 'research') {
            return 'qcCredits';
        }
        const type = CURRENCY_TYPES.find((entry) => entry.id === activeCurrencyType) || null;
        return (type && type.currencyKey) ? type.currencyKey : 'currency';
    }
    if (isScanModeEnabled()) {
        return 'qcCredits';
    }
    return 'currency';
}

function getTopCurrencyDisplaySpec(key) {
    const state = getCanonicalState();
    if (key === 'calibrationPoints') {
        return {
            label: REBRAND.currencies.calibrationPointsShort,
            amount: Math.max(0, Math.floor(Number(state.prestige && state.prestige.calibrationPoints) || 0))
        };
    }
    if (key === 'qcCredits') {
        return {
            label: 'INK',
            amount: Math.max(0, Math.floor(Number(state.qcCredits) || 0))
        };
    }
    // default: main currency
    return {
        label: '',
        amount: Math.max(0, Number(state.currency) || 0)
    };
}

function updateTopCurrencyBar(forceKey = null) {
    if (!currencyValueEl) {
        return;
    }
    const nextKey = forceKey || getActiveCurrencyKeyForUi();
    activeCurrencyKey = nextKey;
    const spec = getTopCurrencyDisplaySpec(nextKey);
    const amountText = formatInt(spec.amount);
    const nextText = spec.label ? `${spec.label} ${amountText}` : amountText;
    if (currencyValueEl.textContent !== nextText) {
        currencyValueEl.textContent = nextText;
    }
}

let routingResizeObserver = null;
const pendingDelete = new Set();
const perkPlacementCooldowns = new Map();
const SCAN_DURATION_MIN_MS = 3000;
const SCAN_DURATION_MAX_MS = 7000;
const SCAN_COMPLETE_THRESHOLD = 1.0;
const SCAN_SUCCESS_ZONE_BASE_START = 0.65;
const SCAN_SUCCESS_ZONE_BASE_END = 0.85;
const SCAN_SUCCESS_ZONE_BASE_WIDTH = 0.05;
const SCAN_SUCCESS_ZONE_MAX_EXTRA_WIDTH = 0.10;
const SCAN_SUCCESS_ZONE_PER_LEVEL_EXTRA_WIDTH = 0.01;
const SCAN_SAFE_RELEASE_MAX = 0.05;
const SCAN_MISS_PENALTY_MIN = 0.05;
const SCAN_MISS_PENALTY_MAX = 0.95;
const SCAN_SUCCESS_BONUS_PCT = 0.05;
const SCAN_SUCCESS_FEEDBACK_MS = 600;
const BASE_QC_GAIN = 5;
const QC_YIELD_MAX_LEVEL = 10;
const scanState = {
    isActive: false,
    activeDotId: null,
    targetDotIds: [],
    dotProgressById: {},
    dotDurationMsById: {},
    apertureId: 'ap_point_mk1',
    apertureShape: 'point',
    apertureMaxTargets: 1,
    scanPowerBase: 1,
    perDotPower: 1,
    targetsCount: 1,
    anchorX: 0,
    anchorY: 0,
    aimDx: 1,
    aimDy: 0,
    startedAtMs: 0,
    durationMs: 0,
    progress: 0,
    successZoneStart: 0,
    successZoneEnd: 0
};

function getScanSuccessZoneLevel(state = getCanonicalState()) {
    const upgrades = state && state.scanUpgrades ? state.scanUpgrades : null;
    return upgrades ? Math.max(0, Math.min(10, Math.floor(Number(upgrades.successZoneLvl) || 0))) : 0;
}

function computeSuccessfulScanZone(level = getScanSuccessZoneLevel()) {
    const lvl = Math.max(0, Math.min(10, Math.floor(Number(level) || 0)));
    const windowStart = SCAN_SUCCESS_ZONE_BASE_START;
    const windowEnd = SCAN_SUCCESS_ZONE_BASE_END;
    const windowWidth = Math.max(0, windowEnd - windowStart);
    const stats = getInstalledScannerStats ? getInstalledScannerStats() : null;
    const scannerExtra = Math.max(0, Math.min(windowWidth, Number(stats && stats.successZoneAdd) || 0));
    const extraWidth = scannerExtra > 0
        ? scannerExtra
        : Math.min(SCAN_SUCCESS_ZONE_MAX_EXTRA_WIDTH, SCAN_SUCCESS_ZONE_PER_LEVEL_EXTRA_WIDTH * lvl);
    const targetWidth = Math.min(windowWidth, SCAN_SUCCESS_ZONE_BASE_WIDTH + extraWidth);
    const center = windowStart + windowWidth / 2;
    let start = center - targetWidth / 2;
    let end = center + targetWidth / 2;
    if (start < windowStart) {
        const shift = windowStart - start;
        start = windowStart;
        end = Math.min(windowEnd, end + shift);
    }
    if (end > windowEnd) {
        const shift = end - windowEnd;
        end = windowEnd;
        start = Math.max(windowStart, start - shift);
    }
    start = Math.max(0, Math.min(1, start));
    end = Math.max(start, Math.min(1, end));
    return { start, end };
}

function rollSuccessfulScanZone(level = getScanSuccessZoneLevel()) {
    const lvl = Math.max(0, Math.min(10, Math.floor(Number(level) || 0)));
    const windowStart = SCAN_SUCCESS_ZONE_BASE_START;
    const windowEnd = SCAN_SUCCESS_ZONE_BASE_END;
    const windowWidth = Math.max(0, windowEnd - windowStart);
    const stats = getInstalledScannerStats ? getInstalledScannerStats() : null;
    const scannerExtra = Math.max(0, Math.min(windowWidth, Number(stats && stats.successZoneAdd) || 0));
    const extraWidth = scannerExtra > 0
        ? scannerExtra
        : Math.min(SCAN_SUCCESS_ZONE_MAX_EXTRA_WIDTH, SCAN_SUCCESS_ZONE_PER_LEVEL_EXTRA_WIDTH * lvl);
    const targetWidth = Math.min(windowWidth, SCAN_SUCCESS_ZONE_BASE_WIDTH + extraWidth);
    const startMax = Math.max(windowStart, windowEnd - targetWidth);
    const span = Math.max(0, startMax - windowStart);
    let start = windowStart + (span > 0 ? (Math.random() * span) : 0);
    let end = start + targetWidth;
    start = Math.max(0, Math.min(1, start));
    end = Math.max(start, Math.min(1, end));
    return { start, end };
}
let scanSuccessFeedbackTimer = null;
let chargedClicksRemaining = 0;
let overloadPenaltyUntilMs = 0;
let specialDotTickAccumulatorMs = 0;
let linkPairCounter = 0;
const UPGRADE_IDS = [
    'dotMultiplier',
    'dotSize',
    'dotCount',
    'dotCooldown',
    'dotSpeed',
    'dotLevel',
    'dotRange',
    'autobuyer',
    'autoAim',
    'autoAimValue'
];
const AUTOBUYER_UPGRADE_ID = 'autobuyer';
const DEBUG_MODE = false;
const DEBUG_PERF = false;

function perfWrap(label, fn) {
    const enabled = DEBUG_PERF || (typeof window !== 'undefined' && window.DEBUG_PERF === true);
    if (!enabled || typeof performance === 'undefined') {
        return fn();
    }
    const start = performance.now();
    const result = fn();
    const end = performance.now();
    // eslint-disable-next-line no-console
    console.log(`[PERF] ${label}: ${(end - start).toFixed(2)}ms`);
    return result;
}
const SAVE_KEY = 'orb-upgrade-save-v1';
const CURRENCY_OPTIONS = [
    { id: 'currency', label: REBRAND.currencies.currency },
    { id: 'qcCredits', label: REBRAND.currencies.qcCredits },
    { id: 'calibrationPoints', label: REBRAND.currencies.calibrationPointsLong },
    { id: 'fragments', label: REBRAND.currencies.fragmentsWithTiers }
];
const CURRENCY_TYPES = [
    { id: 'currency', label: REBRAND.tabs.currency, currencyKey: 'currency', topLabel: '' },
    { id: 'calibration', label: REBRAND.tabs.calibration, currencyKey: 'calibrationPoints', topLabel: REBRAND.currencies.calibrationPointsShort },
    { id: 'research', label: REBRAND.tabs.research, currencyKey: 'currency', topLabel: '' }
];
const PERK_GRID_SIZE = 81;
const PERK_GRID_DIM = 9;
const OVERCLOCK_BOOST_DURATION_MS = 60_000;
const OVERCLOCK_BOOST_COOLDOWN_MS = 180_000;
const PERK_MODULES = [
    {
        id: 'amplifier',
        name: 'Amplifier',
        iconType: 'pulse',
        maxPlacements: 8,
        recoilCost: 16,
        charge: 8,
        type: 'Booster',
        description: 'Boosts currency output. Synergizes with Injector above.'
    },
    {
        id: 'injector',
        name: 'Injector',
        iconType: 'beam',
        maxPlacements: 8,
        recoilCost: 16,
        charge: 8,
        type: 'Booster',
        description: 'Boosts XP output. Synergizes with Amplifier below.'
    },
    {
        id: 'overclock',
        name: 'Overclock',
        iconType: 'flare',
        maxPlacements: 6,
        recoilCost: 18,
        charge: 10,
        type: 'Drive',
        description: 'Boosts auto aim speed and spawn rate when powered by Splitter.'
    },
    {
        id: 'splitter',
        name: 'Splitter',
        iconType: 'drift',
        maxPlacements: 4,
        recoilCost: 20,
        charge: 12,
        type: 'Relay',
        description: 'Adds chain targets. Required to activate Overclock.'
    },
    {
        id: 'pulseCore',
        name: 'Pulse Core',
        iconType: 'core',
        maxPlacements: 2,
        recoilCost: 22,
        charge: 14,
        type: 'Core',
        description: 'Boosts neighboring module outputs.'
    },
    {
        id: 'stabilizerMatrix',
        name: 'Stabilizer Matrix',
        iconType: 'shield',
        maxPlacements: 3,
        recoilCost: 12,
        charge: 8,
        type: 'Matrix',
        description: 'Reduces recoil for the module directly below.'
    },
    {
        id: 'capacityCore',
        name: 'Capacity Core',
        iconType: 'anchor',
        maxPlacements: 2,
        recoilCost: 14,
        charge: 10,
        type: 'Core',
        description: 'Increases recoil capacity with directional synergies.'
    }
];
const MODULE_INVENTORY_MODULES = PERK_MODULES.map((module) => ({
    id: module.id,
    name: module.name,
    description: module.description,
    recoil: module.recoilCost,
    cap: module.maxPlacements,
    iconType: module.iconType,
    type: module.type || 'Module'
}));
const MODULE_PLACEMENT_HINTS = {
    amplifier: {
        directions: ['up', 'right'],
        lines: [
            'Bonus if Injector is directly ABOVE.',
            'Penalty if Overclock is directly RIGHT.'
        ]
    },
    injector: {
        directions: ['down'],
        lines: [
            'Bonus if Amplifier exists anywhere BELOW.',
            'Bonus if Pulse Core exists anywhere BELOW in the same column.'
        ]
    },
    overclock: {
        directions: ['left', 'up'],
        lines: [
            'Requires Splitter directly LEFT to activate.',
            'Extra bonus if Stabilizer Matrix is directly ABOVE (only when active).'
        ]
    },
    splitter: {
        directions: ['right', 'up'],
        lines: [
            'Bonus if Amplifier is directly RIGHT.',
            'Penalty: if Injector is directly ABOVE, recoil increases.'
        ]
    },
    pulseCore: {
        directions: ['up', 'down', 'left', 'right'],
        lines: [
            'Boosts modules directly UP/DOWN/LEFT/RIGHT.',
            'Stronger boost on the module directly ABOVE.'
        ]
    },
    stabilizerMatrix: {
        directions: ['down', 'right'],
        lines: [
            'Reduces recoil of modules directly BELOW.',
            'Stronger reduction if Capacity Core is directly RIGHT.'
        ]
    },
    capacityCore: {
        directions: ['left', 'down'],
        lines: [
            'Increases recoilMax.',
            'More recoilMax if Stabilizer Matrix is directly LEFT.',
            'Less recoilMax if Overclock is directly BELOW.'
        ]
    }
};

const ROUTING_INFO_TEXT = {
    amplifier: {
        summary: 'Boosts signal power passing through this module.',
        applies: 'Only affects power AFTER this module in the route.',
        numeric: 'Power Mult: x(1.06 + 0.02*(level-1))'
    },
    injector: {
        summary: 'Slightly boosts power and is better for gaining Signal XP.',
        applies: 'Only affects power AFTER this module in the route.',
        numeric: 'Power Mult: x(1.03 + 0.015*(level-1))'
    },
    pulseCore: {
        summary: 'Boosts the next module in the route.',
        applies: 'NEXT ONLY (the immediate next connected module), not the whole path.',
        numeric: 'Next Boost: x(1.02 + 0.01*(level-1)) applied to NEXT module Power In'
    },
    splitter: {
        summary: 'Allows branching into two outputs.',
        applies: 'Only splits power when TWO outgoing cables exist; otherwise pass-through.',
        numeric: '2-out Split: (0.55 + 0.02*(level-1)) / (0.55 + 0.02*(level-1)) (cap 0.80)'
    },
    overclock: {
        summary: 'Speeds up Signal XP gain for the whole route.',
        applies: 'Only active if a Splitter exists upstream on the same IN->...->Overclock path.',
        numeric: 'Route XP Rate Mult: x(1.03 + 0.01*(level-1))'
    },
    stabilizerMatrix: {
        summary: 'Improves stability by lowering effective recoil while training.',
        applies: 'Only counts when this module is on an active IN->OUT route.',
        numeric: 'Effective Recoil Reduction: -(6*level) (stacking)'
    },
    capacityCore: {
        summary: 'Raises maximum allowed recoil for training.',
        applies: 'Only counts when this module is on an active IN->OUT route.',
        numeric: 'Recoil Max Increase: +(15 + 3*level)'
    }
};
const MODULE_BONUS_LABELS = {
    amplifier: REBRAND.currencies.currency,
    injector: 'XP',
    overclock: 'Auto Speed / Spawn',
    splitter: 'Chain',
    pulseCore: 'Boost',
    stabilizerMatrix: 'Recoil',
    capacityCore: 'Recoil Max'
};

function getModuleBonusDisplay(moduleId, level) {
    const label = MODULE_BONUS_LABELS[moduleId] || 'Bonus';
    const stats = getModuleStats(moduleId, level);
    if (moduleId === 'amplifier') {
        return { label, value: formatSignedPercent((Number(stats.perk.currencyDelta) || 0) * 100) };
    }
    if (moduleId === 'injector') {
        return { label, value: formatSignedPercent((Number(stats.perk.xpDelta) || 0) * 100) };
    }
    if (moduleId === 'overclock') {
        const auto = formatSignedPercent((Number(stats.perk.autoDelta) || 0) * 100);
        const spawn = formatSignedPercent((Number(stats.perk.spawnDelta) || 0) * 100);
        return { label, value: `${auto} / ${spawn}` };
    }
    if (moduleId === 'splitter') {
        return { label, value: `+${formatInt(Number(stats.perk.chainAdd) || 0)}` };
    }
    if (moduleId === 'pulseCore') {
        const up = ((Number(stats.perk.upNeighborEffectMult) || 1) - 1) * 100;
        const side = ((Number(stats.perk.sideNeighborEffectMult) || 1) - 1) * 100;
        return { label, value: `UP ${formatSignedPercent(up)} / ${formatSignedPercent(side)}` };
    }
    if (moduleId === 'stabilizerMatrix') {
        return { label, value: formatInt(Number(stats.perk.belowRecoilReduction) || 0) };
    }
    if (moduleId === 'capacityCore') {
        return { label, value: `+${formatInt(Number(stats.perk.recoilMaxAdd) || 0)}` };
    }
    return { label, value: '+0' };
}

const MODULE_XP_MULTIPLIERS = {
    amplifier: 1.0,
    injector: 1.05,
    pulseCore: 1.1,
    splitter: 1.2,
    overclock: 1.3,
    stabilizerMatrix: 1.25,
    capacityCore: 1.25
};
let saveTimeoutId = null;
let dotIdCounter = 0;
let lastDotCounterText = '';
let activeCurrencyType = 'currency';
let isCurrencyMenuOpen = false;
const stats = {
    general: {
        lifetimeCurrency: 0,
        lifetimePlaytimeMs: 0,
        achievementsUnlocked: 0,
        dailyStreak: 1,
        lifetimeDotsClicked: 0
    },
    progression: {
        currentWorld: 1,
        highestWorld: 1,
        worldsUnlocked: 1
    },
    xpLevels: {
        currentLevel: 1,
        lifetimeXPEarned: 0,
        highestLevel: 1
    },
    automation: {
        autoActionsPerformed: 0,
        automationEnabledMs: 0,
        mostUsedBuyMode: '1x',
        buyModeUsage: {
            '1x': 0,
            '10x': 0,
            '100x': 0,
            Max: 0
        }
    },
    crafting: {
        lifetimeItemsCrafted: 0,
        lifetimeMaterialsCollected: 0,
        lifetimeMaterialsSpent: 0
    },
    gambling: {
        totalWagered: 0,
        netProfitLoss: 0,
        biggestWin: 0
    }
};

const DEFAULT_STATS = {
    general: {
        lifetimeCurrency: 0,
        lifetimePlaytimeMs: 0,
        achievementsUnlocked: 0,
        dailyStreak: 1,
        lifetimeDotsClicked: 0
    },
    progression: {
        currentWorld: 1,
        highestWorld: 1,
        worldsUnlocked: 1
    },
    xpLevels: {
        currentLevel: 1,
        lifetimeXPEarned: 0,
        highestLevel: 1
    },
    automation: {
        autoActionsPerformed: 0,
        automationEnabledMs: 0,
        mostUsedBuyMode: '1x',
        buyModeUsage: {
            '1x': 0,
            '10x': 0,
            '100x': 0,
            Max: 0
        }
    },
    crafting: {
        lifetimeItemsCrafted: 0,
        lifetimeMaterialsCollected: 0,
        lifetimeMaterialsSpent: 0
    },
    gambling: {
        totalWagered: 0,
        netProfitLoss: 0,
        biggestWin: 0
    }
};

const DEFAULT_STATS_STATE = {
    lifetimeCurrencyEarned: 0,
    timePlayedMs: 0,
    achievementsUnlocked: 0,
    dailyStreak: 1,
    lastPlayDate: null,
    lifetimeDotsClicked: 0,
    lifetimeXPEarned: 0,
    highestLevelReached: 1,
    worldsUnlocked: 1
};

let statsState = { ...DEFAULT_STATS_STATE };
let statsUiUpdateAccumulator = 0;
let statsSaveAccumulator = 0;

const DEFAULT_CALIBRATE_STATE = {
    calibrationCount: 0,
    calibrationPoints: 0,
    worldMomentumUntilMs: 0
};

const DEFAULT_CALIBRATION_UPGRADES = {
    autobuyerCore: 0,
    autoAimCore: 0,
    autoAimValueCore: 0,
    recoilBudget: 0
};

const AUTOBUY_TICK_MS = 100;
const AUTOBUY_MAX_PURCHASES_PER_TICK = 200;

const calibrateState = { ...DEFAULT_CALIBRATE_STATE };
if (typeof window !== 'undefined') {
    window.calibrateState = calibrateState;
}

let milestoneEffects = null;
const CALIBRATE_SPAWN_SAFE_PADDING = 6;

function cloneValue(value) {
    if (Array.isArray(value)) {
        return value.slice();
    }
    if (value && typeof value === 'object') {
        return { ...value };
    }
    return value;
}

function resetStatsToDefaults() {
    Object.keys(DEFAULT_STATS).forEach((category) => {
        const source = DEFAULT_STATS[category];
        const target = stats[category];
        if (!source || !target) {
            return;
        }
        Object.keys(target).forEach((key) => {
            delete target[key];
        });
        Object.keys(source).forEach((key) => {
            target[key] = cloneValue(source[key]);
        });
    });
}

function createDefaultStatsState() {
    return { ...DEFAULT_STATS_STATE };
}

function normalizeStatNumber(value, fallback = 0) {
    const number = Number(value);
    if (!Number.isFinite(number)) {
        return fallback;
    }
    return number;
}

function normalizeStatsState(source) {
    const normalized = createDefaultStatsState();
    if (!source || typeof source !== 'object') {
        return normalized;
    }
    normalized.lifetimeCurrencyEarned = Math.max(0, normalizeStatNumber(source.lifetimeCurrencyEarned, 0));
    normalized.timePlayedMs = Math.max(0, normalizeStatNumber(source.timePlayedMs, 0));
    normalized.achievementsUnlocked = Math.max(0, Math.floor(normalizeStatNumber(source.achievementsUnlocked, 0)));
    normalized.dailyStreak = Math.max(1, Math.floor(normalizeStatNumber(source.dailyStreak, 1)));
    normalized.lastPlayDate = typeof source.lastPlayDate === 'string' ? source.lastPlayDate : null;
    normalized.lifetimeDotsClicked = Math.max(0, Math.floor(normalizeStatNumber(source.lifetimeDotsClicked, 0)));
    normalized.lifetimeXPEarned = Math.max(0, normalizeStatNumber(source.lifetimeXPEarned, 0));
    normalized.highestLevelReached = Math.max(1, Math.floor(normalizeStatNumber(source.highestLevelReached, 1)));
    normalized.worldsUnlocked = Math.max(1, Math.floor(normalizeStatNumber(source.worldsUnlocked, 1)));
    return normalized;
}

function resetStatsStateToDefaults() {
    statsState = createDefaultStatsState();
}

function normalizeCalibrateState(source) {
    if (!source || typeof source !== 'object') {
        return { ...DEFAULT_CALIBRATE_STATE };
    }
    const count = Math.max(0, Math.floor(Number(source.calibrationCount) || 0));
    const points = Math.max(0, Math.floor(Number(source.calibrationPoints) || 0));
    const worldMomentumUntilMs = Math.max(0, Math.floor(Number(source.worldMomentumUntilMs) || 0));
    return { calibrationCount: count, calibrationPoints: points, worldMomentumUntilMs };
}

function normalizeCalibrationUpgrades(source) {
    const normalized = { ...DEFAULT_CALIBRATION_UPGRADES };
    if (!source || typeof source !== 'object') {
        return normalized;
    }
    const rawCore = Math.max(0, Math.floor(Number(source.autobuyerCore) || 0));
    normalized.autobuyerCore = rawCore >= 1 ? 1 : 0;
    const rawAutoAim = Math.max(0, Math.floor(Number(source.autoAimCore) || 0));
    normalized.autoAimCore = rawAutoAim >= 1 ? 1 : 0;
    const rawAutoAimValue = Math.max(0, Math.floor(Number(source.autoAimValueCore) || 0));
    normalized.autoAimValueCore = rawAutoAimValue >= 1 ? 1 : 0;
    const rawBudgetLevel = Math.max(0, Math.floor(Number(source.recoilBudgetLevel ?? source.recoilBudget) || 0));
    const rawBudgetMult = Number(source.recoilBudgetMult);
    let derivedLevel = rawBudgetLevel;
    if (Number.isFinite(rawBudgetMult) && rawBudgetMult > 0) {
        const log = Math.log2(rawBudgetMult);
        if (Number.isFinite(log)) {
            derivedLevel = Math.max(derivedLevel, Math.max(0, Math.round(log)));
        }
    }
    normalized.recoilBudget = derivedLevel;
    return normalized;
}

function normalizeAutobuyState(source) {
    const normalized = {};
    if (!source || typeof source !== 'object') {
        return normalized;
    }
    Object.keys(source).forEach((key) => {
        if (typeof source[key] === 'boolean') {
            normalized[key] = source[key];
        }
    });
    return normalized;
}

function createDefaultPerkBuilder() {
    const defaultTrainingSelected = PERK_MODULES.length ? PERK_MODULES[0].id : null;
    return {
        selectedModuleId: null,
        grid: Array.from({ length: PERK_GRID_SIZE }, () => null),
        recoilMax: 100,
        moduleLevels: Array.from({ length: PERK_GRID_SIZE }, () => 1),
        moduleSignalXp: Array.from({ length: PERK_GRID_SIZE }, () => 0),
        trainingSelectedModuleId: defaultTrainingSelected,
        routingEnabled: false,
        routingCables: [],
        overclockBoostActiveUntilMs: 0,
        overclockBoostCooldownUntilMs: 0
    };
}

function normalizePerkBuilder(source) {
    const fallback = createDefaultPerkBuilder();
    if (!source || typeof source !== 'object') {
        return fallback;
    }
    const rawGrid = Array.isArray(source.grid) ? source.grid.slice(0, PERK_GRID_SIZE) : fallback.grid.slice();
    while (rawGrid.length < PERK_GRID_SIZE) {
        rawGrid.push(null);
    }
    const cleanedGrid = rawGrid.map((entry) => {
        if (typeof entry !== 'string') {
            return null;
        }
        return getPerkModuleById(entry) ? entry : null;
    });
    let trainingSelectedModuleId = typeof source.trainingSelectedModuleId === 'string'
        ? source.trainingSelectedModuleId
        : null;
    if (!trainingSelectedModuleId && typeof source.trainingTargetType === 'string') {
        trainingSelectedModuleId = source.trainingTargetType;
    }
    if (trainingSelectedModuleId && !getPerkModuleById(trainingSelectedModuleId)) {
        trainingSelectedModuleId = fallback.trainingSelectedModuleId;
    }
    let selectedModuleId = typeof source.selectedModuleId === 'string' ? source.selectedModuleId : null;
    if (selectedModuleId && !getPerkModuleById(selectedModuleId)) {
        selectedModuleId = null;
    }
    const recoilMax = Math.max(1, Math.floor(Number(source.recoilMax) || fallback.recoilMax));
    const rawLevels = Array.isArray(source.moduleLevels) ? source.moduleLevels.slice(0, PERK_GRID_SIZE) : [];
    const rawXp = Array.isArray(source.moduleSignalXp) ? source.moduleSignalXp.slice(0, PERK_GRID_SIZE) : [];
    const moduleLevels = [];
    const moduleSignalXp = [];
    for (let i = 0; i < PERK_GRID_SIZE; i += 1) {
        const level = Math.max(1, Math.min(10, Math.floor(Number(rawLevels[i]) || 1)));
        const xp = Math.max(0, Number(rawXp[i]) || 0);
        moduleLevels[i] = cleanedGrid[i] ? level : 1;
        moduleSignalXp[i] = cleanedGrid[i] ? xp : 0;
    }
    const routingEnabled = Boolean(source.routingEnabled);
    const routingCables = Array.isArray(source.routingCables)
        ? source.routingCables
            .map((edge) => {
                if (!edge || typeof edge !== 'object') {
                    return null;
                }
                const from = edge.from === 'in' || edge.from === 'out' ? edge.from : Number(edge.from);
                const to = edge.to === 'in' || edge.to === 'out' ? edge.to : Number(edge.to);
                if ((from === 'in' || from === 'out' || Number.isFinite(from))
                    && (to === 'in' || to === 'out' || Number.isFinite(to))) {
                    return { from: from === 'in' || from === 'out' ? from : Math.floor(from), to: to === 'in' || to === 'out' ? to : Math.floor(to) };
                }
                return null;
            })
            .filter(Boolean)
        : [];
    const now = Date.now();
    const boostActiveUntil = Math.max(0, Math.floor(Number(source.overclockBoostActiveUntilMs) || 0));
    const boostCooldownUntil = Math.max(0, Math.floor(Number(source.overclockBoostCooldownUntilMs) || 0));
    const overclockBoostActiveUntilMs = boostActiveUntil > now ? boostActiveUntil : 0;
    const overclockBoostCooldownUntilMs = boostCooldownUntil > now ? boostCooldownUntil : 0;
    return {
        selectedModuleId,
        grid: cleanedGrid,
        recoilMax,
        moduleLevels,
        moduleSignalXp,
        trainingSelectedModuleId,
        routingEnabled,
        routingCables,
        overclockBoostActiveUntilMs,
        overclockBoostCooldownUntilMs
    };
}

function normalizeFragments(source) {
    const fallback = { t1: 0, t2: 0, t3: 0, t4: 0, t5: 0 };
    if (!source || typeof source !== 'object') {
        return { ...fallback };
    }
    const normalized = { ...fallback };
    Object.keys(fallback).forEach((key) => {
        normalized[key] = Math.max(0, Math.floor(Number(source[key]) || 0));
    });
    return normalized;
}

function normalizeScanUpgrades(source) {
    const fallback = { speedLvl: 0, tierOddsLvl: 0, multiFragLvl: 0, rareTypeChanceLvl: 0, qcYieldLvl: 0, successZoneLvl: 0 };
    if (!source || typeof source !== 'object') {
        return { ...fallback };
    }
    const normalized = { ...fallback };
    Object.keys(fallback).forEach((key) => {
        normalized[key] = Math.max(0, Math.min(10, Math.floor(Number(source[key]) || 0)));
    });
    return normalized;
}

const SCANNER_CRAFT_LABELS = {
    mats: {
        plates: 'Chassis Plates',
        wiring: 'Wiring Bundles',
        coils: 'Power Coils',
        optics: 'Optic Shards',
        mesh: 'Filter Mesh',
        paste: 'Thermal Paste',
        residue: 'Ink Residue'
    },
    comps: {
        solderSpool: 'Solder Spools',
        polishedLens: 'Polished Lens',
        reinforcedFrame: 'Reinforced Frame',
        cleanCoil: 'Clean Coil',
        heatSinkFins: 'Heat Sink Fins',
        carbonFilter: 'Carbon Filter',
        siliconDie: 'Silicon Die'
    },
    schemFrags: {
        aperture: 'Aperture Schematic Fragments',
        drive: 'Drive Schematic Fragments',
        resolver: 'Resolver Schematic Fragments',
        stabilizer: 'Stabilizer Schematic Fragments',
        cooling: 'Cooling Schematic Fragments'
    },
    schematics: {
        aperture: 'Aperture Schematic',
        drive: 'Drive Schematic',
        resolver: 'Resolver Schematic',
        stabilizer: 'Stabilizer Schematic',
        cooling: 'Cooling Schematic'
    }
};

const SCANNER_MODULES = {
    aperture: {
        ap_point_mk1: { id: 'ap_point_mk1', slot: 'aperture', tier: 1, shape: 'point', maxTargets: 1, splitPenaltyMult: 1.00 },
        ap_line_mk1: { id: 'ap_line_mk1', slot: 'aperture', tier: 1, shape: 'line', maxTargets: 3, splitPenaltyMult: 1.00 },
        ap_ring_mk1: { id: 'ap_ring_mk1', slot: 'aperture', tier: 1, shape: 'ring', maxTargets: 4, splitPenaltyMult: 1.05 },
        ap_cone_mk1: { id: 'ap_cone_mk1', slot: 'aperture', tier: 1, shape: 'cone', maxTargets: 5, splitPenaltyMult: 1.10 },
        ap_grid2_mk1: { id: 'ap_grid2_mk1', slot: 'aperture', tier: 1, shape: 'grid', maxTargets: 4, splitPenaltyMult: 1.10 },
        ap_grid3_mk2: { id: 'ap_grid3_mk2', slot: 'aperture', tier: 2, shape: 'grid', maxTargets: 9, splitPenaltyMult: 1.20, requiresLicense: 'grid' }
    },
    drive: {
        drv_belt_mk1: { id: 'drv_belt_mk1', slot: 'drive', tier: 1, scanPower: 1.00, heatPerSec: 2, widePenaltyReduce: 0.00 },
        drv_torque_mk2: { id: 'drv_torque_mk2', slot: 'drive', tier: 2, scanPower: 1.20, heatPerSec: 3, widePenaltyReduce: 0.10 },
        drv_servo_mk3: { id: 'drv_servo_mk3', slot: 'drive', tier: 3, scanPower: 1.45, heatPerSec: 4, widePenaltyReduce: 0.20 }
    },
    resolver: {
        res_ledger_mk1: { id: 'res_ledger_mk1', slot: 'resolver', tier: 1, inkMult: 1.10, tierWeightMult: 1.00, multiFragChanceAdd: 0.00, batchEffAdd: 0.00 },
        res_sorter_mk1: { id: 'res_sorter_mk1', slot: 'resolver', tier: 1, inkMult: 1.00, tierWeightMult: 1.10, multiFragChanceAdd: 0.00, batchEffAdd: 0.00 },
        res_splitter_mk1: { id: 'res_splitter_mk1', slot: 'resolver', tier: 1, inkMult: 1.00, tierWeightMult: 1.00, multiFragChanceAdd: 0.03, batchEffAdd: 0.00 },
        res_quality_mk2: { id: 'res_quality_mk2', slot: 'resolver', tier: 2, inkMult: 1.05, tierWeightMult: 1.15, multiFragChanceAdd: 0.02, batchEffAdd: 0.05 },
        res_batch_mk2: { id: 'res_batch_mk2', slot: 'resolver', tier: 2, inkMult: 1.00, tierWeightMult: 1.05, multiFragChanceAdd: 0.02, batchEffAdd: 0.10 },
        res_master_mk3: { id: 'res_master_mk3', slot: 'resolver', tier: 3, inkMult: 1.15, tierWeightMult: 1.15, multiFragChanceAdd: 0.05, batchEffAdd: 0.15 }
    },
    stabilizer: {
        stb_damp_mk1: { id: 'stb_damp_mk1', slot: 'stabilizer', tier: 1, successZoneAdd: 0.02, missDeleteDot: false, overloadRecoilReduce: 0.10, leechDrainReduce: 0.10 },
        stb_gyro_mk2: { id: 'stb_gyro_mk2', slot: 'stabilizer', tier: 2, successZoneAdd: 0.05, missDeleteDot: false, overloadRecoilReduce: 0.25, leechDrainReduce: 0.20 },
        stb_matrix_mk3: { id: 'stb_matrix_mk3', slot: 'stabilizer', tier: 3, successZoneAdd: 0.08, missDeleteDot: false, overloadRecoilReduce: 0.40, leechDrainReduce: 0.35 }
    },
    cooling: {
        col_vent_mk1: { id: 'col_vent_mk1', slot: 'cooling', tier: 1, heatGainReduce: 0.10, sludgeGainReduce: 0.00, autoPurge: false },
        col_carbon_mk1: { id: 'col_carbon_mk1', slot: 'cooling', tier: 1, heatGainReduce: 0.05, sludgeGainReduce: 0.15, autoPurge: false },
        col_loop_mk2: { id: 'col_loop_mk2', slot: 'cooling', tier: 2, heatGainReduce: 0.20, sludgeGainReduce: 0.20, autoPurge: true, autoPurgeCooldownMs: 90000 }
    }
};

const SCANNER_CRAFT_RECIPES = {
    ap_line_mk1: {
        requires: (state) => {
            const craft = state && state.scannerCraft ? state.scannerCraft : null;
            return Boolean(craft && craft.licenses && craft.licenses.line && craft.unlockedShapes && craft.unlockedShapes.line);
        },
        cost: { mats: { plates: 200, wiring: 60 }, schematics: { aperture: 1 } }
    },
    ap_ring_mk1: {
        requires: (state) => {
            const craft = state && state.scannerCraft ? state.scannerCraft : null;
            return Boolean(craft && craft.licenses && craft.licenses.ring && craft.unlockedShapes && craft.unlockedShapes.ring);
        },
        cost: { mats: { optics: 140, plates: 80 }, schematics: { aperture: 1 } }
    },
    ap_cone_mk1: {
        requires: (state) => {
            const craft = state && state.scannerCraft ? state.scannerCraft : null;
            return Boolean(craft && craft.licenses && craft.licenses.cone && craft.unlockedShapes && craft.unlockedShapes.cone);
        },
        cost: { mats: { wiring: 120, coils: 90 }, schematics: { aperture: 1 } }
    },
    ap_grid2_mk1: {
        requires: (state) => {
            const craft = state && state.scannerCraft ? state.scannerCraft : null;
            return Boolean(craft && craft.licenses && craft.licenses.grid && craft.unlockedShapes && craft.unlockedShapes.grid);
        },
        cost: { mats: { plates: 220, wiring: 140 }, schematics: { aperture: 1 } }
    },
    ap_grid3_mk2: {
        requires: (state) => {
            const craft = state && state.scannerCraft ? state.scannerCraft : null;
            const level = Math.max(1, Math.floor(Number(state && state.researchLevel) || 1));
            return Boolean(craft && craft.licenses && craft.licenses.grid && craft.unlockedShapes && craft.unlockedShapes.grid && level >= 15);
        },
        cost: { mats: { plates: 400, wiring: 260 }, schematics: { aperture: 2 }, comps: { heatSinkFins: 50 } }
    },
    drv_belt_mk1: {
        requires: () => true,
        cost: { mats: { wiring: 120, coils: 80 }, comps: { solderSpool: 20 } }
    },
    drv_torque_mk2: {
        requires: (state) => {
            const craft = state && state.scannerCraft ? state.scannerCraft : null;
            return Boolean(craft && craft.schematics && (Number(craft.schematics.drive) || 0) >= 1);
        },
        cost: { comps: { cleanCoil: 120, reinforcedFrame: 80 }, schematics: { drive: 1 } }
    },
    drv_servo_mk3: {
        requires: (state) => {
            const craft = state && state.scannerCraft ? state.scannerCraft : null;
            return Boolean(craft && craft.schematics && (Number(craft.schematics.drive) || 0) >= 2);
        },
        cost: { comps: { cleanCoil: 160, heatSinkFins: 120 }, schematics: { drive: 2 } }
    },
    res_ledger_mk1: {
        requires: () => true,
        cost: { mats: { wiring: 80 }, comps: { siliconDie: 1, carbonFilter: 20 } }
    },
    res_sorter_mk1: {
        requires: () => true,
        cost: { mats: { optics: 60 }, comps: { siliconDie: 1, polishedLens: 10 } }
    },
    res_splitter_mk1: {
        requires: () => true,
        cost: { mats: { wiring: 90, coils: 30 }, comps: { siliconDie: 1 } }
    },
    res_quality_mk2: {
        requires: (state) => {
            const craft = state && state.scannerCraft ? state.scannerCraft : null;
            return Boolean(craft && craft.schematics && (Number(craft.schematics.resolver) || 0) >= 1);
        },
        cost: { mats: { wiring: 140 }, comps: { siliconDie: 2, polishedLens: 20 }, schematics: { resolver: 1 } }
    },
    res_batch_mk2: {
        requires: (state) => {
            const craft = state && state.scannerCraft ? state.scannerCraft : null;
            return Boolean(craft && craft.schematics && (Number(craft.schematics.resolver) || 0) >= 1);
        },
        cost: { mats: { coils: 140 }, comps: { siliconDie: 2, carbonFilter: 20 }, schematics: { resolver: 1 } }
    },
    res_master_mk3: {
        requires: (state) => {
            const craft = state && state.scannerCraft ? state.scannerCraft : null;
            return Boolean(craft && craft.schematics && (Number(craft.schematics.resolver) || 0) >= 2);
        },
        cost: { mats: { wiring: 200 }, comps: { siliconDie: 3, carbonFilter: 40, heatSinkFins: 40 }, schematics: { resolver: 2 } }
    },
    stb_damp_mk1: {
        requires: () => true,
        cost: { mats: { plates: 120, paste: 10 }, comps: { reinforcedFrame: 10 } }
    },
    stb_gyro_mk2: {
        requires: (state) => {
            const craft = state && state.scannerCraft ? state.scannerCraft : null;
            return Boolean(craft && craft.schematics && (Number(craft.schematics.stabilizer) || 0) >= 1);
        },
        cost: { mats: { plates: 160, paste: 20 }, comps: { cleanCoil: 40 }, schematics: { stabilizer: 1 } }
    },
    stb_matrix_mk3: {
        requires: (state) => {
            const craft = state && state.scannerCraft ? state.scannerCraft : null;
            return Boolean(craft && craft.schematics && (Number(craft.schematics.stabilizer) || 0) >= 2);
        },
        cost: { mats: { plates: 220, paste: 40 }, comps: { reinforcedFrame: 60, heatSinkFins: 40 }, schematics: { stabilizer: 2 } }
    },
    col_vent_mk1: {
        requires: () => true,
        cost: { mats: { plates: 80 }, comps: { heatSinkFins: 20 } }
    },
    col_carbon_mk1: {
        requires: () => true,
        cost: { mats: { plates: 40 }, comps: { carbonFilter: 30 } }
    },
    col_loop_mk2: {
        requires: (state) => {
            const craft = state && state.scannerCraft ? state.scannerCraft : null;
            return Boolean(craft && craft.schematics && (Number(craft.schematics.cooling) || 0) >= 1);
        },
        cost: { mats: { plates: 120, paste: 30 }, comps: { heatSinkFins: 60 }, schematics: { cooling: 1 }, sludge: 100 }
    }
};

function ensureScannerCraftState(state) {
    const target = state && typeof state === 'object' ? state : gameState;
    const exists = target.scannerCraft && typeof target.scannerCraft === 'object';
    if (!exists) {
        target.scannerCraft = {
            mats: { plates: 0, wiring: 0, coils: 0, optics: 0, mesh: 0, paste: 0, residue: 0 },
            comps: { solderSpool: 0, polishedLens: 0, reinforcedFrame: 0, cleanCoil: 0, heatSinkFins: 0, carbonFilter: 0, siliconDie: 0, siliconDieFrac: 0 },
            schemFrags: { aperture: 0, drive: 0, resolver: 0, stabilizer: 0, cooling: 0 },
            schematics: { aperture: 0, drive: 0, resolver: 0, stabilizer: 0, cooling: 0 },
            unlockedShapes: { point: true, line: false, ring: false, grid: false, cone: false },
            licenses: { line: false, ring: false, grid: false, cone: false },
            ownedModules: {},
            installed: { aperture: null, lens: null, drive: null, resolver: null, stabilizer: null, cooling: null },
            heat: 0,
            sludge: 0,
            autoPurgeCooldownUntilMs: 0
        };
        const legacy = target.scanUpgrades ? normalizeScanUpgrades(target.scanUpgrades) : normalizeScanUpgrades(null);
        target.scannerCraft.mats.coils += (legacy.speedLvl * 50) + (legacy.qcYieldLvl * 50);
        target.scannerCraft.mats.wiring += (legacy.speedLvl * 50) + (legacy.multiFragLvl * 30);
        target.scannerCraft.mats.optics += legacy.tierOddsLvl * 30;
        target.scannerCraft.mats.mesh += legacy.rareTypeChanceLvl * 30;
        target.scannerCraft.mats.plates += legacy.successZoneLvl * 50;
        target.scannerCraft.mats.paste += legacy.successZoneLvl * 20;
    }
    const craft = target.scannerCraft;
    const normalizeBucket = (bucket, defaults) => {
        const safeBucket = bucket && typeof bucket === 'object' ? bucket : {};
        const out = { ...defaults };
        Object.keys(defaults).forEach((key) => {
            out[key] = Math.max(0, Math.floor(Number(safeBucket[key]) || 0));
        });
        return out;
    };
    craft.mats = normalizeBucket(craft.mats, { plates: 0, wiring: 0, coils: 0, optics: 0, mesh: 0, paste: 0, residue: 0 });
    const compsRaw = craft.comps;
    craft.comps = normalizeBucket(compsRaw, { solderSpool: 0, polishedLens: 0, reinforcedFrame: 0, cleanCoil: 0, heatSinkFins: 0, carbonFilter: 0, siliconDie: 0 });
    craft.comps.siliconDieFrac = Math.max(0, Number(compsRaw && compsRaw.siliconDieFrac) || 0);
    craft.schemFrags = normalizeBucket(craft.schemFrags, { aperture: 0, drive: 0, resolver: 0, stabilizer: 0, cooling: 0 });
    craft.schematics = normalizeBucket(craft.schematics, { aperture: 0, drive: 0, resolver: 0, stabilizer: 0, cooling: 0 });
    craft.heat = Math.max(0, Number(craft.heat) || 0);
    craft.sludge = Math.max(0, Number(craft.sludge) || 0);
    craft.autoPurgeCooldownUntilMs = Math.max(0, Math.floor(Number(craft.autoPurgeCooldownUntilMs) || 0));
    craft.ownedModules = craft.ownedModules && typeof craft.ownedModules === 'object' ? craft.ownedModules : {};
    Object.keys(craft.ownedModules).forEach((key) => {
        const qty = Math.max(0, Math.floor(Number(craft.ownedModules[key]) || 0));
        if (qty > 0) {
            craft.ownedModules[String(key)] = qty;
        } else {
            delete craft.ownedModules[key];
        }
    });
    if (!Number.isFinite(Number(craft.ownedModules.ap_point_mk1)) || (Number(craft.ownedModules.ap_point_mk1) || 0) <= 0) {
        craft.ownedModules.ap_point_mk1 = 1;
    }
    craft.unlockedShapes = craft.unlockedShapes && typeof craft.unlockedShapes === 'object'
        ? { point: true, line: Boolean(craft.unlockedShapes.line), ring: Boolean(craft.unlockedShapes.ring), grid: Boolean(craft.unlockedShapes.grid), cone: Boolean(craft.unlockedShapes.cone) }
        : { point: true, line: false, ring: false, grid: false, cone: false };
    craft.licenses = craft.licenses && typeof craft.licenses === 'object'
        ? { line: Boolean(craft.licenses.line), ring: Boolean(craft.licenses.ring), grid: Boolean(craft.licenses.grid), cone: Boolean(craft.licenses.cone) }
        : { line: false, ring: false, grid: false, cone: false };
    craft.installed = craft.installed && typeof craft.installed === 'object'
        ? {
            aperture: craft.installed.aperture || null,
            lens: craft.installed.lens || null,
            drive: craft.installed.drive || null,
            resolver: craft.installed.resolver || null,
            stabilizer: craft.installed.stabilizer || null,
            cooling: craft.installed.cooling || null
        }
        : { aperture: null, lens: null, drive: null, resolver: null, stabilizer: null, cooling: null };
    if (!craft.installed.aperture) {
        craft.installed.aperture = { id: 'ap_point_mk1', tier: 1 };
    }
    return craft;
}

function updateScannerUnlocksFromProgress() {
    const state = getCanonicalState ? getCanonicalState() : gameState;
    ensureScannerCraftState(state);
    const craft = state.scannerCraft;
    const level = Math.max(1, Math.floor(Number(state.researchLevel) || 1));
    craft.licenses.line = level >= 3;
    craft.licenses.ring = level >= 6;
    craft.licenses.cone = level >= 9;
    craft.licenses.grid = level >= 12;

    const completed = state.blueprints && state.blueprints.completedSets ? state.blueprints.completedSets : {};
    craft.unlockedShapes.point = true;
    craft.unlockedShapes.line = craft.licenses.line && Boolean(completed.C1);
    craft.unlockedShapes.ring = craft.licenses.ring && Boolean(completed.R2);
    craft.unlockedShapes.cone = craft.licenses.cone && Boolean(completed.L2);
    craft.unlockedShapes.grid = craft.licenses.grid && Boolean(completed.M1);
}

function getInstalledScannerStats() {
    const state = getCanonicalState ? getCanonicalState() : gameState;
    ensureScannerCraftState(state);
    const installed = state.scannerCraft.installed && typeof state.scannerCraft.installed === 'object'
        ? state.scannerCraft.installed
        : { aperture: null, lens: null, drive: null, resolver: null, stabilizer: null, cooling: null };

    const stats = {
        scanPowerBase: 1.00,
        heatPerSec: 0,
        widePenaltyReduce: 0,
        inkMult: 1.00,
        tierWeightMult: 1.00,
        multiFragChanceAdd: 0,
        batchEffAdd: 0,
        successZoneAdd: 0,
        missDeleteDot: true,
        overloadRecoilReduce: 0,
        leechDrainReduce: 0,
        heatGainReduce: 0,
        sludgeGainReduce: 0,
        autoPurge: false
    };

    const getDef = (slotName, id) => {
        const group = SCANNER_MODULES[slotName];
        if (!group || !id) {
            return null;
        }
        return group[String(id)] || null;
    };

    const drive = installed.drive ? getDef('drive', installed.drive.id || installed.drive) : null;
    if (drive) {
        stats.scanPowerBase = Number.isFinite(drive.scanPower) ? drive.scanPower : stats.scanPowerBase;
        stats.heatPerSec = Number.isFinite(drive.heatPerSec) ? drive.heatPerSec : stats.heatPerSec;
        stats.widePenaltyReduce = Number.isFinite(drive.widePenaltyReduce) ? drive.widePenaltyReduce : stats.widePenaltyReduce;
    }

    const resolver = installed.resolver ? getDef('resolver', installed.resolver.id || installed.resolver) : null;
    if (resolver) {
        stats.inkMult = Number.isFinite(resolver.inkMult) ? resolver.inkMult : stats.inkMult;
        stats.tierWeightMult = Number.isFinite(resolver.tierWeightMult) ? resolver.tierWeightMult : stats.tierWeightMult;
        stats.multiFragChanceAdd = Number.isFinite(resolver.multiFragChanceAdd) ? resolver.multiFragChanceAdd : stats.multiFragChanceAdd;
        stats.batchEffAdd = Number.isFinite(resolver.batchEffAdd) ? resolver.batchEffAdd : stats.batchEffAdd;
    }

    const stabilizer = installed.stabilizer ? getDef('stabilizer', installed.stabilizer.id || installed.stabilizer) : null;
    if (stabilizer) {
        stats.successZoneAdd = Number.isFinite(stabilizer.successZoneAdd) ? stabilizer.successZoneAdd : stats.successZoneAdd;
        stats.missDeleteDot = Boolean(stabilizer.missDeleteDot);
        stats.overloadRecoilReduce = Number.isFinite(stabilizer.overloadRecoilReduce) ? stabilizer.overloadRecoilReduce : stats.overloadRecoilReduce;
        stats.leechDrainReduce = Number.isFinite(stabilizer.leechDrainReduce) ? stabilizer.leechDrainReduce : stats.leechDrainReduce;
    }

    const cooling = installed.cooling ? getDef('cooling', installed.cooling.id || installed.cooling) : null;
    if (cooling) {
        stats.heatGainReduce = Number.isFinite(cooling.heatGainReduce) ? cooling.heatGainReduce : stats.heatGainReduce;
        stats.sludgeGainReduce = Number.isFinite(cooling.sludgeGainReduce) ? cooling.sludgeGainReduce : stats.sludgeGainReduce;
        stats.autoPurge = Boolean(cooling.autoPurge);
    }

    return stats;
}

function normalizeBlueprintBackend(source) {
    const safe = source && typeof source === 'object' ? source : {};
    const chestsFallback = { qcCache: 0, archiveCase: 0, encryptedCanister: 0 };
    const chestsSource = safe.chests && typeof safe.chests === 'object' ? safe.chests : {};
    const normalizedChests = { ...chestsFallback };
    Object.keys(chestsFallback).forEach((key) => {
        normalizedChests[key] = Math.max(0, Math.floor(Number(chestsSource[key]) || 0));
    });
    const seedFallback = Math.floor(Date.now() % 2147483647);
    const maybeSeed = Math.floor(Number(safe.rngState) || 0);
    const normalizedSeed = Number.isFinite(maybeSeed) && maybeSeed > 0 ? maybeSeed : seedFallback;
    const ownedPieces = safe.ownedPieces && typeof safe.ownedPieces === 'object' ? safe.ownedPieces : {};
    const normalizedOwned = {};
    Object.keys(ownedPieces).forEach((key) => {
        const qty = Math.max(0, Math.floor(Number(ownedPieces[key]) || 0));
        if (qty > 0) {
            normalizedOwned[String(key)] = qty;
        }
    });
    const completedSets = safe.completedSets && typeof safe.completedSets === 'object' ? safe.completedSets : {};
    const normalizedCompleted = {};
    Object.keys(completedSets).forEach((key) => {
        if (completedSets[key]) {
            normalizedCompleted[String(key)] = true;
        }
    });
    const pityFallback = {
        qcCache: { mythic: 0, scope: 0 },
        archiveCase: { mythic: 0, scope: 0 },
        encryptedCanister: { mythic: 0, scope: 0 }
    };
    const pitySource = safe.pity && typeof safe.pity === 'object' ? safe.pity : {};
    const normalizedPity = { ...pityFallback };
    Object.keys(pityFallback).forEach((chest) => {
        const entry = pitySource[chest] && typeof pitySource[chest] === 'object' ? pitySource[chest] : {};
        normalizedPity[chest] = {
            mythic: Math.max(0, Number(entry.mythic) || 0),
            scope: Math.max(0, Number(entry.scope) || 0)
        };
    });
    const targeting = safe.targeting && typeof safe.targeting === 'object' ? safe.targeting : {};
    const targetingEnabled = Boolean(targeting.enabled);
    const targetSetKey = targeting.targetSetKey === null || targeting.targetSetKey === undefined
        ? null
        : String(targeting.targetSetKey);
    const equipped = safe.equipped && typeof safe.equipped === 'object' ? safe.equipped : null;
    let normalizedEquipped = null;
    if (equipped) {
        const rarity = typeof equipped.rarity === 'string' ? equipped.rarity : '';
        const setIndex = Math.max(0, Math.floor(Number(equipped.setIndex) || 0));
        const isValidRarity = rarity === 'C' || rarity === 'R' || rarity === 'L' || rarity === 'M' || rarity === 'S';
        if (isValidRarity && setIndex > 0) {
            normalizedEquipped = { rarity, setIndex };
        }
    }
    return {
        chests: normalizedChests,
        rngState: normalizedSeed,
        ownedPieces: normalizedOwned,
        dust: (typeof safe.dust === 'number') ? safe.dust : 0,
        equipped: normalizedEquipped,
        completedSets: normalizedCompleted,
        pity: normalizedPity,
        targeting: { enabled: targetingEnabled, targetSetKey }
    };
}

function normalizeState(source) {
    const normalized = {
        currency: 0,
        xp: 0,
        lifetimeXp: 0,
        lifetimeClicks: 0,
        level: 1,
        highestLevel: 1,
        xpToNext: getXpToNextLevel(1),
        upgrades: createDefaultUpgradeState(),
        worldUpgrades: {},
        currentWorld: 1,
        prestige: { ...DEFAULT_CALIBRATE_STATE },
        calibrationUpgrades: { ...DEFAULT_CALIBRATION_UPGRADES },
        perkBuilder: createDefaultPerkBuilder(),
        stats: createDefaultStatsState(),
        settings: {},
        autobuy: { enabledByUpgradeId: {} },
        recoilBudgetLevel: 0,
        recoilBudgetMult: 1,
        scanModeEnabled: false,
        researchXp: 0,
        researchLevel: 1,
        qcCredits: 0,
        fragments: { t1: 0, t2: 0, t3: 0, t4: 0, t5: 0 },
        scanUpgrades: { speedLvl: 0, tierOddsLvl: 0, multiFragLvl: 0, rareTypeChanceLvl: 0, qcYieldLvl: 0, successZoneLvl: 0 },
        scannerCraft: null,
        runStartTimeMs: Date.now(),
        blueprints: normalizeBlueprintBackend(null),
        blueprintUnlocks: { common: 0, rare: 0, legendary: 0, mythic: 0, scope: 0 },
        blueprintCatalogVersion: 1,
        blueprintInv: {
            chests: { qcCache: 0, archiveCase: 0, encryptedCanister: 0 },
            pieces: {},
            dust: 0,
            decode: { mythic: 0, scope: 0 },
            pity: {
                qcCache: { mythic: 0, scope: 0 },
                archiveCase: { mythic: 0, scope: 0 },
                encryptedCanister: { mythic: 0, scope: 0 }
            }
        },
        blueprintSets: {},
        blueprintTargetSetId: null
    };

    if (!source || typeof source !== 'object') {
        return normalized;
    }
    const numberKeys = ['currency', 'xp', 'lifetimeXp', 'lifetimeClicks', 'level', 'highestLevel', 'qcCredits'];
    numberKeys.forEach((key) => {
        const value = source[key];
        if (Number.isFinite(value)) {
            normalized[key] = value;
        }
    });
    normalized.level = Math.max(1, Math.floor(Number(normalized.level) || 1));
    normalized.highestLevel = Math.max(Math.floor(Number(normalized.highestLevel) || 1), normalized.level);
    normalized.xpToNext = getXpToNextLevel(normalized.level);

    if (source.upgrades && typeof source.upgrades === 'object') {
        normalized.upgrades = normalizeUpgradeMap(source.upgrades);
    }
    if (source.worldUpgrades && typeof source.worldUpgrades === 'object') {
        Object.keys(source.worldUpgrades).forEach((worldKey) => {
            const normalizedKey = getWorldKey(worldKey);
            normalized.worldUpgrades[normalizedKey] = normalizeUpgradeMap(source.worldUpgrades[worldKey]);
        });
    }
    normalized.currentWorld = clampWorld(source.currentWorld || normalized.currentWorld);
    normalized.prestige = normalizeCalibrateState(source.prestige || source.calibrate);
    normalized.calibrationUpgrades = normalizeCalibrationUpgrades(source.calibrationUpgrades);

    const savedBudgetLevel = Math.max(0, Math.floor(Number(source.recoilBudgetLevel) || 0));
    const savedBudgetMult = Number(source.recoilBudgetMult);
    const normalizedBudgetLevel = normalized.calibrationUpgrades.recoilBudget || savedBudgetLevel;
    normalized.recoilBudgetLevel = normalizedBudgetLevel;
    normalized.recoilBudgetMult = Number.isFinite(savedBudgetMult) && savedBudgetMult > 0
        ? savedBudgetMult
        : getRecoilBudgetMult(normalizedBudgetLevel);
    if (normalized.calibrationUpgrades.recoilBudget !== normalizedBudgetLevel) {
        normalized.calibrationUpgrades.recoilBudget = normalizedBudgetLevel;
    }
    normalized.perkBuilder = normalizePerkBuilder(source.perkBuilder);
    normalized.stats = normalizeStatsState(source.stats);
    normalized.scanModeEnabled = Boolean(source.scanModeEnabled);
    normalized.researchXp = Math.max(0, Number(source.researchXp) || 0);
    normalized.researchLevel = Math.max(1, Math.floor(Number(source.researchLevel) || 1));
    normalized.qcCredits = Math.max(0, Number(source.qcCredits) || 0);
    normalized.fragments = normalizeFragments(source.fragments);
    normalized.scanUpgrades = normalizeScanUpgrades(source.scanUpgrades);
    if (source.scannerCraft && typeof source.scannerCraft === 'object') {
        normalized.scannerCraft = source.scannerCraft;
    }
    // Create scannerCraft defaults + one-time starter mats migration from legacy scanUpgrades when missing.
    if (!source || typeof source !== 'object' || !source.scannerCraft || typeof source.scannerCraft !== 'object') {
        normalized.scanUpgrades = normalizeScanUpgrades(source && typeof source === 'object' ? source.scanUpgrades : null);
        normalized.scannerCraft = null;
    }
    ensureScannerCraftState(normalized);
    if (source.runStartTimeMs !== undefined) {
        const maybe = Number(source.runStartTimeMs);
        normalized.runStartTimeMs = Number.isFinite(maybe) && maybe > 0 ? Math.floor(maybe) : normalized.runStartTimeMs;
    }
    const hasBlueprintBackend = Boolean(source.blueprints && typeof source.blueprints === 'object');
    normalized.blueprints = normalizeBlueprintBackend(source.blueprints);

    if (source.blueprintCatalogVersion !== undefined) {
        normalized.blueprintCatalogVersion = Math.max(1, Math.floor(Number(source.blueprintCatalogVersion) || 1));
    }
    if (source.blueprintUnlocks && typeof source.blueprintUnlocks === 'object') {
        const keys = ['common', 'rare', 'legendary', 'mythic', 'scope'];
        keys.forEach((key) => {
            normalized.blueprintUnlocks[key] = Math.max(0, Math.floor(Number(source.blueprintUnlocks[key]) || 0));
        });
    }
    if (source.blueprintInv && typeof source.blueprintInv === 'object') {
        const inv = source.blueprintInv;
        if (inv.chests && typeof inv.chests === 'object') {
            normalized.blueprintInv.chests.qcCache = Math.max(0, Math.floor(Number(inv.chests.qcCache) || 0));
            normalized.blueprintInv.chests.archiveCase = Math.max(0, Math.floor(Number(inv.chests.archiveCase) || 0));
            normalized.blueprintInv.chests.encryptedCanister = Math.max(0, Math.floor(Number(inv.chests.encryptedCanister) || 0));
        }
        normalized.blueprintInv.dust = Math.max(0, Number(inv.dust) || 0);
        if (inv.decode && typeof inv.decode === 'object') {
            normalized.blueprintInv.decode.mythic = Math.max(0, Math.floor(Number(inv.decode.mythic) || 0));
            normalized.blueprintInv.decode.scope = Math.max(0, Math.floor(Number(inv.decode.scope) || 0));
        }
        if (inv.pity && typeof inv.pity === 'object') {
            const ensureChest = (key) => {
                const entry = inv.pity[key] && typeof inv.pity[key] === 'object' ? inv.pity[key] : null;
                normalized.blueprintInv.pity[key] = {
                    mythic: Math.max(0, Number(entry && entry.mythic) || 0),
                    scope: Math.max(0, Number(entry && entry.scope) || 0)
                };
            };
            ensureChest('qcCache');
            ensureChest('archiveCase');
            ensureChest('encryptedCanister');
        }
        if (inv.pieces && typeof inv.pieces === 'object') {
            const pieces = {};
            Object.keys(inv.pieces).forEach((uid) => {
                const entry = inv.pieces[uid];
                if (!entry || typeof entry !== 'object') {
                    return;
                }
                const setId = String(entry.setId || '').trim();
                const rarity = String(entry.rarity || '').trim();
                const x = Math.max(0, Math.floor(Number(entry.x) || 0));
                const y = Math.max(0, Math.floor(Number(entry.y) || 0));
                const qty = Math.max(0, Math.floor(Number(entry.qty) || 0));
                if (!setId || !rarity || qty <= 0) {
                    return;
                }
                pieces[String(uid)] = {
                    setId,
                    rarity,
                    x,
                    y,
                    sealed: Boolean(entry.sealed),
                    owned: true,
                    qty
                };
            });
            normalized.blueprintInv.pieces = pieces;
        }
    }
    if (source.blueprintSets && typeof source.blueprintSets === 'object') {
        const sets = {};
        Object.keys(source.blueprintSets).forEach((setId) => {
            const entry = source.blueprintSets[setId];
            if (!entry || typeof entry !== 'object') {
                return;
            }
            const rarity = String(entry.rarity || '').trim();
            const sizeN = Math.max(1, Math.floor(Number(entry.sizeN) || 1));
            const sizeM = Math.max(1, Math.floor(Number(entry.sizeM) || 1));
            const placed = entry.placed && typeof entry.placed === 'object' ? { ...entry.placed } : {};
            sets[String(setId)] = {
                rarity,
                sizeN,
                sizeM,
                placed,
                completed: Boolean(entry.completed)
            };
        });
        normalized.blueprintSets = sets;
    }
    if (source.blueprintTargetSetId !== undefined) {
        const v = source.blueprintTargetSetId;
        normalized.blueprintTargetSetId = v ? String(v) : null;
    }

    // Legacy migration: if the new blueprint backend wasn't present in the save, seed it from the old blueprint UI state.
    if (!hasBlueprintBackend) {
        const backend = normalized.blueprints;
        const legacyInv = normalized.blueprintInv;
        if (legacyInv) {
            if (legacyInv.chests && typeof legacyInv.chests === 'object') {
                backend.chests.qcCache = Math.max(0, Math.floor(Number(legacyInv.chests.qcCache) || 0));
                backend.chests.archiveCase = Math.max(0, Math.floor(Number(legacyInv.chests.archiveCase) || 0));
                backend.chests.encryptedCanister = Math.max(0, Math.floor(Number(legacyInv.chests.encryptedCanister) || 0));
            }
            if ((typeof backend.dust !== 'number' || backend.dust <= 0) && Number(legacyInv.dust) > 0) {
                backend.dust = Math.max(0, Number(legacyInv.dust) || 0);
            }
            if (legacyInv.pity && typeof legacyInv.pity === 'object') {
                Object.keys(backend.pity || {}).forEach((chest) => {
                    const entry = legacyInv.pity[chest] && typeof legacyInv.pity[chest] === 'object' ? legacyInv.pity[chest] : null;
                    if (!entry) return;
                    backend.pity[chest] = {
                        mythic: Math.max(0, Number(entry.mythic) || 0),
                        scope: Math.max(0, Number(entry.scope) || 0)
                    };
                });
            }

            const target = normalized.blueprintTargetSetId ? String(normalized.blueprintTargetSetId) : null;
            if (target) {
                backend.targeting.enabled = true;
                backend.targeting.targetSetKey = target;
            }

            if (legacyInv.pieces && typeof legacyInv.pieces === 'object' && backend.ownedPieces && Object.keys(backend.ownedPieces).length === 0) {
                Object.keys(legacyInv.pieces).forEach((uid) => {
                    const piece = legacyInv.pieces[uid];
                    if (!piece || typeof piece !== 'object') {
                        return;
                    }
                    const qty = Math.max(0, Math.floor(Number(piece.qty) || 0));
                    if (!(qty > 0)) {
                        return;
                    }
                    const parsed = parseBlueprintSetKey(piece.setId);
                    if (!parsed) {
                        return;
                    }
                    const size = getGridSizeByRarity(parsed.rarityLetter);
                    const x = Math.max(0, Math.floor(Number(piece.x) || 0));
                    const y = Math.max(0, Math.floor(Number(piece.y) || 0));
                    const slotNumber = y * size + x + 1;
                    const pieceId = makePieceId(parsed.rarityLetter, parsed.setIndex, slotNumber);
                    backend.ownedPieces[pieceId] = qty;
                });
            }
        }
    }
    if (source.settings && typeof source.settings === 'object') {
        normalized.settings = { ...source.settings };
    }
    if (source.autobuy && typeof source.autobuy === 'object') {
        normalized.autobuy.enabledByUpgradeId = normalizeAutobuyState(source.autobuy.enabledByUpgradeId);
    }

    return normalized;
}

function applyCalibrateState(source) {
    const normalized = normalizeCalibrateState(source);
    calibrateState.calibrationCount = normalized.calibrationCount;
    calibrateState.calibrationPoints = normalized.calibrationPoints;
    calibrateState.worldMomentumUntilMs = normalized.worldMomentumUntilMs;
    updateMilestoneEffects();
}

function resetCalibrateStateToDefaults() {
    applyCalibrateState(DEFAULT_CALIBRATE_STATE);
}

function getCanonicalState() {
    return gameState;
}

function isScanModeEnabled(state = getCanonicalState()) {
    return Boolean(state && state.scanModeEnabled);
}

function updateScanModeToggleUI() {
    if (!scanModeToggleBtn) {
        return;
    }
    const enabled = isScanModeEnabled();
    scanModeToggleBtn.textContent = `${REBRAND.scan.toggle}: [${enabled ? '✔' : ' '}]`;
    scanModeToggleBtn.setAttribute('aria-pressed', enabled ? 'true' : 'false');
}

function setScanModeEnabled(enabled) {
    const next = Boolean(enabled);
    const state = getCanonicalState();
    const prev = Boolean(state.scanModeEnabled);
    state.scanModeEnabled = next;
    updateScanModeToggleUI();
    if (!next && prev) {
        cancelActiveScan();
    }
    updateTopCurrencyBar();
    scheduleSave();
}

function getCalibrationResearchGate(nextCalibrationCount, state = getCanonicalState()) {
    const nextCount = Math.max(0, Math.floor(Number(nextCalibrationCount) || 0));
    const researchLevel = state ? Math.max(1, Math.floor(Number(state.researchLevel) || 1)) : 1;
    let requiredLevel = 0;
    if (nextCount > 30) {
        requiredLevel = 6 + Math.floor((nextCount - 31) / 10);
    } else if (nextCount > 0) {
        requiredLevel = Math.floor((nextCount - 1) / 5);
    }
    return { ok: researchLevel >= requiredLevel, requiredLevel };
}

function updateUpgradesResearchLayout() {
    if (!upgradesScreenEl) {
        return;
    }
    const active = activeCurrencyType === 'research';
    upgradesScreenEl.classList.toggle('is-research-active', active);
    if (researchViewEl) {
        researchViewEl.setAttribute('aria-hidden', active ? 'false' : 'true');
    }
}

function awardDotRewards(options = {}) {
    const source = options && typeof options.source === 'string' ? options.source : 'normal';
    const rewardMult = Math.max(0, Number(options.rewardMult) || 0);
    const currencyValueMult = Math.max(0, Number(options.currencyValueMult) || 1);
    const countClick = options && options.countClick === false ? false : true;
    if (rewardMult <= 0) {
        return;
    }
    let gain = getGainPerClick() * rewardMult * currencyValueMult;
    let xpGain = getXpPerClick() * rewardMult;
    if (source === 'normal' && chargedClicksRemaining > 0) {
        gain *= 2;
        xpGain *= 2;
        chargedClicksRemaining = Math.max(0, chargedClicksRemaining - 1);
    }
    awardCurrency(gain, source);
    awardXP(xpGain, source);
    if (countClick) {
        gameState.lifetimeClicks += 1;
        statsState.lifetimeDotsClicked += 1;
    }
    checkLevelUp();
    updateGameUI();
    scheduleSave();
}


function hasMilestone(number) {
    const count = Math.max(0, Math.floor(Number(calibrateState.calibrationCount) || 0));
    return count >= number;
}

function getCalibrateEffects(state = calibrateState) {
    const safeState = state && typeof state === 'object' ? state : DEFAULT_CALIBRATE_STATE;
    const count = Math.max(0, Number(safeState.calibrationCount) || 0);
    const has = (n) => count >= n;
    const now = Date.now();
    const rawWorldMomentumUntilMs = Math.max(0, Number(safeState.worldMomentumUntilMs) || 0);
    const momentumUnlocked = has(17);
    const momentumActive = momentumUnlocked && rawWorldMomentumUntilMs > now;
    const effects = {
        currencyMult: 1,
        xpMult: 1,
        spawnRateMult: 1,
        baseUpgradeCostMult: 1,
        rangeEffectMult: 1,
        chainBonus: 0,
        spawnSafePadding: 0,
        autoBuyerUnlocked: false,
        autoAimUnlocked: false,
        autoAimValueUnlocked: false,
        calibrationPerksUnlocked: false,
        offlineSummaryUnlocked: false,
        worldMomentumMult: 1,
        worldMomentumUntilMs: momentumActive ? rawWorldMomentumUntilMs : 0,
        worldMomentumActiveUntilMs: momentumActive ? rawWorldMomentumUntilMs : 0,
        keepCurrencyFractionOnCalibrate: 0
    };

    if (has(1)) {
        effects.currencyMult *= 1.1;
    }
    if (has(2)) {
        effects.xpMult *= 1.1;
    }
    if (has(3)) {
        effects.autoBuyerUnlocked = true;
    }
    if (has(5)) {
        effects.spawnRateMult *= 1.05;
    }
    if (has(7)) {
        effects.baseUpgradeCostMult *= 0.97;
    }
    if (has(8)) {
        effects.rangeEffectMult *= 1.01;
    }
    if (has(9)) {
        effects.offlineSummaryUnlocked = true;
    }
    if (has(10)) {
        effects.currencyMult *= 1.25;
        effects.xpMult *= 1.25;
    }
    if (has(11)) {
        effects.autoAimUnlocked = true;
    }
    if (has(12)) {
        effects.chainBonus += 1;
    }
    if (has(13)) {
        effects.spawnSafePadding = CALIBRATE_SPAWN_SAFE_PADDING;
    }
    if (has(14)) {
        effects.baseUpgradeCostMult *= 0.97;
    }
    if (has(15)) {
        effects.xpMult *= 1.05;
    }
    if (has(16)) {
        effects.currencyMult *= 1.15;
    }
    if (has(17)) {
        effects.worldMomentumMult = 1.1;
    }
    if (has(18)) {
        effects.autoAimValueUnlocked = true;
    }
    if (has(20)) {
        effects.calibrationPerksUnlocked = true;
    }
    if (has(21)) {
        effects.spawnRateMult *= 1.1;
    }
    if (has(22)) {
        effects.xpMult *= 1.15;
    }
    if (has(30)) {
        effects.keepCurrencyFractionOnCalibrate = 0.1;
    }

    // Perk grid bonuses apply to gameplay unless routing/training is actively running.
    try {
        const builder = getPerkBuilderState();
        const perkEffects = lastPerkBuilderEffects
            || computePerkBuilderEffects(builder.grid, PERK_MODULES, getBaseRecoilMax());
        const trainingActive = !!(perkEffects
            && perkEffects.routingState
            && perkEffects.routingState.trainingActive);
        if (!trainingActive) {
            effects.currencyMult *= Number(perkEffects.currencyMult) || 1;
            effects.xpMult *= Number(perkEffects.xpMult) || 1;
            effects.spawnRateMult *= Number(perkEffects.spawnRateMult) || 1;
            effects.chainBonus += Number(perkEffects.chainBonus) || 0;
            effects.autoAimSpeedMult = Number(perkEffects.autoAimSpeedMult) || 1;
        } else {
            effects.autoAimSpeedMult = 1;
        }
    } catch {
        effects.autoAimSpeedMult = 1;
    }

    effects.upgradeCostMultiplier = effects.baseUpgradeCostMult;
    effects.rangeBonus = Math.max(0, effects.rangeEffectMult - 1);
    effects.chainBonusClicks = effects.chainBonus;
    effects.spawnStabilityEnabled = effects.spawnSafePadding > 0;
    effects.worldMomentumEnabled = effects.worldMomentumMult > 1;
    effects.worldMomentumBonusMult = effects.worldMomentumMult;
    effects.carryoverPercent = effects.keepCurrencyFractionOnCalibrate;
    return effects;
}

function updateCalibrateGates() {
    const effects = getCalibrateEffects();
    const offlineSummaryEl = document.getElementById('offline-summary')
        || document.getElementById('offlineSummary')
        || document.querySelector('[data-offline-summary]');
    if (offlineSummaryEl) {
        const unlocked = !!effects.offlineSummaryUnlocked;
        offlineSummaryEl.style.display = unlocked ? '' : 'none';
        offlineSummaryEl.setAttribute('aria-hidden', unlocked ? 'false' : 'true');
    }
    const perksEl = document.getElementById('calibration-perks')
        || document.querySelector('[data-calibration-perks]');
    if (perksEl) {
        const unlocked = !!effects.calibrationPerksUnlocked;
        perksEl.style.display = unlocked ? '' : 'none';
        perksEl.setAttribute('aria-hidden', unlocked ? 'false' : 'true');
    }
}

function getPerkBuilderState() {
    if (!gameState.perkBuilder) {
        gameState.perkBuilder = createDefaultPerkBuilder();
    }
    if (!Array.isArray(gameState.perkBuilder.moduleLevels) || gameState.perkBuilder.moduleLevels.length !== PERK_GRID_SIZE) {
        gameState.perkBuilder.moduleLevels = Array.from({ length: PERK_GRID_SIZE }, () => 1);
    }
    if (!Array.isArray(gameState.perkBuilder.moduleSignalXp) || gameState.perkBuilder.moduleSignalXp.length !== PERK_GRID_SIZE) {
        gameState.perkBuilder.moduleSignalXp = Array.from({ length: PERK_GRID_SIZE }, () => 0);
    }
    if (typeof gameState.perkBuilder.routingEnabled !== 'boolean') {
        gameState.perkBuilder.routingEnabled = false;
    }
    if (typeof gameState.perkBuilder.trainingSelectedModuleId !== 'string'
        || !getPerkModuleById(gameState.perkBuilder.trainingSelectedModuleId)) {
        gameState.perkBuilder.trainingSelectedModuleId = PERK_MODULES.length ? PERK_MODULES[0].id : null;
    }
    if (!Array.isArray(gameState.perkBuilder.routingCables)) {
        gameState.perkBuilder.routingCables = [];
    }
    return gameState.perkBuilder;
}

function getPerkModuleById(id) {
    if (!id) {
        return null;
    }
    return PERK_MODULES.find((module) => module.id === id) || null;
}

function buildTrainingByModuleId(builder = getPerkBuilderState()) {
    const progress = {};
    PERK_MODULES.forEach((module) => {
        progress[module.id] = {
            level: 1,
            xp: 0,
            xpReq: getTrainingXpRequirement(module.id, 1),
            instanceIndex: null
        };
    });
    if (!builder || !Array.isArray(builder.grid)) {
        return progress;
    }
    builder.grid.forEach((entry, index) => {
        if (!entry || !progress[entry]) {
            return;
        }
        const level = getModuleInstanceLevel(builder, index);
        const xp = getModuleInstanceXp(builder, index);
        const xpReq = getTrainingXpRequirement(entry, level);
        const current = progress[entry];
        if (current.instanceIndex === null
            || level > current.level
            || (level === current.level && xp > current.xp)) {
            progress[entry] = { level, xp, xpReq, instanceIndex: index };
        }
    });
    return progress;
}

function getSelectedPerkModuleState(builder = getPerkBuilderState()) {
    const selectedModuleId = typeof builder.selectedModuleId === 'string' ? builder.selectedModuleId : null;
    const module = selectedModuleId ? getPerkModuleById(selectedModuleId) : null;
    const trainingByModuleId = buildTrainingByModuleId(builder);
    const training = selectedModuleId ? trainingByModuleId[selectedModuleId] : null;
    return { builder, selectedModuleId, module, trainingByModuleId, training };
}

function getPlacedCounts(grid = getPerkBuilderState().grid) {
    const counts = {};
    PERK_MODULES.forEach((module) => {
        counts[module.id] = 0;
    });
    if (!Array.isArray(grid)) {
        return counts;
    }
    grid.forEach((entry) => {
        if (entry && counts[entry] !== undefined) {
            counts[entry] += 1;
        }
    });
    return counts;
}

function getGridRow(index) {
    return Math.floor(index / PERK_GRID_DIM);
}

function getGridCol(index) {
    return index % PERK_GRID_DIM;
}

function getGridIndex(row, col) {
    if (row < 0 || row >= PERK_GRID_DIM || col < 0 || col >= PERK_GRID_DIM) {
        return null;
    }
    return row * PERK_GRID_DIM + col;
}

function getNeighborIndex(index, direction) {
    const row = getGridRow(index);
    const col = getGridCol(index);
    switch (direction) {
        case 'up':
            return getGridIndex(row - 1, col);
        case 'down':
            return getGridIndex(row + 1, col);
        case 'left':
            return getGridIndex(row, col - 1);
        case 'right':
            return getGridIndex(row, col + 1);
        default:
            return null;
    }
}

function getModuleInstanceLevel(builder, index) {
    if (!builder || !Array.isArray(builder.moduleLevels)) {
        return 1;
    }
    const level = Number(builder.moduleLevels[index]);
    return Math.max(1, Math.min(10, Math.floor(level) || 1));
}

function getModuleInstanceXp(builder, index) {
    if (!builder || !Array.isArray(builder.moduleSignalXp)) {
        return 0;
    }
    const xp = Number(builder.moduleSignalXp[index]);
    return Math.max(0, Number.isFinite(xp) ? xp : 0);
}

function getTrainingXpRequirement(moduleId, level) {
    return getInventoryXpNeeded(level, moduleId);
}

function getInventoryXpNeeded(level, moduleId) {
    const safeLevel = Math.max(1, Math.min(10, Math.floor(Number(level) || 1)));
    if (safeLevel >= 10) {
        return 0;
    }
    const baseNeed = Math.round(150000 * Math.pow(1.6, safeLevel - 1));
    const baseMult = MODULE_XP_MULTIPLIERS[moduleId] || 1;
    const diffMult = baseMult * Math.pow(1.5, safeLevel - 1);
    return Math.round(baseNeed * diffMult);
}

function getModuleInstanceSummary(moduleId, builder) {
    let bestLevel = 1;
    let bestXp = 0;
    if (!builder || !Array.isArray(builder.grid)) {
        return { level: bestLevel, xp: bestXp, xpNeeded: getTrainingXpRequirement(moduleId, bestLevel) };
    }
    builder.grid.forEach((entry, index) => {
        if (entry !== moduleId) {
            return;
        }
        const level = getModuleInstanceLevel(builder, index);
        if (level > bestLevel) {
            bestLevel = level;
            bestXp = getModuleInstanceXp(builder, index);
        }
    });
    return { level: bestLevel, xp: bestXp, xpNeeded: getTrainingXpRequirement(moduleId, bestLevel) };
}

function getRecoilBudgetLevel() {
    return getCalibrationUpgradeLevel('recoilBudget');
}

function getRecoilBudgetMult(level = getRecoilBudgetLevel()) {
    const safeLevel = Math.max(0, Math.floor(Number(level) || 0));
    return Math.pow(2, safeLevel);
}

function getBaseRecoilMax() {
    return 100 * getRecoilBudgetMult();
}

function getModuleTypeLevel(moduleId, builder = getPerkBuilderState()) {
    if (!builder || !Array.isArray(builder.grid) || !Array.isArray(builder.moduleLevels)) {
        return 1;
    }
    let best = 1;
    builder.grid.forEach((entry, index) => {
        if (entry !== moduleId) {
            return;
        }
        const level = clampPerkLevel(builder.moduleLevels[index]);
        if (level > best) {
            best = level;
        }
    });
    return best;
}

function getModuleStats(moduleId, level, context = null) {
    const L = clampPerkLevel(level);
    const tier = getTierScale(L);
    const baseXpDiff = MODULE_XP_MULTIPLIERS[moduleId] || 1;
    const xpDiff = baseXpDiff * Math.pow(1.5, L - 1);

    const defaultStats = {
        recoilCost: 0,
        cap: 0,
        xpDiff,
        perk: {},
        training: {}
    };

    if (moduleId === 'amplifier') {
        return {
            ...defaultStats,
            recoilCost: 16 + 2 * (L - 1),
            cap: 8 + Math.floor((L - 1) / 3),
            perk: {
                currencyDelta: 0.04 * tier,
                currencySynergyAboveInjectorDelta: 0.03 * tier,
                penaltyOverclockRightMult: 0.9
            },
            training: {
                // Make Amplifier impact signal strength noticeably (XP scales from strength elsewhere).
                powerMult: 1.25 + 0.09 * (L - 1)
            }
        };
    }
    if (moduleId === 'injector') {
        return {
            ...defaultStats,
            recoilCost: 16 + 2 * (L - 1),
            cap: 8 + Math.floor((L - 1) / 3),
            perk: {
                xpDelta: 0.04 * tier,
                xpSynergyBelowAmplifierDelta: 0.03 * tier,
                xpColumnPulseDelta: 0.02 * tier
            },
            training: {
                // Injector does not increase signal strength; it increases training payout based on current strength.
                xpPowerScale: 1.0 + 0.2 * (L - 1)
            }
        };
    }
    if (moduleId === 'overclock') {
        return {
            ...defaultStats,
            recoilCost: 18 + 2 * (L - 1),
            cap: 6 + Math.floor((L - 1) / 3),
            perk: {
                autoDelta: 0.05 * tier,
                spawnDelta: 0.03 * tier,
                autoBonusAboveStabilizerDelta: 0.04 * tier
            },
            training: {
                routeXpRateMult: 1.03 + 0.01 * (L - 1)
            }
        };
    }
    if (moduleId === 'splitter') {
        return {
            ...defaultStats,
            recoilCost: 20 + 2 * (L - 1),
            cap: 4 + Math.floor((L - 1) / 3),
            perk: {
                chainAdd: 1 + Math.floor((L - 1) / 2),
                currencyBonusRightAmplifierDelta: 0.025 * tier,
                recoilPenaltyAboveInjectorAdd: 6
            },
            training: {
                splitFactor: Math.min(0.8, 0.55 + 0.02 * (L - 1))
            }
        };
    }
    if (moduleId === 'pulseCore') {
        return {
            ...defaultStats,
            recoilCost: 22 + 2 * (L - 1),
            cap: 2 + Math.floor((L - 1) / 3),
            perk: {
                upNeighborEffectMult: 1 + 0.2 * tier,
                sideNeighborEffectMult: 1 + 0.125 * tier
            },
            training: {
                nextPowerMult: 1.02 + 0.01 * (L - 1)
            }
        };
    }
    if (moduleId === 'stabilizerMatrix') {
        return {
            ...defaultStats,
            recoilCost: 12 + 2 * (L - 1),
            cap: 3 + Math.floor((L - 1) / 2),
            perk: {
                belowRecoilReduction: -(3 + 2 * (L - 1)),
                capacityRightExtraReduction: -1
            },
            training: {
                stabilityReduction: 6 * L,
                stackingBonusPerExtra: 0.25
            }
        };
    }
    if (moduleId === 'capacityCore') {
        return {
            ...defaultStats,
            recoilCost: 14 + 2 * (L - 1),
            cap: 2 + Math.floor((L - 1) / 2),
            perk: {
                recoilMaxAdd: 10 + 5 * (L - 1),
                leftStabilizerMult: 1.5,
                overclockBelowAdd: 5,
                stackingBonusPerExtra: 0.35
            },
            training: {
                recoilMaxAdd: 15 + 3 * L
            }
        };
    }
    return defaultStats;
}

function getRoutingNodeKey(nodeId) {
    if (nodeId === 'in' || nodeId === 'out') {
        return nodeId;
    }
    const index = Number(nodeId);
    return Number.isFinite(index) ? String(Math.floor(index)) : null;
}

function getRoutingNodeIndex(nodeKey) {
    if (nodeKey === 'in' || nodeKey === 'out') {
        return null;
    }
    const index = Number(nodeKey);
    return Number.isFinite(index) ? index : null;
}

function getRoutingNodeCoords(nodeKey) {
    if (nodeKey === 'in') {
        return { row: 4, col: -1 };
    }
    if (nodeKey === 'out') {
        return { row: 4, col: PERK_GRID_DIM };
    }
    const index = getRoutingNodeIndex(nodeKey);
    if (index === null) {
        return null;
    }
    return { row: getGridRow(index), col: getGridCol(index) };
}

function getRoutingCableDistance(fromKey, toKey) {
    const from = getRoutingNodeCoords(fromKey);
    const to = getRoutingNodeCoords(toKey);
    if (!from || !to) {
        return 0;
    }
    return Math.max(Math.abs(to.row - from.row), Math.abs(to.col - from.col));
}

function applyRoutingCableLoss(power, distance) {
    const cableLoss = Math.pow(0.97, Math.max(0, distance));
    return power * cableLoss;
}

function isOverLimit(value, limit) {
    const vRaw = Number(value) || 0;
    const lRaw = Number(limit) || 0;
    if (!Number.isFinite(vRaw) || !Number.isFinite(lRaw)) {
        return false;
    }
    // Match recoil display semantics: if it still shows X / X, treat it as OK.
    const v = vRaw >= 0 ? Math.floor(vRaw) : Math.ceil(vRaw);
    const l = lRaw >= 0 ? Math.floor(lRaw) : Math.ceil(lRaw);
    return v > l;
}

function bfsFromNode(startKey, outgoing, activeNodes) {
    const dist = new Map();
    const prev = new Map();
    const queue = [startKey];
    dist.set(startKey, 0);
    while (queue.length) {
        const node = queue.shift();
        const nextNodes = outgoing.get(node) || [];
        nextNodes.forEach((next) => {
            if (activeNodes && !activeNodes.has(next)) {
                return;
            }
            if (!dist.has(next)) {
                dist.set(next, dist.get(node) + 1);
                prev.set(next, node);
                queue.push(next);
            }
        });
    }
    return { dist, prev };
}

function bfsToOut(incoming, activeNodes) {
    const dist = new Map();
    const queue = ['out'];
    dist.set('out', 0);
    while (queue.length) {
        const node = queue.shift();
        const prevNodes = incoming.get(node) || [];
        prevNodes.forEach((prev) => {
            if (activeNodes && !activeNodes.has(prev)) {
                return;
            }
            if (!dist.has(prev)) {
                dist.set(prev, dist.get(node) + 1);
                queue.push(prev);
            }
        });
    }
    return dist;
}

function buildPathFromPrev(prev, startKey, endKey) {
    const path = [];
    let current = endKey;
    while (current !== undefined) {
        path.unshift(current);
        if (current === startKey) {
            return path;
        }
        current = prev.get(current);
    }
    return null;
}

function buildTrainingRequirementsContext(builder, effectiveGrid, routingState, targetIndex) {
    if (!routingState) {
        return null;
    }
    if (!Number.isFinite(targetIndex) || targetIndex < 0 || targetIndex >= PERK_GRID_SIZE) {
        return null;
    }
    if (!routingState.activeCells || !routingState.activeCells.has(targetIndex)) {
        // Allow displaying requirements outside routing mode.
    }
    const moduleType = effectiveGrid[targetIndex];
    if (!moduleType) {
        return null;
    }
    const targetKey = getRoutingNodeKey(targetIndex);
    const outgoing = routingState.outgoing;
    const incoming = routingState.incoming;
    const activeNodes = routingState.activeNodes;
    if (!outgoing || !incoming || !activeNodes) {
        return null;
    }
    const { dist: distFromIn, prev: prevFromIn } = bfsFromNode('in', outgoing, activeNodes);
    const distToOut = bfsToOut(incoming, activeNodes);
    const { prev: prevFromTarget } = bfsFromNode(targetKey, outgoing, activeNodes);
    const pathIn = buildPathFromPrev(prevFromIn, 'in', targetKey);
    const pathOut = buildPathFromPrev(prevFromTarget, targetKey, 'out');
    const chosenPath = pathIn && pathOut ? pathIn.concat(pathOut.slice(1)) : [targetKey];
    const routeNodeCount = chosenPath.filter((node) => node !== 'in' && node !== 'out').length;
    const powerInByIndex = routingState.powerInByIndex || new Map();
    const getModuleType = (nodeKey) => {
        const idx = getRoutingNodeIndex(nodeKey);
        return idx === null ? null : effectiveGrid[idx];
    };
    const prevOnChosenPath = (target) => {
        const index = chosenPath.indexOf(target.key);
        return index > 0 ? chosenPath[index - 1] : null;
    };
    const nextOnChosenPath = (target) => {
        const index = chosenPath.indexOf(target.key);
        return index >= 0 && index < chosenPath.length - 1 ? chosenPath[index + 1] : null;
    };
    const existsOnChosenPathAfter = (target, type) => {
        const index = chosenPath.indexOf(target.key);
        if (index < 0) {
            return false;
        }
        for (let i = index + 1; i < chosenPath.length; i += 1) {
            const nodeType = getModuleType(chosenPath[i]);
            if (nodeType === type) {
                return true;
            }
        }
        return false;
    };
    const graphHasType = (type) => {
        let found = false;
        routingState.activeCells.forEach((index) => {
            if (effectiveGrid[index] === type) {
                found = true;
            }
        });
        return found;
    };
    const graphHasSplitter = () => graphHasType('splitter');
    const splitterOutgoingCount = (nodeKey) => {
        const branches = outgoing.get(nodeKey) || [];
        return branches.filter((branch) => activeNodes.has(branch)).length;
    };
    const branchReachesOut = (branchStartNode) => distToOut.has(branchStartNode);
    const shortestBranchLenToOut = (branchStartNode) => {
        const len = distToOut.get(branchStartNode);
        return Number.isFinite(len) ? len : null;
    };
    const hasSplitterUpstreamOnChosenPath = (target) => {
        const index = chosenPath.indexOf(target.key);
        if (index <= 0) {
            return false;
        }
        for (let i = 0; i < index; i += 1) {
            if (getModuleType(chosenPath[i]) === 'splitter') {
                return true;
            }
        }
        return false;
    };
    const target = {
        index: targetIndex,
        key: targetKey,
        type: moduleType
    };
    const getGridNeighborIndex = (index, dir) => {
        const row = getGridRow(index);
        const col = getGridCol(index);
        if (dir === 'up') {
            return row > 0 ? index - PERK_GRID_DIM : null;
        }
        if (dir === 'down') {
            return row < PERK_GRID_DIM - 1 ? index + PERK_GRID_DIM : null;
        }
        if (dir === 'left') {
            return col > 0 ? index - 1 : null;
        }
        if (dir === 'right') {
            return col < PERK_GRID_DIM - 1 ? index + 1 : null;
        }
        return null;
    };
    const gridNeighborType = (index, dir) => {
        const neighbor = getGridNeighborIndex(index, dir);
        return neighbor === null ? null : (effectiveGrid[neighbor] || null);
    };
    const gridHasInColumnBelow = (index, moduleId) => {
        const col = getGridCol(index);
        const row = getGridRow(index);
        for (let r = row + 1; r < PERK_GRID_DIM; r += 1) {
            const idx = r * PERK_GRID_DIM + col;
            if (effectiveGrid[idx] === moduleId) {
                return true;
            }
        }
        return false;
    };
    const gridHasInRowBelowAnywhere = (index, moduleId) => {
        const row = getGridRow(index);
        const targetRow = row + 1;
        if (targetRow >= PERK_GRID_DIM) {
            return false;
        }
        const start = targetRow * PERK_GRID_DIM;
        for (let c = 0; c < PERK_GRID_DIM; c += 1) {
            const idx = start + c;
            if (effectiveGrid[idx] === moduleId) {
                return true;
            }
        }
        return false;
    };
    return {
        target,
        moduleType,
        chosenPath,
        activeGraph: { outgoing, incoming, activeNodes },
        distFromIn,
        distToOut,
        routeNodeCount,
        powerInByIndex,
        effectiveRecoil: routingState.effectiveRecoil || 0,
        recoilMax: routingState.routingRecoilMax || 100,
        prevOnChosenPath,
        nextOnChosenPath,
        existsOnChosenPathAfter,
        graphHasType,
        graphHasSplitter,
        splitterOutgoingCount,
        branchReachesOut,
        shortestBranchLenToOut,
        hasSplitterUpstreamOnChosenPath,
        getModuleType,
        targetOnActiveRoute: routingState.activeCells ? routingState.activeCells.has(targetIndex) : false,
        gridNeighborType: (dir) => gridNeighborType(targetIndex, dir),
        gridHasInColumnBelow: (moduleId) => gridHasInColumnBelow(targetIndex, moduleId),
        gridHasInRowBelowAnywhere: (moduleId) => gridHasInRowBelowAnywhere(targetIndex, moduleId)
    };
}

const TRAINING_REQUIREMENTS = {
    amplifier: {
        rules: [
            {
                key: 'prevPulse',
                label: 'Immediate previous node is Pulse Core',
                failReason: 'Needs Pulse Core immediately before it',
                test: (target, ctx) => {
                    const prevKey = ctx.prevOnChosenPath(target);
                    return prevKey ? ctx.getModuleType(prevKey) === 'pulseCore' : false;
                }
            },
            {
                key: 'distFromIn',
                label: 'Within 3 steps from IN',
                failReason: 'Too far from IN (must be within 3 steps)',
                test: (target, ctx) => {
                    const dist = ctx.distFromIn.get(target.key);
                    return Number.isFinite(dist) && dist <= 3;
                }
            },
            {
                key: 'noSplitter',
                label: 'No Splitter anywhere on active graph',
                failReason: 'Splitter present (not allowed for Amplifier training)',
                test: (target, ctx) => !ctx.graphHasSplitter()
            },
            {
                key: 'bonusAboveInjector',
                label: 'Injector directly ABOVE',
                failReason: 'Bonus requires Injector directly ABOVE',
                test: (target, ctx) => ctx.gridNeighborType('up') === 'injector'
            },
            {
                key: 'avoidOverclockRight',
                label: 'No Overclock directly RIGHT',
                failReason: 'Penalty triggered by Overclock directly RIGHT',
                test: (target, ctx) => ctx.gridNeighborType('right') !== 'overclock'
            }
        ],
        failReasons: [
            'Needs Pulse Core immediately before it',
            'Too far from IN (must be within 3 steps)',
            'Splitter present (not allowed for Amplifier training)'
        ]
    },
    injector: {
        rules: [
            {
                key: 'amplifierAfter',
                label: 'Amplifier exists after Injector on chosen path',
                failReason: 'Needs an Amplifier later in the route',
                test: (target, ctx) => ctx.existsOnChosenPathAfter(target, 'amplifier')
            },
            {
                key: 'routeLen',
                label: 'Route length is at least 5 modules',
                failReason: 'Route too short (needs 5+ modules)',
                test: (target, ctx) => ctx.routeNodeCount >= 5
            },
            {
                key: 'bonusBelowAmplifier',
                label: 'Amplifier somewhere BELOW',
                failReason: 'Needs an Amplifier somewhere BELOW',
                test: (target, ctx) => ctx.gridHasInRowBelowAnywhere('amplifier')
            },
            {
                key: 'bonusPulseBelowColumn',
                label: 'Pulse Core somewhere BELOW in same column',
                failReason: 'Bonus requires a Pulse Core somewhere BELOW in the same column',
                test: (target, ctx) => ctx.gridHasInColumnBelow('pulseCore')
            }
        ],
        failReasons: [
            'Needs an Amplifier later in the route',
            'Route too short (needs 5+ modules)'
        ]
    },
    pulseCore: {
        rules: [
            {
                key: 'nextNonAmp',
                label: 'Immediate next node is not Amplifier',
                failReason: 'Place a Pulse Core to train.',
                test: (target, ctx) => {
                    const nextKey = ctx.nextOnChosenPath(target);
                    return nextKey ? ctx.getModuleType(nextKey) !== 'amplifier' : false;
                }
            },
            {
                key: 'nextPower',
                label: 'Boosted next module power is at least 90',
                failReason: 'Boosted module power too low (needs â‰¥ 90)',
                test: (target, ctx) => {
                    const nextKey = ctx.nextOnChosenPath(target);
                    if (!nextKey || ctx.getModuleType(nextKey) === 'amplifier') {
                        return false;
                    }
                    const nextIndex = getRoutingNodeIndex(nextKey);
                    const nextPower = nextIndex !== null ? ctx.powerInByIndex.get(nextIndex) || 0 : 0;
                    return nextPower >= 90;
                }
            }
        ],
        failReasons: [
            'Place a Pulse Core to train.',
            'Boosted module power too low (needs â‰¥ 90)'
        ]
    },
    splitter: {
        rules: [
            {
                key: 'twoEdges',
                label: 'Splitter has exactly 2 outgoing edges',
                failReason: 'Needs 2 valid branches to OUT',
                test: (target, ctx) => ctx.splitterOutgoingCount(target.key) === 2
            },
            {
                key: 'branchesReachOut',
                label: 'Both branches reach OUT (live)',
                failReason: 'Needs 2 valid branches to OUT',
                test: (target, ctx) => {
                    const branches = ctx.activeGraph.outgoing.get(target.key) || [];
                    const liveBranches = branches.filter((branch) => ctx.activeGraph.activeNodes.has(branch));
                    if (liveBranches.length !== 2) {
                        return false;
                    }
                    return liveBranches.every((branch) => ctx.branchReachesOut(branch));
                }
            },
            {
                key: 'branchDiff',
                label: 'Branch lengths differ by at least 2',
                failReason: 'Branches too similar (length difference must be â‰¥ 2)',
                test: (target, ctx) => {
                    const branches = ctx.activeGraph.outgoing.get(target.key) || [];
                    const liveBranches = branches.filter((branch) => ctx.activeGraph.activeNodes.has(branch));
                    if (liveBranches.length !== 2) {
                        return false;
                    }
                    const lengths = liveBranches.map((branch) => ctx.shortestBranchLenToOut(branch));
                    if (!Number.isFinite(lengths[0]) || !Number.isFinite(lengths[1])) {
                        return false;
                    }
                    return Math.abs(lengths[0] - lengths[1]) >= 2;
                }
            },
            {
                key: 'bonusRightAmplifier',
                label: 'Amplifier directly RIGHT',
                failReason: 'Bonus requires Amplifier directly RIGHT',
                test: (target, ctx) => ctx.gridNeighborType('right') === 'amplifier'
            },
            {
                key: 'avoidAboveInjector',
                label: 'No Injector directly ABOVE',
                failReason: 'Penalty triggered by Injector directly ABOVE',
                test: (target, ctx) => ctx.gridNeighborType('up') !== 'injector'
            }
        ],
        failReasons: [
            'Needs 2 valid branches to OUT',
            'Branches too similar (length difference must be â‰¥ 2)'
        ]
    },
    overclock: {
        rules: [
            {
                key: 'splitterUpstream',
                label: 'Splitter upstream on chosen path',
                failReason: 'Needs Splitter upstream',
                test: (target, ctx) => ctx.hasSplitterUpstreamOnChosenPath(target)
            },
            {
                key: 'tailLen',
                label: 'At least 4 modules after Overclock',
                failReason: 'Needs a longer tail after Overclock (4+ modules)',
                test: (target, ctx) => {
                    const dist = ctx.distToOut.get(target.key);
                    return Number.isFinite(dist) && dist >= 4;
                }
            },
            {
                key: 'requiresSplitterLeft',
                label: 'Required: Splitter directly LEFT',
                failReason: 'Requires Splitter directly LEFT',
                test: (target, ctx) => ctx.gridNeighborType('left') === 'splitter'
            },
            {
                key: 'bonusAboveStabilizer',
                label: 'Stabilizer Matrix directly ABOVE',
                failReason: 'Bonus requires Stabilizer Matrix directly ABOVE',
                test: (target, ctx) => ctx.gridNeighborType('up') === 'stabilizerMatrix'
            }
        ],
        failReasons: [
            'Needs Splitter upstream',
            'Needs a longer tail after Overclock (4+ modules)'
        ]
    },
    stabilizerMatrix: {
        rules: [
            {
                key: 'activeRoute',
                label: 'Target is on the active route',
                failReason: '',
                test: (target, ctx) => Boolean(ctx.targetOnActiveRoute)
            },
            {
                key: 'highLoad',
                label: 'Recoil between 85% and 100% of max',
                failReason: 'Training requires high load (85â€“100% recoil)',
                test: (target, ctx) => ctx.effectiveRecoil >= 0.85 * ctx.recoilMax
                    && ctx.effectiveRecoil <= ctx.recoilMax
            },
            {
                key: 'bonusRightCapacity',
                label: 'Capacity Core directly RIGHT',
                failReason: 'Bonus requires Capacity Core directly RIGHT',
                test: (target, ctx) => ctx.gridNeighborType('right') === 'capacityCore'
            }
        ],
        failReasons: [
            'Training requires high load (85â€“100% recoil)'
        ]
    },
    capacityCore: {
        rules: [
            {
                key: 'nearMax',
                label: 'Recoil within 5 of max',
                failReason: 'Recoil not high enough (must be within 5 of max)',
                test: (target, ctx) => ctx.effectiveRecoil >= ctx.recoilMax - 5
            },
            {
                key: 'hasStabilizer',
                label: 'Stabilizer Matrix exists on active graph',
                failReason: 'Needs a Stabilizer on the route',
                test: (target, ctx) => ctx.graphHasType('stabilizerMatrix')
            },
            {
                key: 'bonusLeftStabilizer',
                label: 'Stabilizer Matrix directly LEFT',
                failReason: 'Bonus requires Stabilizer Matrix directly LEFT',
                test: (target, ctx) => ctx.gridNeighborType('left') === 'stabilizerMatrix'
            },
            {
                key: 'avoidBelowOverclock',
                label: 'No Overclock directly BELOW',
                failReason: 'Penalty triggered by Overclock directly BELOW',
                test: (target, ctx) => ctx.gridNeighborType('down') !== 'overclock'
            }
        ],
        failReasons: [
            'Needs a Stabilizer on the route',
            'Recoil not high enough (must be within 5 of max)'
        ]
    }
};

function evaluateTrainingRequirements(moduleType, target, ctx) {
    const section = TRAINING_REQUIREMENTS[moduleType];
    if (!section) {
        return { eligible: false, failedReasons: [], checks: [] };
    }
    const checks = section.rules.map((rule) => {
        const pass = Boolean(rule.test(target, ctx));
        return {
            key: rule.key,
            label: rule.label,
            pass,
            failReason: rule.failReason
        };
    });
    const failedReasons = checks.filter((check) => !check.pass && check.failReason)
        .map((check) => check.failReason);
    return {
        eligible: checks.length > 0 && checks.every((check) => check.pass),
        failedReasons,
        checks
    };
}

function computeTrainingTargetStatus(builder, effectiveGrid, routingState) {
    const result = {
        targetIndex: null,
        targetModuleId: null,
        requirementMet: false,
        requirementReason: '',
        requirementChecks: [],
        powerIn: 0,
        powerOut: 0,
        xpPerSecond: 0,
        xpPerTick: 0
    };

    const selectedModuleId = builder && typeof builder.trainingSelectedModuleId === 'string'
        ? builder.trainingSelectedModuleId
        : null;
    const selectedModule = selectedModuleId ? getPerkModuleById(selectedModuleId) : null;
    if (!selectedModule) {
        result.requirementReason = 'Select a module to train.';
        return result;
    }
    result.targetModuleId = selectedModule.id;

    const candidates = [];
    for (let i = 0; i < PERK_GRID_SIZE; i += 1) {
        if (effectiveGrid[i] === selectedModule.id) {
            candidates.push(i);
        }
    }

    if (!candidates.length) {
        result.requirementReason = `Place a ${selectedModule.name} to train.`;
        result.requirementChecks = (TRAINING_REQUIREMENTS[selectedModule.id]?.rules || []).map((rule) => ({
            key: rule.key,
            label: rule.label,
            pass: false,
            failReason: rule.failReason
        }));
        return result;
    }

    let evalRoutingState = routingState;
    if (!evalRoutingState || !evalRoutingState.outgoing || !evalRoutingState.incoming || !evalRoutingState.activeNodes || !evalRoutingState.activeNodes.size) {
        const totalRecoil = evalRoutingState ? (Number(evalRoutingState.effectiveRecoil) || 0) : computeRecoil(builder.grid);
        evalRoutingState = computeRoutingState({ ...builder, routingEnabled: true }, effectiveGrid, totalRecoil);
    }
    const routingDetails = computeRoutingPowerDetails(builder, effectiveGrid, evalRoutingState);
    evalRoutingState.powerInByIndex = routingDetails.powerInByIndex;
    evalRoutingState.powerOutByIndex = routingDetails.powerOutByIndex;
    evalRoutingState.xpPerSecondByIndex = routingDetails.xpPerSecondByIndex;

    const activeCells = evalRoutingState && evalRoutingState.activeCells ? evalRoutingState.activeCells : null;
    const powerInByIndex = evalRoutingState && evalRoutingState.powerInByIndex ? evalRoutingState.powerInByIndex : null;
    const xpPerSecondByIndex = evalRoutingState && evalRoutingState.xpPerSecondByIndex ? evalRoutingState.xpPerSecondByIndex : null;
    const activeCandidates = activeCells ? candidates.filter((idx) => activeCells.has(idx)) : candidates.slice(0);

    let chosenIndex = activeCandidates[0] ?? candidates[0];
    let chosenScore = -Infinity;
    activeCandidates.forEach((idx) => {
        const power = powerInByIndex ? (powerInByIndex.get(idx) || 0) : 0;
        const ctx = buildTrainingRequirementsContext(builder, effectiveGrid, evalRoutingState, idx);
        const req = ctx ? evaluateTrainingRequirements(selectedModule.id, ctx.target, ctx) : null;
        const eligible = req ? req.eligible : false;
        const score = (eligible ? 1_000_000 : 0) + power;
        if (score > chosenScore) {
            chosenScore = score;
            chosenIndex = idx;
        }
    });

    result.targetIndex = chosenIndex;

    const ctx = buildTrainingRequirementsContext(builder, effectiveGrid, evalRoutingState, chosenIndex);
    const reqResult = ctx ? evaluateTrainingRequirements(selectedModule.id, ctx.target, ctx) : null;
    if (reqResult) {
        result.requirementChecks = reqResult.checks;
        if (!reqResult.eligible) {
            result.requirementReason = reqResult.failedReasons[0] || 'Training requirements not met.';
            result.requirementMet = false;
            return result;
        }
    } else {
        result.requirementChecks = (TRAINING_REQUIREMENTS[selectedModule.id]?.rules || []).map((rule) => ({
            key: rule.key,
            label: rule.label,
            pass: false,
            failReason: rule.failReason
        }));
        result.requirementReason = 'Training requirements not met.';
        result.requirementMet = false;
        return result;
    }

    // Requirements are met even if routing/training is currently off.
    result.requirementMet = true;
    result.requirementReason = '';

    if (!routingState || !routingState.trainingActive) {
        return result;
    }
    if (routingState.unstable) {
        return result;
    }
    if (!routingState.activeCells || !routingState.activeCells.has(chosenIndex)) {
        return result;
    }

    const powerMap = evalRoutingState.cellPower || powerInByIndex;
    const powerAtTarget = powerMap ? (powerMap.get(chosenIndex) || 0) : 0;
    if (powerAtTarget < 0.5) {
        return result;
    }
    const activeCellsForCounts = evalRoutingState.activeCells || new Set();
    let amplifierCount = 0;
    let injectorCount = 0;
    activeCellsForCounts.forEach((idx) => {
        const moduleId = effectiveGrid[idx];
        if (moduleId === 'amplifier') {
            amplifierCount += 1;
        } else if (moduleId === 'injector') {
            injectorCount += 1;
        }
    });
    const signalStrengthMult = 1 + 0.04 * amplifierCount;
    const signalXpMult = 1 + 0.04 * injectorCount;

    result.powerIn = powerAtTarget * signalStrengthMult;
    if (evalRoutingState.powerOutByIndex && evalRoutingState.powerOutByIndex.has(chosenIndex)) {
        result.powerOut = (evalRoutingState.powerOutByIndex.get(chosenIndex) || 0) * signalStrengthMult;
    }
    const multByNode = computeRouteXpRateMultByNode(builder, effectiveGrid, evalRoutingState);
    const routeMult = multByNode.get(getRoutingNodeKey(chosenIndex)) || 1;
    result.xpPerSecond = (powerAtTarget * signalStrengthMult) * 0.001 * routeMult * signalXpMult * 10 * TRAINING_XP_RATE_MULT;
    // Overclock BOOST: when active, doubles Signal XP gain (global to training), regardless of current target type.
    const boost = getOverclockBoostState(builder);
    if (boost.active) {
        result.xpPerSecond *= 2;
    }
    {
        const bp = getActiveBlueprintEffects();
        result.xpPerSecond *= (Number(bp.signalXpMult) || 1);
    }
    result.xpPerTick = result.xpPerSecond / 10;

    result.requirementMet = true;
    result.requirementReason = '';
    return result;
}
function isTrainingActive() {
    return Boolean(lastRoutingState && lastRoutingState.trainingActive);
}

function formatEffectPercent(value) {
    if (!Number.isFinite(value)) {
        return '0';
    }
    const rounded = Math.round(value * 10) / 10;
    const nearInt = Math.abs(rounded - Math.round(rounded)) < 0.01;
    return nearInt ? String(Math.round(rounded)) : rounded.toFixed(1);
}

function formatSignedPercent(value) {
    const numeric = Number.isFinite(value) ? value : 0;
    const sign = numeric >= 0 ? '+' : '-';
    return `${sign}${formatEffectPercent(Math.abs(numeric))}%`;
}

function formatChainValue(value) {
    if (!Number.isFinite(value)) {
        return '0';
    }
    const rounded = Math.round(value * 10) / 10;
    const nearInt = Math.abs(rounded - Math.round(rounded)) < 0.01;
    return nearInt ? String(Math.round(rounded)) : rounded.toFixed(1);
}

function formatRecoilValue(value) {
    const num = Number(value) || 0;
    if (!Number.isFinite(num)) {
        return '0';
    }
    const abs = Math.abs(num);
    if (abs < 1000) {
        // Always round down (drop decimals) for recoil display.
        return String(num >= 0 ? Math.floor(num) : Math.ceil(num));
    }
    return formatNumber(num);
}

function computeSignalXpPerSecond(builder, effectiveGrid, routingState) {
    if (!routingState || !routingState.trainingActive || routingState.unstable) {
        return 0;
    }
    const status = computeTrainingTargetStatus(builder, effectiveGrid, routingState);
    if (!status.requirementMet) {
        return 0;
    }
    return status.xpPerSecond;
}

function computeRouteXpRateMultByNode(builder, effectiveGrid, routingState) {
    const outgoing = routingState && routingState.outgoing ? routingState.outgoing : null;
    const activeNodes = routingState && routingState.activeNodes ? routingState.activeNodes : null;
    const multByNode = new Map();
    if (!outgoing || !activeNodes || !activeNodes.size) {
        return multByNode;
    }
    const queue = [{ node: 'in', hasSplitter: false, mult: 1 }];
    const best = new Map();
    while (queue.length) {
        const state = queue.shift();
        const key = `${state.node}:${state.hasSplitter ? 1 : 0}`;
        const prevBest = best.get(key) || 0;
        if (state.mult <= prevBest) {
            continue;
        }
        best.set(key, state.mult);

        if (state.node !== 'in' && state.node !== 'out') {
            const idx = getRoutingNodeIndex(state.node);
            if (idx !== null) {
                const moduleId = effectiveGrid[idx];
                if (!moduleId) {
                    continue;
                }
                const level = getModuleInstanceLevel(builder, idx);
                const stats = getModuleStats(moduleId, level);
                let nextMult = state.mult;
                let hasSplitter = state.hasSplitter;
                if (moduleId === 'splitter') {
                    hasSplitter = true;
                } else if (moduleId === 'overclock' && state.hasSplitter) {
                    // Overclock training identity is handled via BOOST (not a passive route mult).
                }
                multByNode.set(state.node, Math.max(multByNode.get(state.node) || 0, nextMult));
                const nextNodes = outgoing.get(state.node) || [];
                nextNodes.forEach((next) => {
                    if (!activeNodes.has(next)) {
                        return;
                    }
                    queue.push({ node: next, hasSplitter, mult: nextMult });
                });
                continue;
            }
        }

        const nextNodes = outgoing.get(state.node) || [];
        nextNodes.forEach((next) => {
            if (!activeNodes.has(next)) {
                return;
            }
            queue.push({ node: next, hasSplitter: state.hasSplitter, mult: state.mult });
        });
    }
    return multByNode;
}

function computeRoutingPowerDetails(builder, effectiveGrid, routingState) {
    const powerInByIndex = new Map();
    const powerOutByIndex = new Map();
    const xpPerSecondByIndex = new Map();
    if (!routingState || !routingState.hasPath || routingState.unstable) {
        return { powerInByIndex, powerOutByIndex, xpPerSecondByIndex };
    }
    const outgoing = routingState.outgoing;
    const activeNodes = routingState.activeNodes;
    if (!outgoing || !outgoing.size || !activeNodes) {
        return { powerInByIndex, powerOutByIndex, xpPerSecondByIndex };
    }
    const bp = getActiveBlueprintEffects();
    const signalXpMult = Number(bp.signalXpMult) || 1;
    const visited = new Set();
    const updateMax = (map, key, value) => {
        const current = map.get(key) || 0;
        if (value > current) {
            map.set(key, value);
        }
    };
    const addSum = (map, key, value) => {
        map.set(key, (map.get(key) || 0) + value);
    };
    const traverse = (nodeKey, powerIn, routeMult, hasSplitter) => {
        if (nodeKey === 'out') {
            return;
        }
        if (!activeNodes.has(nodeKey)) {
            return;
        }
        const index = getRoutingNodeIndex(nodeKey);
        if (index === null) {
            const nextNodes = outgoing.get(nodeKey) || [];
            nextNodes.forEach((next) => {
                traverse(next, powerIn, routeMult, hasSplitter);
            });
            return;
        }
        const moduleId = effectiveGrid[index];
        if (!moduleId) {
            return;
        }
        const visitKey = `${nodeKey}:${Math.round(powerIn * 100)}:${Math.round(routeMult * 100)}:${hasSplitter ? 1 : 0}`;
        if (visited.has(visitKey)) {
            return;
        }
        visited.add(visitKey);

        updateMax(powerInByIndex, index, powerIn);
        const level = getModuleInstanceLevel(builder, index);
        const stats = getModuleStats(moduleId, level);
        let moduleBias = 1;
        let powerOut = powerIn;
        let routeXpRateMult = routeMult;
        let splitterSeen = hasSplitter;
        if (moduleId === 'amplifier') {
            const powerMult = Number(stats.training.powerMult) || 1;
            powerOut = powerIn * powerMult;
        } else if (moduleId === 'injector') {
            powerOut = powerIn;
        } else if (moduleId === 'overclock') {
            if (hasSplitter) {
                routeXpRateMult *= Number(stats.training.routeXpRateMult) || 1;
            }
            moduleBias = 1.0;
        } else if (moduleId === 'splitter') {
            splitterSeen = true;
        }
        updateMax(powerOutByIndex, index, powerOut);
        addSum(xpPerSecondByIndex, index, powerIn * 0.001 * routeXpRateMult * moduleBias * 10 * TRAINING_XP_RATE_MULT * signalXpMult);

        const nextNodes = outgoing.get(nodeKey) || [];
        if (!nextNodes.length) {
            return;
        }
        let branchPower = powerOut;
        if (moduleId === 'splitter' && nextNodes.length > 1) {
            const splitFactor = Number(stats.training.splitFactor) || 0.55;
            branchPower = powerIn * splitFactor;
        }
        const pulseBoost = moduleId === 'pulseCore' ? (Number(stats.training.nextPowerMult) || 1) : 1;
        nextNodes.forEach((next) => {
            if (!activeNodes.has(next)) {
                return;
            }
            const distance = getRoutingCableDistance(nodeKey, next);
            let nextPower = applyRoutingCableLoss(branchPower, distance);
            if (pulseBoost !== 1) {
                nextPower *= pulseBoost;
            }
            if (nextPower < 0.5) {
                return;
            }
            traverse(next, nextPower, routeXpRateMult, splitterSeen);
        });
    };
    const startNodes = outgoing.get('in') || [];
    const basePowerIn = 100 * getOverloadPenaltyPowerMult(getNowMs());
    startNodes.forEach((next) => {
        if (!activeNodes.has(next)) {
            return;
        }
        const distance = getRoutingCableDistance('in', next);
        const nextPower = applyRoutingCableLoss(basePowerIn, distance);
        if (nextPower < 0.5) {
            return;
        }
        traverse(next, nextPower, 1, false);
    });
    return { powerInByIndex, powerOutByIndex, xpPerSecondByIndex };
}

function computeRoutingState(builder, effectiveGrid, totalRecoil) {
    const routingEnabled = isRoutingSystemEnabled(builder);
    const cables = builder && Array.isArray(builder.routingCables) ? builder.routingCables : [];
    const outgoing = new Map();
    const incoming = new Map();
    const validCables = [];
    const edgePower = new Map();
    const cellPower = new Map();
    const basePowerIn = 100 * getOverloadPenaltyPowerMult(getNowMs());
    const getModuleIdByKey = (key) => {
        const index = getRoutingNodeIndex(key);
        return index === null ? null : effectiveGrid[index] || null;
    };
    const getOutgoingLimit = (key) => {
        if (key === 'out') {
            return 0;
        }
        if (key === 'in') {
            return 1;
        }
        const moduleId = getModuleIdByKey(key);
        return moduleId === 'splitter' ? 2 : 1;
    };
    const getIncomingLimit = (key) => {
        if (key === 'in') {
            return 0;
        }
        if (key === 'out') {
            return Infinity;
        }
        return 1;
    };
    cables.forEach((edge) => {
        if (!edge) {
            return;
        }
        const fromKey = getRoutingNodeKey(edge.from);
        const toKey = getRoutingNodeKey(edge.to);
        if (!fromKey || !toKey || fromKey === toKey) {
            return;
        }
        if (fromKey === 'out' || toKey === 'in') {
            return;
        }
        const fromIndex = getRoutingNodeIndex(fromKey);
        const toIndex = getRoutingNodeIndex(toKey);
        if (fromIndex !== null && !effectiveGrid[fromIndex]) {
            return;
        }
        if (toIndex !== null && !effectiveGrid[toIndex]) {
            return;
        }
        const outLimit = getOutgoingLimit(fromKey);
        const inLimit = getIncomingLimit(toKey);
        const outCount = outgoing.get(fromKey) ? outgoing.get(fromKey).length : 0;
        const inCount = incoming.get(toKey) ? incoming.get(toKey).length : 0;
        if (outCount >= outLimit || inCount >= inLimit) {
            return;
        }
        if (!outgoing.has(fromKey)) {
            outgoing.set(fromKey, []);
        }
        outgoing.get(fromKey).push(toKey);
        if (!incoming.has(toKey)) {
            incoming.set(toKey, []);
        }
        incoming.get(toKey).push(fromKey);
        validCables.push({
            from: fromIndex === null ? fromKey : fromIndex,
            to: toIndex === null ? toKey : toIndex
        });
    });
    if (!routingEnabled) {
        return {
            routingEnabled,
            cables: validCables,
            outgoing,
            incoming,
            activeNodes: new Set(),
            activeCells: new Set(),
            hasPath: false,
            trainingActive: false,
            unstable: false,
            routingRecoilMax: Math.max(1, Number(getBaseRecoilMax()) || 100),
            effectiveRecoil: Number(totalRecoil) || 0,
            overclockActive: new Set(),
            edgePower,
            cellPower,
            signalXpPerSecondTotal: 0
        };
    }
    const reachable = new Set();
    const queue = ['in'];
    while (queue.length) {
        const node = queue.shift();
        if (reachable.has(node)) {
            continue;
        }
        reachable.add(node);
        const nextNodes = outgoing.get(node) || [];
        nextNodes.forEach((next) => {
            if (!reachable.has(next)) {
                queue.push(next);
            }
        });
    }
    const canReachOut = new Set();
    const reverseQueue = ['out'];
    while (reverseQueue.length) {
        const node = reverseQueue.shift();
        if (canReachOut.has(node)) {
            continue;
        }
        canReachOut.add(node);
        const prevNodes = incoming.get(node) || [];
        prevNodes.forEach((prev) => {
            if (!canReachOut.has(prev)) {
                reverseQueue.push(prev);
            }
        });
    }
    const activeNodes = new Set();
    reachable.forEach((node) => {
        if (canReachOut.has(node)) {
            activeNodes.add(node);
        }
    });
    const activeCells = new Set();
    activeNodes.forEach((node) => {
        const index = getRoutingNodeIndex(node);
        if (index !== null) {
            activeCells.add(index);
        }
    });
    const hasPath = reachable.has('out');
    const trainingActive = Boolean(builder && builder.routingEnabled) && hasPath && validCables.length > 0;
    let routingRecoilMax = Math.max(1, Number(getBaseRecoilMax()) || 100);
    let stabilizerReduction = 0;
    if (trainingActive) {
        let stabilizerCount = 0;
        let stabilizerSum = 0;
        activeCells.forEach((index) => {
            const moduleId = effectiveGrid[index];
            if (!moduleId) {
                return;
            }
            const level = getModuleInstanceLevel(builder, index);
            if (moduleId === 'capacityCore') {
                const stats = getModuleStats('capacityCore', level);
                routingRecoilMax += Number(stats.training.recoilMaxAdd) || 0;
            } else if (moduleId === 'stabilizerMatrix') {
                const stats = getModuleStats('stabilizerMatrix', level);
                stabilizerSum += Number(stats.training.stabilityReduction) || 0;
                stabilizerCount += 1;
            }
        });
        if (stabilizerCount > 0 && stabilizerSum > 0) {
            const perExtra = Number(getModuleStats('stabilizerMatrix', 1).training.stackingBonusPerExtra) || 0.25;
            const stackingBonus = 1 + perExtra * (stabilizerCount - 1);
            stabilizerReduction = stackingBonus * stabilizerSum;
        }
    }
    const effectiveRecoil = Math.max(0, (Number(totalRecoil) || 0) - stabilizerReduction);
    const unstable = trainingActive && isOverLimit(effectiveRecoil, routingRecoilMax);
    const overclockActive = new Set();
    if (trainingActive) {
        const stateQueue = [{ node: 'in', hasSplitter: false }];
        const visited = new Set();
        while (stateQueue.length) {
            const { node, hasSplitter } = stateQueue.shift();
            const visitKey = `${node}:${hasSplitter ? 1 : 0}`;
            if (visited.has(visitKey)) {
                continue;
            }
            visited.add(visitKey);
            const moduleId = getModuleIdByKey(node);
            const splitterSeen = hasSplitter || moduleId === 'splitter';
            if (moduleId === 'overclock' && hasSplitter) {
                const index = getRoutingNodeIndex(node);
                if (index !== null) {
                    overclockActive.add(index);
                }
            }
            const nextNodes = outgoing.get(node) || [];
            nextNodes.forEach((next) => {
                if (!activeNodes.has(next)) {
                    return;
                }
                stateQueue.push({ node: next, hasSplitter: splitterSeen });
            });
        }
    }
    if (trainingActive && !unstable && activeNodes.size) {
        const visitedPower = new Set();
        const setEdgePower = (fromKey, toKey, power) => {
            const edgeKey = `${fromKey}->${toKey}`;
            const current = edgePower.get(edgeKey) || 0;
            if (power > current) {
                edgePower.set(edgeKey, power);
            }
        };
        const setCellPower = (index, power) => {
            const current = cellPower.get(index) || 0;
            if (power > current) {
                cellPower.set(index, power);
            }
        };
        const traverse = (nodeKey, powerIn, hasSplitter) => {
            if (nodeKey === 'out') {
                return;
            }
            if (!activeNodes.has(nodeKey)) {
                return;
            }
            const visitKey = `${nodeKey}:${Math.round(powerIn * 100)}:${hasSplitter ? 1 : 0}`;
            if (visitedPower.has(visitKey)) {
                return;
            }
            visitedPower.add(visitKey);
            let moduleId = null;
            let level = 1;
            const index = getRoutingNodeIndex(nodeKey);
            if (index !== null) {
                moduleId = effectiveGrid[index];
                if (!moduleId) {
                    return;
                }
                level = getModuleInstanceLevel(builder, index);
                setCellPower(index, powerIn);
            }

            let powerOut = powerIn;
            let pulseBoost = 1;
            let splitterSeen = hasSplitter;
            if (moduleId === 'amplifier') {
                powerOut = powerIn * (Number(getModuleStats('amplifier', level).training.powerMult) || 1);
            } else if (moduleId === 'injector') {
                powerOut = powerIn;
            } else if (moduleId === 'pulseCore') {
                pulseBoost = Number(getModuleStats('pulseCore', level).training.nextPowerMult) || 1;
            } else if (moduleId === 'splitter') {
                splitterSeen = true;
            }

            const nextNodes = outgoing.get(nodeKey) || [];
            if (!nextNodes.length) {
                return;
            }
            let branchPower = powerOut;
            if (moduleId === 'splitter' && nextNodes.length > 1) {
                const splitFactor = Number(getModuleStats('splitter', level).training.splitFactor) || 0.55;
                branchPower = powerIn * splitFactor;
            }
            nextNodes.forEach((next) => {
                if (!activeNodes.has(next)) {
                    return;
                }
                const distance = getRoutingCableDistance(nodeKey, next);
                const powerBeforeCable = branchPower;
                let nextPower = applyRoutingCableLoss(powerBeforeCable, distance);
                if (pulseBoost !== 1) {
                    nextPower *= pulseBoost;
                }
                if (nextPower < 0.5) {
                    return;
                }
                setEdgePower(nodeKey, next, powerBeforeCable);
                traverse(next, nextPower, splitterSeen);
            });
        };
        const startNodes = outgoing.get('in') || [];
        startNodes.forEach((next) => {
            if (!activeNodes.has(next)) {
                return;
            }
            const distance = getRoutingCableDistance('in', next);
            const nextPower = applyRoutingCableLoss(basePowerIn, distance);
            if (nextPower < 0.5) {
                return;
            }
            setEdgePower('in', next, basePowerIn);
            traverse(next, nextPower, false);
        });
    }
    return {
        routingEnabled,
        cables: validCables,
        outgoing,
        incoming,
        activeNodes,
        activeCells,
        hasPath,
        trainingActive,
        unstable,
        routingRecoilMax,
        effectiveRecoil,
        overclockActive,
        edgePower,
        cellPower,
        signalXpPerSecondTotal: 0
    };
}

function computePerkBuilderEffects(gridInput, modules = PERK_MODULES, recoilMaxBase = 100) {
    const builder = getPerkBuilderState();
    const moduleMap = {};
    modules.forEach((module) => {
        moduleMap[module.id] = module;
    });
    const rawGrid = Array.isArray(gridInput) ? gridInput : [];
    const effectiveGrid = Array(PERK_GRID_SIZE).fill(null);
    const counts = {};
    modules.forEach((module) => {
        counts[module.id] = 0;
    });
    for (let i = 0; i < PERK_GRID_SIZE; i += 1) {
        const entry = rawGrid[i];
        if (!entry || !moduleMap[entry]) {
            continue;
        }
        const current = counts[entry] || 0;
        const capLevel = getModuleTypeLevel(entry, builder);
        const cap = getModuleStats(entry, capLevel).cap;
        if (current >= cap) {
            continue;
        }
        counts[entry] = current + 1;
        effectiveGrid[i] = entry;
    }

    const instances = {};
    const instanceList = [];
    effectiveGrid.forEach((moduleId, index) => {
        if (!moduleId || !moduleMap[moduleId]) {
            return;
        }
        const module = moduleMap[moduleId];
        const level = getModuleInstanceLevel(builder, index);
        const stats = getModuleStats(moduleId, level);
        const instance = {
            index,
            moduleId,
            row: getGridRow(index),
            col: getGridCol(index),
            outputs: {
                currency: 0,
                xp: 0,
                auto: 0,
                spawn: 0,
                chain: 0
            },
            outputMultiplier: 1,
            effectMultiplier: 1,
            recoilCost: Number(stats.recoilCost) || 0,
            adjustedRecoil: Number(stats.recoilCost) || 0,
            active: true,
            recoilReduction: null,
            capacityBonus: null
        };
        instances[index] = instance;
        instanceList.push(instance);
    });

    function getModuleIdAt(index) {
        if (index === null || index === undefined) {
            return null;
        }
        return effectiveGrid[index] || null;
    }

    function hasModuleBelowInColumn(startIndex, targetId) {
        const row = getGridRow(startIndex);
        const col = getGridCol(startIndex);
        for (let r = row + 1; r < PERK_GRID_DIM; r += 1) {
            const idx = getGridIndex(r, col);
            if (idx !== null && effectiveGrid[idx] === targetId) {
                return true;
            }
        }
        return false;
    }

    instanceList.forEach((instance) => {
        const moduleId = instance.moduleId;
        const up = getNeighborIndex(instance.index, 'up');
        const down = getNeighborIndex(instance.index, 'down');
        const left = getNeighborIndex(instance.index, 'left');
        const right = getNeighborIndex(instance.index, 'right');
        const level = getModuleInstanceLevel(builder, instance.index);
        const stats = getModuleStats(moduleId, level);
        if (moduleId === 'amplifier') {
            instance.outputs.currency += stats.perk.currencyDelta || 0;
            if (getModuleIdAt(up) === 'injector') {
                instance.outputs.currency += stats.perk.currencySynergyAboveInjectorDelta || 0;
            }
            if (getModuleIdAt(right) === 'overclock') {
                instance.outputMultiplier *= stats.perk.penaltyOverclockRightMult || 0.9;
            }
        } else if (moduleId === 'injector') {
            instance.outputs.xp += stats.perk.xpDelta || 0;
            if (getModuleIdAt(down) === 'amplifier') {
                instance.outputs.xp += stats.perk.xpSynergyBelowAmplifierDelta || 0;
            }
            if (hasModuleBelowInColumn(instance.index, 'pulseCore')) {
                instance.outputs.xp += stats.perk.xpColumnPulseDelta || 0;
            }
        } else if (moduleId === 'overclock') {
            const active = getModuleIdAt(left) === 'splitter';
            instance.active = active;
            if (active) {
                instance.outputs.auto += stats.perk.autoDelta || 0;
                instance.outputs.spawn += stats.perk.spawnDelta || 0;
                if (getModuleIdAt(up) === 'stabilizerMatrix') {
                    instance.outputs.auto += stats.perk.autoBonusAboveStabilizerDelta || 0;
                }
            }
        } else if (moduleId === 'splitter') {
            instance.outputs.chain += stats.perk.chainAdd || 0;
            if (getModuleIdAt(right) === 'amplifier') {
                instance.outputs.currency += stats.perk.currencyBonusRightAmplifierDelta || 0;
            }
            if (getModuleIdAt(up) === 'injector') {
                const penalty = stats.perk.recoilPenaltyAboveInjectorAdd || 6;
                instance.recoilCost += penalty;
                instance.adjustedRecoil += penalty;
            }
        }
    });

    const outputMultipliers = {};
    const effectMultipliers = {};
    instanceList.forEach((instance) => {
        outputMultipliers[instance.index] = instance.outputMultiplier;
        effectMultipliers[instance.index] = instance.effectMultiplier;
    });

    instanceList.forEach((instance) => {
        if (instance.moduleId !== 'pulseCore') {
            return;
        }
        const level = getModuleInstanceLevel(builder, instance.index);
        const stats = getModuleStats('pulseCore', level);
        const upMult = stats.perk.upNeighborEffectMult || 1;
        const sideMult = stats.perk.sideNeighborEffectMult || 1;
        const up = getNeighborIndex(instance.index, 'up');
        const down = getNeighborIndex(instance.index, 'down');
        const left = getNeighborIndex(instance.index, 'left');
        const right = getNeighborIndex(instance.index, 'right');
        const upInstance = up !== null ? instances[up] : null;
        const downInstance = down !== null ? instances[down] : null;
        const leftInstance = left !== null ? instances[left] : null;
        const rightInstance = right !== null ? instances[right] : null;
        if (upInstance) {
            outputMultipliers[up] = (outputMultipliers[up] || 1) * upMult;
            effectMultipliers[up] = (effectMultipliers[up] || 1) * upMult;
        }
        if (downInstance) {
            outputMultipliers[down] = (outputMultipliers[down] || 1) * sideMult;
            effectMultipliers[down] = (effectMultipliers[down] || 1) * sideMult;
        }
        if (leftInstance) {
            outputMultipliers[left] = (outputMultipliers[left] || 1) * sideMult;
            effectMultipliers[left] = (effectMultipliers[left] || 1) * sideMult;
        }
        if (rightInstance) {
            outputMultipliers[right] = (outputMultipliers[right] || 1) * sideMult;
            effectMultipliers[right] = (effectMultipliers[right] || 1) * sideMult;
        }
    });

    instanceList.forEach((instance) => {
        const multiplier = outputMultipliers[instance.index] || 1;
        instance.outputs.currency *= multiplier;
        instance.outputs.xp *= multiplier;
        instance.outputs.auto *= multiplier;
        instance.outputs.spawn *= multiplier;
        instance.outputs.chain *= multiplier;
        instance.effectMultiplier = effectMultipliers[instance.index] || 1;
    });

    instanceList.forEach((instance) => {
        if (instance.moduleId !== 'stabilizerMatrix') {
            return;
        }
        const level = getModuleInstanceLevel(builder, instance.index);
        const stats = getModuleStats('stabilizerMatrix', level);
        const right = getNeighborIndex(instance.index, 'right');
        const down = getNeighborIndex(instance.index, 'down');
        const baseReduction = Math.abs(Number(stats.perk.belowRecoilReduction) || 3);
        let reduction = baseReduction;
        if (getModuleIdAt(right) === 'capacityCore') {
            reduction += Math.abs(Number(stats.perk.capacityRightExtraReduction) || 1);
        }
        reduction *= instance.effectMultiplier || 1;
        instance.recoilReduction = reduction;
        if (down !== null && instances[down]) {
            const target = instances[down];
            target.adjustedRecoil = Math.max(5, target.adjustedRecoil - reduction);
        }
    });

    let recoilMax = Math.max(1, Number(getBaseRecoilMax()) || 100);
    let capacityRecoilBonus = 0;
    const capacityInstances = instanceList.filter((instance) => instance.moduleId === 'capacityCore');
    if (capacityInstances.length) {
        const perExtra = Number(getModuleStats('capacityCore', 1).perk.stackingBonusPerExtra) || 0.35;
        const stackingBonus = 1 + perExtra * (capacityInstances.length - 1);
        let sum = 0;
        capacityInstances.forEach((instance) => {
            const level = getModuleInstanceLevel(builder, instance.index);
            const stats = getModuleStats('capacityCore', level);
            const left = getNeighborIndex(instance.index, 'left');
            const down = getNeighborIndex(instance.index, 'down');
            let bonus = Number(stats.perk.recoilMaxAdd) || 0;
            if (getModuleIdAt(left) === 'stabilizerMatrix') {
                bonus *= Number(stats.perk.leftStabilizerMult) || 1.5;
            }
            if (getModuleIdAt(down) === 'overclock') {
                bonus += Number(stats.perk.overclockBelowAdd) || 5;
            }
            bonus *= instance.effectMultiplier || 1;
            instance.capacityBonus = bonus;
            sum += bonus;
        });
        capacityRecoilBonus = sum * stackingBonus;
        recoilMax += capacityRecoilBonus;
    }

    let totalRecoil = 0;
    instanceList.forEach((instance) => {
        totalRecoil += Number(instance.adjustedRecoil) || 0;
    });
    const routingState = computeRoutingState(builder, effectiveGrid, totalRecoil);
    const perkBonusesDisabled = !!(routingState && routingState.trainingActive);
    const overcharged = isOverLimit(totalRecoil, recoilMax);
    const overchargeFactor = overcharged ? 0 : 1;

    let boostPercent = 0;
    if (!overcharged) {
        instanceList.forEach((instance) => {
            if (instance.moduleId !== 'pulseCore') {
                return;
            }
            const level = getModuleInstanceLevel(builder, instance.index);
            const stats = getModuleStats('pulseCore', level);
            const upMult = Number(stats.perk.upNeighborEffectMult) || 1;
            const sideMult = Number(stats.perk.sideNeighborEffectMult) || 1;
            const up = getNeighborIndex(instance.index, 'up');
            const down = getNeighborIndex(instance.index, 'down');
            const left = getNeighborIndex(instance.index, 'left');
            const right = getNeighborIndex(instance.index, 'right');
            if (up !== null && instances[up]) {
                boostPercent += (upMult - 1) * 100;
            }
            if (down !== null && instances[down]) {
                boostPercent += (sideMult - 1) * 100;
            }
            if (left !== null && instances[left]) {
                boostPercent += (sideMult - 1) * 100;
            }
            if (right !== null && instances[right]) {
                boostPercent += (sideMult - 1) * 100;
            }
        });
    }

    const totals = {
        currency: 0,
        xp: 0,
        auto: 0,
        spawn: 0,
        chain: 0
    };
    instanceList.forEach((instance) => {
        instance.finalOutputs = {
            currency: overcharged ? 0 : instance.outputs.currency,
            xp: overcharged ? 0 : instance.outputs.xp,
            auto: overcharged ? 0 : instance.outputs.auto,
            spawn: overcharged ? 0 : instance.outputs.spawn,
            chain: overcharged ? 0 : instance.outputs.chain
        };
        totals.currency += instance.finalOutputs.currency;
        totals.xp += instance.finalOutputs.xp;
        totals.auto += instance.finalOutputs.auto;
        totals.spawn += instance.finalOutputs.spawn;
        totals.chain += instance.finalOutputs.chain;
    });

    if (!overcharged) {
        const bp = getActiveBlueprintEffects();
        const moduleMult = Number(bp.moduleStatMult) || 1;
        if (moduleMult !== 1) {
            totals.currency *= moduleMult;
            totals.xp *= moduleMult;
            totals.auto *= moduleMult;
            totals.spawn *= moduleMult;
            totals.chain = Math.round(totals.chain * moduleMult);
            boostPercent *= moduleMult;
        }
    }

    const cellDetails = {};
    instanceList.forEach((instance) => {
        const module = moduleMap[instance.moduleId];
        let keyEffect = '';
        if (instance.moduleId === 'amplifier') {
            keyEffect = `${REBRAND.currencies.currency} ${formatSignedPercent(instance.finalOutputs.currency * 100)}`;
        } else if (instance.moduleId === 'injector') {
            keyEffect = `XP ${formatSignedPercent(instance.finalOutputs.xp * 100)}`;
        } else if (instance.moduleId === 'overclock') {
            if (!instance.active) {
                keyEffect = 'Inactive (needs Splitter left)';
            } else {
                keyEffect = `Auto Aim ${formatSignedPercent(instance.finalOutputs.auto * 100)}, Spawn ${formatSignedPercent(instance.finalOutputs.spawn * 100)}`;
            }
        } else if (instance.moduleId === 'splitter') {
            const parts = [`Chain +${formatChainValue(instance.finalOutputs.chain)}`];
            if (Math.abs(instance.finalOutputs.currency) > 0.01) {
                parts.push(`${REBRAND.currencies.currency} ${formatSignedPercent(instance.finalOutputs.currency * 100)}`);
            }
            keyEffect = parts.join(', ');
        } else if (instance.moduleId === 'pulseCore') {
            keyEffect = 'Boosts adjacent modules';
        } else if (instance.moduleId === 'stabilizerMatrix') {
            const reduction = instance.recoilReduction || 3;
            keyEffect = `Recoil -${formatEffectPercent(reduction)} below`;
        } else if (instance.moduleId === 'capacityCore') {
            const bonus = instance.capacityBonus || 10;
            keyEffect = `Recoil Max +${formatEffectPercent(bonus)}`;
        }
        const lines = [];
        if (module) {
            lines.push(module.name);
        }
        if (keyEffect) {
            lines.push(keyEffect);
        }
        const builder = getPerkBuilderState();
        const level = getModuleInstanceLevel(builder, instance.index);
        const xp = getModuleInstanceXp(builder, instance.index);
        const needed = level >= 10 ? 0 : getTrainingXpRequirement(instance.moduleId, level);
        lines.push(level >= 10 ? 'XP: MAX' : `XP: ${formatXp(xp)} / ${formatNumber(needed)}`);
        lines.push(`Recoil: ${formatInt(instance.adjustedRecoil)}`);
        cellDetails[instance.index] = {
            moduleId: instance.moduleId,
            name: module ? module.name : '',
            active: instance.active,
            recoilCost: instance.adjustedRecoil,
            tooltip: lines.join('\n')
        };
    });

    const routingDetails = computeRoutingPowerDetails(builder, effectiveGrid, routingState);
    routingState.powerInByIndex = routingDetails.powerInByIndex;
    routingState.powerOutByIndex = routingDetails.powerOutByIndex;
    routingState.xpPerSecondByIndex = routingDetails.xpPerSecondByIndex;
    routingState.trainingTargetStatus = computeTrainingTargetStatus(builder, effectiveGrid, routingState);
    routingState.signalXpPerSecondTotal = computeSignalXpPerSecond(builder, effectiveGrid, routingState);
    lastRoutingState = routingState;

    const result = {
        recoilMax,
        totalRecoil,
        overcharged,
        overchargeFactor,
        currencyMult: 1 + totals.currency,
        xpMult: 1 + totals.xp,
        autoAimSpeedMult: 1 + totals.auto,
        spawnRateMult: 1 + totals.spawn,
        chainBonus: totals.chain,
        capacityRecoilBonus,
        boostPercent,
        perkBonusesDisabled,
        routingState,
        effectiveGrid,
        cellDetails
    };
    lastPerkBuilderEffects = result;
    return result;
}

function computeRecoil(grid = getPerkBuilderState().grid) {
    const effects = computePerkBuilderEffects(grid, PERK_MODULES, getBaseRecoilMax());
    return effects.totalRecoil;
}

function canPlaceModule(moduleId) {
    const module = getPerkModuleById(moduleId);
    if (!module) {
        return { ok: false, reason: 'invalid' };
    }
    const builder = getPerkBuilderState();
    const counts = getPlacedCounts(builder.grid);
    const placed = counts[moduleId] || 0;
    const level = getModuleTypeLevel(moduleId, builder);
    const cap = getModuleStats(moduleId, level).cap;
    if (placed >= cap) {
        return { ok: false, reason: 'cap' };
    }
    return { ok: true, reason: null };
}

function placeModule(index, moduleId) {
    const builder = getPerkBuilderState();
    if (!Number.isFinite(index) || index < 0 || index >= PERK_GRID_SIZE) {
        return { ok: false, reason: 'bounds' };
    }
    if (!builder.grid || !Array.isArray(builder.grid)) {
        builder.grid = createDefaultPerkBuilder().grid;
    }
    if (builder.grid[index]) {
        return { ok: false, reason: 'occupied' };
    }
    const availability = canPlaceModule(moduleId);
    if (!availability.ok) {
        return availability;
    }
    builder.grid[index] = moduleId;
    if (!Array.isArray(builder.moduleLevels)) {
        builder.moduleLevels = Array.from({ length: PERK_GRID_SIZE }, () => 1);
    }
    if (!Array.isArray(builder.moduleSignalXp)) {
        builder.moduleSignalXp = Array.from({ length: PERK_GRID_SIZE }, () => 0);
    }
    builder.moduleLevels[index] = 1;
    builder.moduleSignalXp[index] = 0;
    perkPlacementCooldowns.set(index, performance.now());
    return { ok: true, reason: null };
}

function overwriteModule(index, moduleId) {
    const builder = getPerkBuilderState();
    if (!Number.isFinite(index) || index < 0 || index >= PERK_GRID_SIZE) {
        return { ok: false, reason: 'bounds' };
    }
    if (!builder.grid || !Array.isArray(builder.grid)) {
        builder.grid = createDefaultPerkBuilder().grid;
    }
    const existing = builder.grid[index];
    if (existing === moduleId) {
        return { ok: true, reason: null };
    }
    const prev = builder.grid[index];
    builder.grid[index] = null;
    const availability = canPlaceModule(moduleId);
    if (!availability.ok) {
        builder.grid[index] = prev;
        return availability;
    }
    builder.grid[index] = moduleId;
    if (!Array.isArray(builder.moduleLevels)) {
        builder.moduleLevels = Array.from({ length: PERK_GRID_SIZE }, () => 1);
    }
    if (!Array.isArray(builder.moduleSignalXp)) {
        builder.moduleSignalXp = Array.from({ length: PERK_GRID_SIZE }, () => 0);
    }
    builder.moduleLevels[index] = 1;
    builder.moduleSignalXp[index] = 0;
    if (Array.isArray(builder.routingCables)) {
        builder.routingCables = builder.routingCables.filter((edge) => edge.from !== index && edge.to !== index);
    }
    perkPlacementCooldowns.set(index, performance.now());
    return { ok: true, reason: null };
}

function removeModule(index) {
    const builder = getPerkBuilderState();
    if (!builder.grid || !Array.isArray(builder.grid)) {
        builder.grid = createDefaultPerkBuilder().grid;
    }
    if (!Number.isFinite(index) || index < 0 || index >= PERK_GRID_SIZE) {
        return false;
    }
    if (!builder.grid[index]) {
        return false;
    }
    const placedAt = perkPlacementCooldowns.get(index);
    if (placedAt && performance.now() - placedAt < 1000) {
        showPerkWarning('Module just placed.');
        return false;
    }
    builder.grid[index] = null;
    if (Array.isArray(builder.moduleLevels)) {
        builder.moduleLevels[index] = 1;
    }
    if (Array.isArray(builder.moduleSignalXp)) {
        builder.moduleSignalXp[index] = 0;
    }
    if (Array.isArray(builder.routingCables)) {
        builder.routingCables = builder.routingCables.filter((edge) => edge.from !== index && edge.to !== index);
    }
    perkPlacementCooldowns.delete(index);
    return true;
}

function ensurePerkNoticeElements() {
    if (!perksWindow) {
        return;
    }
    const moduleBottomEl = perksWindow.querySelector('.module-bottom');
    const recoilRowEl = perksWindow.querySelector('.recoil-row');
    const recoilContainer = recoilRowEl ? recoilRowEl.parentElement : null;
    const moduleInfoBlock = moduleBottomEl ? moduleBottomEl.querySelector('#module-info') : null;
    if (recoilContainer && !recoilWarningEl) {
        recoilWarningEl = perksWindow.querySelector('#recoil-warning');
        if (!recoilWarningEl) {
            recoilWarningEl = document.createElement('div');
            recoilWarningEl.id = 'recoil-warning';
            recoilWarningEl.className = 'recoil-warning';
            recoilWarningEl.textContent = 'OVERCHARGED';
            if (perkWarningEl) {
                recoilContainer.insertBefore(recoilWarningEl, perkWarningEl.nextElementSibling);
            } else if (recoilRowEl) {
                recoilContainer.insertBefore(recoilWarningEl, recoilRowEl);
            } else {
                recoilContainer.appendChild(recoilWarningEl);
            }
        }
    }
    if (moduleBottomEl && !perkWarningEl) {
        perkWarningEl = perksWindow.querySelector('#perk-warning');
        if (!perkWarningEl) {
            perkWarningEl = document.createElement('div');
            perkWarningEl.id = 'perk-warning';
            perkWarningEl.className = 'perk-warning';
            if (recoilRowEl && recoilRowEl.parentElement) {
                recoilRowEl.parentElement.insertBefore(perkWarningEl, recoilRowEl);
            } else if (moduleInfoBlock) {
                moduleBottomEl.insertBefore(perkWarningEl, moduleInfoBlock);
            } else {
                moduleBottomEl.appendChild(perkWarningEl);
            }
        }
    }
    if (perkWarningEl && recoilWarningEl && recoilWarningEl.parentElement === perkWarningEl.parentElement) {
        recoilWarningEl.parentElement.insertBefore(recoilWarningEl, perkWarningEl.nextSibling);
    }
    if (moduleBottomEl && !perkSummaryEl) {
        perkSummaryEl = perksWindow.querySelector('#perk-summary');
        if (!perkSummaryEl) {
            perkSummaryEl = document.createElement('div');
            perkSummaryEl.id = 'perk-summary';
            perkSummaryEl.className = 'perk-summary';
            perkSummaryEl.innerHTML = `
                <div class="perk-summary-title">Total Output</div>
                <div class="perk-summary-grid">
                    <div class="perk-summary-row"><span>${REBRAND.currencies.currency} Mult</span><span id="perk-summary-currency">+0%</span></div>
                    <div class="perk-summary-row"><span>XP Mult</span><span id="perk-summary-xp">+0%</span></div>
                    <div class="perk-summary-row"><span>Auto Aim Speed</span><span id="perk-summary-auto">+0%</span></div>
                    <div class="perk-summary-row"><span>Spawn Rate</span><span id="perk-summary-spawn">+0%</span></div>
                    <div class="perk-summary-row"><span>Chain Bonus</span><span id="perk-summary-chain">+0</span></div>
                    <div class="perk-summary-row"><span>Recoil</span><span id="perk-summary-recoil">+0</span></div>
                    <div class="perk-summary-row"><span>Boost</span><span id="perk-summary-boost">+0%</span></div>
                </div>
                <div id="perk-summary-overcharge" class="perk-summary-overcharge"></div>
            `;
            if (moduleInfoBlock) {
                moduleBottomEl.insertBefore(perkSummaryEl, moduleInfoBlock);
            } else {
                moduleBottomEl.appendChild(perkSummaryEl);
            }
        }
        perkSummaryValues = {
            currency: perkSummaryEl.querySelector('#perk-summary-currency'),
            xp: perkSummaryEl.querySelector('#perk-summary-xp'),
            auto: perkSummaryEl.querySelector('#perk-summary-auto'),
            spawn: perkSummaryEl.querySelector('#perk-summary-spawn'),
            chain: perkSummaryEl.querySelector('#perk-summary-chain'),
            recoil: perkSummaryEl.querySelector('#perk-summary-recoil'),
            boost: perkSummaryEl.querySelector('#perk-summary-boost')
        };
        perkSummaryOverchargeEl = perkSummaryEl.querySelector('#perk-summary-overcharge');
    }
    if (recoilRowEl && recoilContainer && !signalXpValueEl) {
        const existing = recoilContainer.querySelector('#signal-xp-value');
        if (existing) {
            signalXpValueEl = existing;
        } else {
            const signalRow = document.createElement('div');
            signalRow.className = 'recoil-row signal-xp-row';
            const label = document.createElement('span');
            label.className = 'recoil-label';
            label.textContent = 'SIGNAL XP';
            const value = document.createElement('span');
            value.className = 'recoil-value';
            value.id = 'signal-xp-value';
            value.textContent = '0 /s';
            signalRow.append(label, value);
            recoilContainer.appendChild(signalRow);
            signalXpValueEl = value;
        }
    }
}

function showPerkWarning(message) {
    if (!message) {
        return;
    }
    ensurePerkNoticeElements();
    if (!perkWarningEl) {
        return;
    }
    perkWarningEl.textContent = message;
    perkWarningEl.classList.add('is-visible');
    if (perkWarningTimeoutId) {
        clearTimeout(perkWarningTimeoutId);
    }
    perkWarningTimeoutId = setTimeout(() => {
        if (perkWarningEl) {
            perkWarningEl.classList.remove('is-visible');
            perkWarningEl.textContent = '';
        }
        perkWarningTimeoutId = null;
    }, 1600);
}

function renderPerkModuleTiles(selectedModuleId = null) {
    if (!moduleListEl) {
        return;
    }
    const builder = getPerkBuilderState();
    const activeId = selectedModuleId || builder.selectedModuleId;
    selectedPerkModuleId = activeId;
    moduleListEl.innerHTML = '';
    PERK_MODULES.forEach((module) => {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'module-tile';
        if (module.id === activeId) {
            button.classList.add('is-selected');
        }
        button.setAttribute('aria-pressed', module.id === activeId ? 'true' : 'false');
        button.dataset.moduleId = module.id;
        const icon = renderModuleIconElement(module);
        const label = document.createElement('span');
        label.className = 'module-name';
        label.textContent = module.name;
        button.appendChild(icon);
        button.appendChild(label);
        moduleListEl.appendChild(button);
    });
}

function handleModuleListClick(event) {
    if (!moduleListEl) {
        return;
    }
    const target = event.target.closest('.module-tile');
    if (!target || !moduleListEl.contains(target)) {
        return;
    }
    const moduleId = target.dataset ? target.dataset.moduleId : null;
    if (!moduleId) {
        return;
    }
    setSelectedPerkModule(moduleId);
}

function renderModuleIconElement(module) {
    const icon = document.createElement('div');
    icon.className = 'module-icon';
    if (module && module.iconType) {
        icon.dataset.icon = module.iconType;
    }
    return icon;
}

function getModuleIconClone(moduleId) {
    if (moduleListEl) {
        const tile = moduleListEl.querySelector(`[data-module-id="${moduleId}"]`);
        if (tile) {
            const icon = tile.querySelector('.module-icon');
            if (icon) {
                return icon.cloneNode(true);
            }
        }
    }
    const module = getPerkModuleById(moduleId);
    return renderModuleIconElement(module);
}

function renderModuleInventoryRows() {
    if (!moduleInventoryListEl) {
        return;
    }
    moduleInventoryListEl.innerHTML = '';
    MODULE_INVENTORY_MODULES.forEach((module) => {
        const row = document.createElement('div');
        row.className = 'module-inventory-row';
        row.dataset.moduleId = module.id;
        if (module.id === selectedInventoryModuleId) {
            row.classList.add('is-selected');
        }
        const iconButton = document.createElement('button');
        iconButton.type = 'button';
        iconButton.className = 'module-inventory-icon';
        iconButton.setAttribute('aria-pressed', module.id === selectedInventoryModuleId ? 'true' : 'false');
        const icon = renderModuleIconElement(module);
        iconButton.appendChild(icon);
        iconButton.addEventListener('click', () => {
            selectedInventoryModuleId = module.id;
            renderModuleInventory();
        });
        const bar = document.createElement('div');
        bar.className = 'module-inventory-bar';
        for (let i = 0; i < 10; i += 1) {
            const segment = document.createElement('span');
            segment.className = 'module-inventory-segment';
            bar.appendChild(segment);
        }
        row.appendChild(iconButton);
        row.appendChild(bar);
        moduleInventoryListEl.appendChild(row);
    });
}

function renderModuleInventoryInfo() {
    if (!moduleInventoryInfoEl) {
        return;
    }
    const module = MODULE_INVENTORY_MODULES.find((entry) => entry.id === selectedInventoryModuleId) || null;
    if (!module) {
        moduleInventoryInfoEl.classList.add('is-empty');
        return;
    }
    moduleInventoryInfoEl.classList.remove('is-empty');
    if (moduleInventoryIconEl) {
        moduleInventoryIconEl.dataset.icon = module.iconType;
    }
    if (moduleInventoryNameEl) {
        moduleInventoryNameEl.textContent = module.name;
    }
    if (moduleInventoryDescEl) {
        moduleInventoryDescEl.textContent = module.description;
    }
    if (moduleInventoryTypeEl) {
        moduleInventoryTypeEl.textContent = module.type;
    }

    const builder = getPerkBuilderState();
    let instanceIndex = null;
    if (builder && Array.isArray(builder.grid)) {
        const trainingSelectedId = typeof builder.trainingSelectedModuleId === 'string'
            ? builder.trainingSelectedModuleId
            : null;
        const trainingTargetIndex = lastRoutingState
            && lastRoutingState.trainingTargetStatus
            && Number.isFinite(lastRoutingState.trainingTargetStatus.targetIndex)
            ? lastRoutingState.trainingTargetStatus.targetIndex
            : null;

        if (trainingSelectedId === module.id
            && trainingTargetIndex !== null
            && builder.grid[trainingTargetIndex] === module.id) {
            instanceIndex = trainingTargetIndex;
        } else {
            for (let i = 0; i < builder.grid.length; i += 1) {
                if (builder.grid[i] === module.id) {
                    instanceIndex = i;
                    break;
                }
            }
        }
    }

    const instanceLevel = instanceIndex !== null ? getModuleInstanceLevel(builder, instanceIndex) : 1;
    const typeLevel = getModuleTypeLevel(module.id, builder);
    const recoilStats = getModuleStats(module.id, instanceLevel);
    const capStats = getModuleStats(module.id, typeLevel);

    if (moduleInventoryRecoilEl) {
        moduleInventoryRecoilEl.textContent = formatInt(Number(recoilStats.recoilCost) || 0);
    }
    if (moduleInventoryCapEl) {
        moduleInventoryCapEl.textContent = formatInt(Number(capStats.cap) || 0);
    }

    if (moduleInventoryXpEl && moduleInventoryXpFillEl) {
        const xp = instanceIndex !== null ? getModuleInstanceXp(builder, instanceIndex) : 0;
        if (instanceLevel >= 10) {
            moduleInventoryXpEl.textContent = 'MAX';
            moduleInventoryXpFillEl.style.width = '100%';
        } else {
            const needed = getInventoryXpNeeded(instanceLevel, module.id);
            const current = Math.max(0, Number(xp) || 0);
            const ratio = needed > 0 ? Math.min(1, current / needed) : 0;
            moduleInventoryXpEl.textContent = `${formatXp(current)}/${formatNumber(needed)}`;
            moduleInventoryXpFillEl.style.width = `${(ratio * 100).toFixed(2)}%`;
        }
    }
}

function renderModuleInventory() {
    renderModuleInventoryRows();
    renderModuleInventoryInfo();
}

function clampTrainingSlotIndexWrapped(index) {
    const total = PERK_MODULES.length;
    if (!total) {
        return 0;
    }
    const raw = Number(index) || 0;
    return ((raw % total) + total) % total;
}

function renderTrainingSlotReel(centerIndex = trainingSlotIndex) {
    if (!trainingSlotListEl || !PERK_MODULES.length) {
        return;
    }
    const normalized = clampTrainingSlotIndexWrapped(centerIndex);
    trainingSlotIndex = normalized;
    const fragment = document.createDocumentFragment();
    for (let offset = -2; offset <= 2; offset += 1) {
        const moduleIndex = clampTrainingSlotIndexWrapped(normalized + offset);
        const module = PERK_MODULES[moduleIndex];
        const item = document.createElement('div');
        item.className = 'training-slot-item';
        if (offset === 0) {
            item.classList.add('is-center');
        }
        item.dataset.index = String(moduleIndex);
        item.dataset.offset = String(offset);
        const icon = renderModuleIconElement(module);
        const iconWrap = document.createElement('span');
        iconWrap.className = 'training-slot-icon';
        iconWrap.appendChild(icon);
        const label = document.createElement('span');
        label.className = 'training-slot-label';
        label.textContent = module.name;
        item.append(iconWrap, label);
        fragment.appendChild(item);
    }
    if (typeof trainingSlotListEl.replaceChildren === 'function') {
        trainingSlotListEl.replaceChildren(fragment);
    } else {
        trainingSlotListEl.innerHTML = '';
        trainingSlotListEl.appendChild(fragment);
    }
    if (trainingSlotListEl.style) {
        trainingSlotListEl.style.transition = 'none';
        trainingSlotListEl.style.transform = `translateY(${-TRAINING_SLOT_ROW_HEIGHT}px)`;
    }
}

function clampTrainingSlotIndex(index) {
    const total = PERK_MODULES.length;
    if (!total) {
        return 0;
    }
    return Math.max(0, Math.min(index, total - 1));
}

function commitTrainingSlotSelection() {
    const module = PERK_MODULES[trainingSlotIndex];
    if (!module) {
        return;
    }
    const builder = getPerkBuilderState();
    builder.trainingSelectedModuleId = module.id;
    schedulePerkUiRender('training-select');
    scheduleSave();
}

function setTrainingSlotIndex(index, options = {}) {
    if (!PERK_MODULES.length) {
        return;
    }
    const nextIndex = clampTrainingSlotIndexWrapped(index);
    const changed = trainingSlotIndex !== nextIndex;
    trainingSlotIndex = nextIndex;
    renderTrainingSlotReel(nextIndex);
    if (options.commit !== false && (changed || options.force)) {
        commitTrainingSlotSelection();
    }
}

function handleTrainingSlotWheel(event) {
    if (!trainingSlotWindowEl || !PERK_MODULES.length) {
        return;
    }
    if (!event.target || !event.target.closest || !event.target.closest('#training-slot-window')) {
        return;
    }
    const rawDelta = event.deltaY;
    if (!Number.isFinite(rawDelta) || rawDelta === 0) {
        return;
    }
    event.preventDefault();
    const deltaScale = event.deltaMode === 1 ? TRAINING_SLOT_ROW_HEIGHT : 1;
    const deltaY = rawDelta * deltaScale;
    const nextSign = Math.sign(deltaY);
    if (Math.sign(trainingSlotWheelAccum) !== 0 && Math.sign(trainingSlotWheelAccum) !== nextSign) {
        trainingSlotWheelAccum = 0;
    }
    trainingSlotWheelAccum += deltaY;
    if (Math.abs(trainingSlotWheelAccum) < TRAINING_SLOT_WHEEL_THRESHOLD) {
        return;
    }
    const direction = trainingSlotWheelAccum > 0 ? 1 : -1;
    trainingSlotWheelAccum = 0;
    if (trainingSlotWheelLock) {
        return;
    }
    trainingSlotWheelLock = true;
    animateTrainingSlotStep(direction);
    if (trainingSlotWheelUnlockTimeout) {
        clearTimeout(trainingSlotWheelUnlockTimeout);
    }
    trainingSlotWheelUnlockTimeout = setTimeout(() => {
        trainingSlotWheelLock = false;
    }, TRAINING_SLOT_SCROLL_DEBOUNCE_MS);
}

function animateTrainingSlotStep(direction) {
    if (!trainingSlotListEl || !PERK_MODULES.length) {
        return;
    }
    const dir = direction > 0 ? 1 : -1;
    const from = -TRAINING_SLOT_ROW_HEIGHT;
    const to = from + (-dir * TRAINING_SLOT_ROW_HEIGHT);
    trainingSlotListEl.style.transition = 'transform 140ms ease';
    trainingSlotListEl.style.transform = `translateY(${to}px)`;
    const onEnd = () => {
        trainingSlotListEl.removeEventListener('transitionend', onEnd);
        trainingSlotIndex = clampTrainingSlotIndexWrapped(trainingSlotIndex + dir);
        renderTrainingSlotReel(trainingSlotIndex);
        commitTrainingSlotSelection();
        requestAnimationFrame(() => {
            if (trainingSlotListEl) {
                trainingSlotListEl.style.transition = 'none';
                trainingSlotListEl.style.transform = `translateY(${from}px)`;
            }
        });
    };
    trainingSlotListEl.addEventListener('transitionend', onEnd, { once: true });
}

function handleTrainingSlotKeydown(event) {
    if (!PERK_MODULES.length) {
        return;
    }
    if (event.key === 'ArrowUp') {
        event.preventDefault();
        setTrainingSlotIndex(trainingSlotIndex - 1);
        return;
    }
    if (event.key === 'ArrowDown') {
        event.preventDefault();
        setTrainingSlotIndex(trainingSlotIndex + 1);
    }
}

function handleTrainingSlotClick(event) {
    if (!trainingSlotListEl) {
        return;
    }
    const target = event.target.closest('.training-slot-item');
    if (!target || !trainingSlotListEl.contains(target)) {
        return;
    }
    const index = Number(target.dataset.index);
    if (!Number.isFinite(index)) {
        return;
    }
    setTrainingSlotIndex(index);
}

function renderTrainingHeader(selection = null) {
    if (!trainingHeaderEl || !trainingSlotListEl) {
        return;
    }
    const builder = selection && selection.builder ? selection.builder : getPerkBuilderState();
    const trainingModuleId = typeof builder.trainingSelectedModuleId === 'string'
        ? builder.trainingSelectedModuleId
        : (PERK_MODULES.length ? PERK_MODULES[0].id : null);
    const module = trainingModuleId ? getPerkModuleById(trainingModuleId) : null;
    if (!module) {
        if (trainingAmplifierIconWrapEl) {
            trainingAmplifierIconWrapEl.innerHTML = '';
        }
        if (trainingAmplifierTextEl) {
            trainingAmplifierTextEl.textContent = '';
        }
        renderTrainingSlotReel(trainingSlotIndex);
        return;
    }
    if (builder.trainingSelectedModuleId !== module.id) {
        builder.trainingSelectedModuleId = module.id;
        scheduleSave();
    }
    const nextIndex = PERK_MODULES.findIndex((entry) => entry.id === module.id);
    if (nextIndex >= 0) {
        trainingSlotIndex = nextIndex;
    }
    if (trainingSlotEl) {
        trainingSlotEl.style.setProperty('--training-slot-row-height', `${TRAINING_SLOT_ROW_HEIGHT}px`);
    }
    renderTrainingSlotReel(trainingSlotIndex);
    if (trainingAmplifierIconWrapEl) {
        trainingAmplifierIconWrapEl.innerHTML = '';
        const icon = renderModuleIconElement(module);
        trainingAmplifierIconWrapEl.appendChild(icon);
    }
    if (trainingAmplifierTextEl) {
        trainingAmplifierTextEl.textContent = module.name;
    }
}


function renderModulePlacementHints(module) {
    if (!modulePlacementHintsEl || !modulePlacementListEl) {
        return;
    }
    const cells = modulePlacementHintsEl.querySelectorAll('.placement-cell[data-dir]');
    cells.forEach((cell) => {
        cell.classList.remove('is-active');
    });
    if (!module) {
        modulePlacementHintsEl.classList.add('is-empty');
        modulePlacementListEl.innerHTML = '';
        return;
    }
    modulePlacementHintsEl.classList.remove('is-empty');
    const hints = MODULE_PLACEMENT_HINTS[module.id];
    const lines = hints && Array.isArray(hints.lines) ? hints.lines : [];
    modulePlacementListEl.innerHTML = lines.map((line) => `<li>${line}</li>`).join('');
    if (hints && Array.isArray(hints.directions)) {
        hints.directions.forEach((direction) => {
            const cell = modulePlacementHintsEl.querySelector(`.placement-cell[data-dir="${direction}"]`);
            if (cell) {
                cell.classList.add('is-active');
            }
        });
    }
}

function renderPerkModuleInfo(selection = null, routingState = null) {
    if (!moduleInfoEl) {
        return;
    }
    const builder = selection && selection.builder ? selection.builder : getPerkBuilderState();
    const module = selection && selection.module ? selection.module : getPerkModuleById(builder.selectedModuleId);
    const trainingMap = selection && selection.trainingByModuleId ? selection.trainingByModuleId : buildTrainingByModuleId(builder);
    const training = selection && selection.training ? selection.training : (module ? trainingMap[module.id] : null);
    if (!module) {
        moduleInfoEl.classList.add('is-empty');
        renderModulePlacementHints(null);
        return;
    }
    moduleInfoEl.classList.remove('is-empty');
    if (moduleInfoIconEl) {
        moduleInfoIconEl.dataset.icon = module.iconType;
    }
    if (moduleInfoNameEl) {
        moduleInfoNameEl.textContent = module.name;
    }
    if (moduleInfoDescEl) {
        moduleInfoDescEl.textContent = module.description;
    }
    const statsEl = moduleInfoEl.querySelector('.module-info-stats');
    if (statsEl) {
        const counts = getPlacedCounts(builder.grid);
        const placed = counts[module.id] || 0;
        let displayIndex = training ? training.instanceIndex : null;
        const activeRoutingState = routingState || lastRoutingState;
        let xpRate = 0;
        if (activeRoutingState && activeRoutingState.trainingTargetStatus) {
            const status = activeRoutingState.trainingTargetStatus;
            if (status.targetModuleId === module.id && Number.isFinite(status.targetIndex)) {
                displayIndex = status.targetIndex;
                if (activeRoutingState.trainingActive && !activeRoutingState.unstable && status.requirementMet) {
                    xpRate = Number(status.xpPerSecond) || 0;
                }
            }
        }
        const summary = getModuleInstanceSummary(module.id, builder);
        const levelValue = Number.isFinite(displayIndex) ? getModuleInstanceLevel(builder, displayIndex) : (training ? training.level : summary.level);
        const xpValue = Number.isFinite(displayIndex) ? getModuleInstanceXp(builder, displayIndex) : (training ? training.xp : summary.xp);
        const xpNeeded = levelValue >= 10 ? 0 : getTrainingXpRequirement(module.id, levelValue);
        const stats = getModuleStats(module.id, levelValue);
        const cap = Number.isFinite(stats.cap) && stats.cap > 0 ? stats.cap : module.maxPlacements;
        const recoilPer = Number.isFinite(stats.recoilCost) ? stats.recoilCost : module.recoilCost;
        const bonusDisplay = getModuleBonusDisplay(module.id, levelValue);
        let signalXpText = levelValue >= 10
            ? 'MAX'
            : `${formatXp(xpValue)} / ${formatNumber(xpNeeded)}`;
        // Keep Signal XP as pure progress text (no /s rate in parentheses).
        statsEl.innerHTML = `
            <div class="module-info-row"><span>Max placements</span><span>${formatInt(cap)}</span></div>
            <div class="module-info-row"><span>Placed</span><span>${formatInt(placed)} / ${formatInt(cap)}</span></div>
            <div class="module-info-row"><span>Recoil per module</span><span>${formatInt(recoilPer)}</span></div>
            <div class="module-info-row"><span>BONUS: ${bonusDisplay.label}</span><span>${bonusDisplay.value}</span></div>
            <div class="module-info-row"><span>Module Level</span><span>${formatInt(levelValue)} / 10</span></div>
            <div class="module-info-row"><span>Signal XP</span><span>${signalXpText}</span></div>
        `;
    } else {
        if (moduleInfoPlacementsEl) {
            moduleInfoPlacementsEl.textContent = String(module.maxPlacements);
        }
        if (moduleInfoRecoilEl) {
            moduleInfoRecoilEl.textContent = String(module.recoilCost);
        }
    }
    renderModulePlacementHints(module);
}

function renderRoutingInfoPanel(selection = null) {
    if (!routingInfoEl || !routingPanelContentEl || !routingPanelEmptyEl) {
        return;
    }
    const builder = selection && selection.builder ? selection.builder : getPerkBuilderState();
    const moduleId = typeof builder.selectedModuleId === 'string' ? builder.selectedModuleId : null;
    const module = moduleId ? getPerkModuleById(moduleId) : null;
    if (!module) {
        const effects = computePerkBuilderEffects(builder.grid, PERK_MODULES, getBaseRecoilMax());
        const liveRoutingState = effects && effects.routingState ? effects.routingState : null;
        const isOverclockTrainingTarget = builder.trainingSelectedModuleId === 'overclock';
        const activeTargetStatus = liveRoutingState && liveRoutingState.trainingTargetStatus ? liveRoutingState.trainingTargetStatus : null;
        const routingIsActive = Boolean(liveRoutingState && liveRoutingState.trainingActive && !liveRoutingState.unstable);
        const boostState = isOverclockTrainingTarget ? getOverclockBoostState(builder) : null;
        const canBoost = Boolean(
            isOverclockTrainingTarget
            && routingIsActive
            && activeTargetStatus
            && activeTargetStatus.targetModuleId === 'overclock'
            && activeTargetStatus.requirementMet
        );
        const boostDisabled = !canBoost || (boostState && (boostState.active || boostState.cooldownRemainingMs > 0));
        mountOverclockBoostControl({ visible: isOverclockTrainingTarget, disabled: boostDisabled });
        routingPanelEmptyEl.textContent = 'Select a module to view routing details.';
        routingPanelEmptyEl.style.display = 'block';
        routingPanelContentEl.innerHTML = '';
        return;
    }
    const effects = computePerkBuilderEffects(builder.grid, PERK_MODULES, getBaseRecoilMax());
    const effectiveGrid = Array.isArray(effects.effectiveGrid) && effects.effectiveGrid.length === PERK_GRID_SIZE
        ? effects.effectiveGrid
        : (Array.isArray(builder.grid) ? builder.grid : createDefaultPerkBuilder().grid);
    const totalRecoil = Number(effects.totalRecoil) || 0;
    // Use the real routing graph (cables) to evaluate requirements, so the UI matches training gating.
    const evalRoutingState = computeRoutingState({ ...builder, routingEnabled: true }, effectiveGrid, totalRecoil);
    const routingDetails = computeRoutingPowerDetails(builder, effectiveGrid, evalRoutingState);
    evalRoutingState.powerInByIndex = routingDetails.powerInByIndex;
    evalRoutingState.powerOutByIndex = routingDetails.powerOutByIndex;
    evalRoutingState.xpPerSecondByIndex = routingDetails.xpPerSecondByIndex;

    const candidates = [];
    for (let i = 0; i < PERK_GRID_SIZE; i += 1) {
        if (effectiveGrid[i] === module.id) {
            candidates.push(i);
        }
    }

    let chosenIndex = candidates[0] ?? null;
    let chosenScore = -Infinity;
    candidates.forEach((idx) => {
        const power = evalRoutingState.powerInByIndex ? (evalRoutingState.powerInByIndex.get(idx) || 0) : 0;
        const ctx = buildTrainingRequirementsContext(builder, effectiveGrid, evalRoutingState, idx);
        const req = ctx ? evaluateTrainingRequirements(module.id, ctx.target, ctx) : null;
        const eligible = req ? req.eligible : false;
        const score = (eligible ? 1_000_000 : 0) + power;
        if (score > chosenScore) {
            chosenScore = score;
            chosenIndex = idx;
        }
    });

    const ctx = chosenIndex !== null
        ? buildTrainingRequirementsContext(builder, effectiveGrid, evalRoutingState, chosenIndex)
        : null;
    const reqResult = ctx ? evaluateTrainingRequirements(module.id, ctx.target, ctx) : null;
    const checks = reqResult ? reqResult.checks : (TRAINING_REQUIREMENTS[module.id]?.rules || []).map((rule) => ({
        key: rule.key,
        label: rule.label,
        pass: false,
        failReason: rule.failReason
    }));
    const eligible = Boolean(reqResult && reqResult.eligible);

    const detail = ROUTING_INFO_TEXT[module.id] || { summary: '-', numeric: '-' };
    const routingSummary = `
        <div class="module-info-row"><span>${detail.summary || '-'}</span><span></span></div>
        <div class="module-info-row"><span>${detail.numeric || '-'}</span><span></span></div>
    `;

    const xpLine = '';
    const headerStatus = eligible ? 'OK' : 'NO';
    const statusClass = eligible ? 'is-ok' : 'is-fail';
    const checksHtml = checks.map((check) => `
        <div class="training-req-row ${check.pass ? 'is-ok' : 'is-fail'}">
            <span class="training-req-status">${check.pass ? 'OK' : 'NO'}</span>
            <span class="training-req-label">${check.label}</span>
        </div>
    `).join('');
    // Show eligibility only via the OK/NO rows (no extra gold reason line).
    const liveRoutingState = effects.routingState;
    const isOverclockTrainingTarget = builder.trainingSelectedModuleId === 'overclock';
    const activeTargetStatus = liveRoutingState && liveRoutingState.trainingTargetStatus ? liveRoutingState.trainingTargetStatus : null;
    const routingIsActive = Boolean(liveRoutingState && liveRoutingState.trainingActive && !liveRoutingState.unstable);
    const boostState = isOverclockTrainingTarget ? getOverclockBoostState(builder) : null;
    const canBoost = Boolean(
        isOverclockTrainingTarget
        && routingIsActive
        && activeTargetStatus
        && activeTargetStatus.targetModuleId === 'overclock'
        && activeTargetStatus.requirementMet
    );
    const boostSeconds = boostState ? Math.ceil(boostState.activeRemainingMs / 1000) : 0;
    const cooldownSeconds = boostState ? Math.ceil(boostState.cooldownRemainingMs / 1000) : 0;
    const boostStatusText = boostState && boostState.active
        ? `ACTIVE ${boostSeconds}s`
        : (boostState && boostState.cooldownRemainingMs > 0 ? `CD ${cooldownSeconds}s` : '');
    const boostDisabled = !canBoost || (boostState && (boostState.active || boostState.cooldownRemainingMs > 0));
    const boostInfoHtml = '';

    routingPanelEmptyEl.style.display = 'none';
    routingPanelContentEl.innerHTML = `
        ${routingSummary}
        ${xpLine}
        <div class="training-req-section">
            <div class="training-req-header">
                <span>Training Requirements</span>
                <span class="${statusClass}">${headerStatus}</span>
            </div>
            ${checksHtml}
        </div>
        ${boostInfoHtml}
    `;
    mountOverclockBoostControl({ visible: isOverclockTrainingTarget, disabled: boostDisabled });
}

function ensureOverclockBoostButton() {
    let btn = document.getElementById('overclock-boost-btn');
    if (btn) {
        return btn;
    }
    btn = document.createElement('button');
    btn.id = 'overclock-boost-btn';
    btn.className = 'buy-mode-pill';
    btn.type = 'button';
    btn.textContent = 'BOOST';
    return btn;
}

function mountOverclockBoostControl({ visible, disabled }) {
    const slot = document.getElementById('overclock-boost-slot');
    if (!slot) {
        return;
    }
    if (!visible) {
        if (slot.firstChild) {
            slot.textContent = '';
        }
        return;
    }
    const btn = ensureOverclockBoostButton();
    btn.disabled = Boolean(disabled);
    if (btn.parentElement !== slot) {
        slot.appendChild(btn);
    }
}
function renderPerkGrid() {
    if (!moduleGridEl || perksGridBuilt) {
        return;
    }
    const fragment = document.createDocumentFragment();
    for (let i = 0; i < PERK_GRID_SIZE; i += 1) {
        const cell = document.createElement('div');
        cell.className = 'grid-cell';
        cell.setAttribute('role', 'gridcell');
        cell.dataset.index = String(i);
        cell.addEventListener('click', handlePerkGridCellClick);
        cell.addEventListener('mousedown', handlePerkGridMouseDown);
        cell.addEventListener('mouseenter', handlePerkGridMouseEnter);
        cell.addEventListener('contextmenu', handlePerkGridCellContext);
        fragment.appendChild(cell);
    }
    moduleGridEl.appendChild(fragment);
    perksGridBuilt = true;
}

function setSelectedPerkModule(id) {
    const builder = getPerkBuilderState();
    if (!getPerkModuleById(id)) {
        return;
    }
    builder.selectedModuleId = id;
    selectedPerkModuleId = id;
    schedulePerkUiRender('select-module');
    scheduleSave();
}

function renderPerkGridState(effects, routingState) {
    if (!moduleGridEl || !moduleGridEl.children.length) {
        return;
    }
    const builder = getPerkBuilderState();
    const fallbackGrid = createDefaultPerkBuilder().grid;
    const grid = Array.isArray(builder.grid) ? builder.grid : fallbackGrid;
    const effectiveGrid = effects && Array.isArray(effects.effectiveGrid) ? effects.effectiveGrid : grid;
    const cellDetails = effects && effects.cellDetails ? effects.cellDetails : {};
    const activeCells = routingState && routingState.activeCells ? routingState.activeCells : null;
    const routingOverclockActive = routingState && routingState.overclockActive ? routingState.overclockActive : null;
    const poweredCells = routingState && routingState.cellPower ? routingState.cellPower : null;
    const targetCell = routingState && routingState.trainingTargetStatus
        ? routingState.trainingTargetStatus.targetIndex
        : null;
    const cells = Array.from(moduleGridEl.children);
    cells.forEach((cell, index) => {
        const moduleId = effectiveGrid[index];
        cell.classList.toggle('is-pending-delete', pendingDelete.has(index));
        cell.classList.remove(
            'is-overclock-active',
            'is-overclock-inactive',
            'is-routing-overclock-active',
            'is-routing-overclock-inactive'
        );
        cell.classList.toggle('is-routing-active', activeCells ? activeCells.has(index) : false);
        cell.classList.toggle('is-routing-start', routingStartNode === index);
        cell.classList.toggle('is-training-target', Number.isFinite(targetCell) && targetCell === index);
        const power = poweredCells ? poweredCells.get(index) || 0 : 0;
        cell.classList.toggle('is-powered', power >= 0.5);
        if (power >= 0.5) {
            const powerNorm = Math.min(2, Math.max(0, power / 100));
            cell.style.setProperty('--power-glow', powerNorm.toFixed(2));
        } else {
            cell.style.removeProperty('--power-glow');
        }
        if (moduleId) {
            const module = getPerkModuleById(moduleId);
            const detail = cellDetails[index];
            cell.classList.add('is-filled');
            cell.dataset.moduleId = moduleId;
            cell.title = detail && detail.tooltip ? detail.tooltip : (module ? module.name : '');
            if (detail && moduleId === 'overclock') {
                cell.classList.add(detail.active ? 'is-overclock-active' : 'is-overclock-inactive');
            }
            if (moduleId === 'overclock' && activeCells && activeCells.has(index)) {
                cell.classList.toggle('is-routing-overclock-active', routingOverclockActive ? routingOverclockActive.has(index) : false);
                cell.classList.toggle('is-routing-overclock-inactive', routingOverclockActive ? !routingOverclockActive.has(index) : false);
            } else {
                cell.classList.remove('is-routing-overclock-active', 'is-routing-overclock-inactive');
            }
            let icon = cell.querySelector('.module-icon');
            if (!icon) {
                icon = getModuleIconClone(moduleId);
                cell.appendChild(icon);
            }
            if (module) {
                icon.dataset.icon = module.iconType;
            }
            let badge = cell.querySelector('.module-level-badge');
            if (!badge) {
                badge = document.createElement('span');
                badge.className = 'module-level-badge';
                cell.appendChild(badge);
            }
            badge.textContent = `Lv${getModuleInstanceLevel(builder, index)}`;
        } else {
            cell.classList.remove('is-filled');
            cell.dataset.moduleId = '';
            cell.title = '';
            const icon = cell.querySelector('.module-icon');
            if (icon) {
                icon.remove();
            }
            const badge = cell.querySelector('.module-level-badge');
            if (badge) {
                badge.remove();
            }
        }
    });
    if (deleteModeSelectAllBtn) {
        deleteModeSelectAllBtn.classList.toggle('is-active', pendingDelete.size > 0);
        deleteModeSelectAllBtn.setAttribute('aria-pressed', pendingDelete.size > 0 ? 'true' : 'false');
    }
}

function setDeleteModeActive(active) {
    if (active) {
        setRoutingArmed(false);
        setRoutingModeActive(false);
    }
    isDeleteModeActive = active;
    if (!active) {
        pendingDelete.clear();
        deleteDragMode = null;
    }
    if (deleteModeToggleBtn) {
        deleteModeToggleBtn.classList.toggle('is-active', active);
        deleteModeToggleBtn.setAttribute('aria-pressed', active ? 'true' : 'false');
    }
    if (deleteModeSelectAllBtn) {
        deleteModeSelectAllBtn.classList.toggle('is-active', active && pendingDelete.size > 0);
        deleteModeSelectAllBtn.setAttribute('aria-pressed', active && pendingDelete.size > 0 ? 'true' : 'false');
    }
    const toolbar = perksWindow ? perksWindow.querySelector('.perks-toolbar') : null;
    if (toolbar) {
        toolbar.classList.toggle('is-delete-mode', active);
    }
    if (perksWindow) {
        perksWindow.classList.toggle('is-delete-mode', active);
    }
    updatePerksModeTitle();
    renderPerkBuilder();
}

function applyPendingDelete() {
    const builder = getPerkBuilderState();
    if (!builder.grid || !Array.isArray(builder.grid)) {
        builder.grid = createDefaultPerkBuilder().grid;
    }
    if (Number.isFinite(routingStartNode) && pendingDelete.has(routingStartNode)) {
        routingStartNode = null;
    }
    if (Number.isFinite(routingDragLastNode) && pendingDelete.has(routingDragLastNode)) {
        routingDragLastNode = null;
    }
    pendingDelete.forEach((index) => {
        if (Number.isFinite(index) && index >= 0 && index < PERK_GRID_SIZE) {
            builder.grid[index] = null;
            if (Array.isArray(builder.moduleLevels)) {
                builder.moduleLevels[index] = 1;
            }
            if (Array.isArray(builder.moduleSignalXp)) {
                builder.moduleSignalXp[index] = 0;
            }
        }
    });
    if (Array.isArray(builder.routingCables) && pendingDelete.size) {
        builder.routingCables = builder.routingCables.filter((edge) => !pendingDelete.has(edge.from) && !pendingDelete.has(edge.to));
    }
    pendingDelete.clear();
    renderPerkBuilder();
    scheduleSave();
}

function setRoutingModeActive(active) {
    if (active && isDeleteModeActive) {
        setDeleteModeActive(false);
    }
    isRoutingModeActive = active;
    const builder = getPerkBuilderState();
    if (active) {
        builder.routingEnabled = true;
    }
    if (routingToggleBtn) {
        routingToggleBtn.classList.toggle('is-active', active);
        routingToggleBtn.setAttribute('aria-pressed', active ? 'true' : 'false');
    }
    updatePerksModeTitle();
    const toolbar = perksWindow ? perksWindow.querySelector('.perks-toolbar') : null;
    if (toolbar) {
        toolbar.classList.toggle('is-routing-mode', active);
    }
    if (perksWindow) {
        perksWindow.classList.toggle('is-routing-mode', active);
    }
    if (!active) {
        routingStartNode = null;
    }
    renderPerkBuilder();
    if (active) {
        routingRefresh('enter-mode');
        requestAnimationFrame(() => routingRefresh('enter-mode-raf2'));
        setTimeout(() => routingRefresh('enter-mode-timeout'), 0);
        setTimeout(() => routingRefresh('enter-mode-timeout2'), 300);
    }
    scheduleSave();
}

function clearRoutingStart() {
    routingStartNode = null;
}

function startRoutingDrag(nodeId) {
    if (!isRoutingModeActive || !isRoutingArmed || isDeleteModeActive) {
        return;
    }
    const builder = getPerkBuilderState();
    const nodeKey = getRoutingNodeKey(nodeId);
    if (!nodeKey || nodeKey === 'out') {
        return;
    }
    const nodeIndex = getRoutingNodeIndex(nodeKey);
    if (nodeIndex !== null && !builder.grid[nodeIndex]) {
        return;
    }
    isRoutingDragActive = true;
    routingDragLastNode = nodeKey === 'in' ? 'in' : nodeIndex;
    routingStartNode = routingDragLastNode;
    schedulePerkUiRender('routing-drag-start');
}

function stepRoutingDrag(nodeId) {
    if (!isRoutingDragActive || !isRoutingModeActive || !isRoutingArmed || isDeleteModeActive) {
        return;
    }
    const builder = getPerkBuilderState();
    const from = routingDragLastNode;
    if (from === null || from === undefined) {
        return;
    }
    const nodeKey = getRoutingNodeKey(nodeId);
    if (!nodeKey) {
        return;
    }
    if (nodeKey === 'in') {
        return;
    }
    const nodeIndex = getRoutingNodeIndex(nodeKey);
    const to = nodeKey === 'out' ? 'out' : nodeIndex;
    if (to === null || to === undefined) {
        return;
    }
    if (from === to) {
        return;
    }
    const result = addRoutingCable(builder, from, to);
    if (!result.ok) {
        return;
    }
    routingDragLastNode = to;
    routingStartNode = to;
    schedulePerkUiRender('routing-drag-step');
    scheduleSave();
}

function clearRoutingCables({ disableMode = false } = {}) {
    const builder = getPerkBuilderState();
    if (Array.isArray(builder.routingCables) && builder.routingCables.length) {
        builder.routingCables = [];
    } else {
        builder.routingCables = [];
    }
    builder.routingEnabled = false;
    routingStartNode = null;
    if (disableMode) {
        setRoutingModeActive(false);
    }
    renderPerkBuilder();
    routingRefresh('clear-cables');
    scheduleSave();
}

function addRoutingCable(builder, from, to) {
    const fromKey = getRoutingNodeKey(from);
    const toKey = getRoutingNodeKey(to);
    if (!fromKey || !toKey || fromKey === toKey) {
        return { ok: false, reason: 'invalid' };
    }
    if (fromKey === 'out' || toKey === 'in') {
        return { ok: false, reason: 'direction' };
    }
    if (!Array.isArray(builder.routingCables)) {
        builder.routingCables = [];
    }
    builder.routingEnabled = true;
    if (builder.routingCables.some((edge) => getRoutingNodeKey(edge.from) === fromKey && getRoutingNodeKey(edge.to) === toKey)) {
        return { ok: false, reason: 'duplicate' };
    }
    const fromIndex = getRoutingNodeIndex(fromKey);
    const toIndex = getRoutingNodeIndex(toKey);
    if (fromIndex !== null && !builder.grid[fromIndex]) {
        return { ok: false, reason: 'empty' };
    }
    if (toIndex !== null && !builder.grid[toIndex]) {
        return { ok: false, reason: 'empty' };
    }
    const outgoingCount = builder.routingCables.filter((edge) => getRoutingNodeKey(edge.from) === fromKey).length;
    const incomingCount = builder.routingCables.filter((edge) => getRoutingNodeKey(edge.to) === toKey).length;
    let outgoingLimit = 1;
    if (fromKey === 'in') {
        outgoingLimit = 1;
    } else if (fromKey === 'out') {
        outgoingLimit = 0;
    } else if (fromIndex !== null) {
        const moduleId = builder.grid[fromIndex];
        outgoingLimit = moduleId === 'splitter' ? 2 : 1;
    }
    const incomingLimit = toKey === 'in' ? 0 : (toKey === 'out' ? Infinity : 1);
    if (outgoingCount >= outgoingLimit) {
        return { ok: false, reason: 'outgoing' };
    }
    if (incomingCount >= incomingLimit) {
        return { ok: false, reason: 'incoming' };
    }
    builder.routingCables.push({
        from: fromKey === 'in' || fromKey === 'out' ? fromKey : fromIndex,
        to: toKey === 'in' || toKey === 'out' ? toKey : toIndex
    });
    return { ok: true, reason: null };
}

function handleRoutingNodeClick(nodeId) {
    if (!isRoutingModeActive || !isRoutingArmed || isDeleteModeActive) {
        return;
    }
    const builder = getPerkBuilderState();
    const nodeKey = getRoutingNodeKey(nodeId);
    if (!nodeKey) {
        return;
    }
    const nodeIndex = getRoutingNodeIndex(nodeKey);
    if (nodeIndex !== null && !builder.grid[nodeIndex]) {
        return;
    }
    if (routingStartNode === null) {
        if (nodeKey === 'out') {
            return;
        }
        routingStartNode = nodeKey === 'in' || nodeKey === 'out' ? nodeKey : nodeIndex;
        renderPerkBuilder();
        routingRefresh('start-node');
        return;
    }
    const startKey = getRoutingNodeKey(routingStartNode);
    if (!startKey) {
        clearRoutingStart();
        renderPerkBuilder();
        return;
    }
    if (startKey === nodeKey) {
        clearRoutingStart();
        renderPerkBuilder();
        return;
    }
    if (nodeKey === 'in') {
        clearRoutingStart();
        renderPerkBuilder();
        return;
    }
    const result = addRoutingCable(builder, routingStartNode, nodeIndex !== null ? nodeIndex : nodeKey);
    if (!result.ok) {
        if (result.reason === 'outgoing') {
            showPerkWarning('Outgoing limit reached.');
        } else if (result.reason === 'incoming') {
            showPerkWarning('Incoming limit reached.');
        } else if (result.reason === 'empty') {
            showPerkWarning('Select a placed module.');
        } else {
            showPerkWarning('Invalid cable.');
        }
        clearRoutingStart();
        renderPerkBuilder();
        routingRefresh('add-cable-fail');
        return;
    }
    clearRoutingStart();
    renderPerkBuilder();
    routingRefresh('add-cable');
    scheduleSave();
}

function updateRoutingLayout() {
    if (!moduleGridEl || !signalInEl || !signalOutEl || !perksWindow) {
        return;
    }
    const wrap = moduleGridEl.parentElement;
    if (!wrap) {
        return;
    }
    const wrapRect = wrap.getBoundingClientRect();
    const gridRect = moduleGridEl.getBoundingClientRect();
    if (!wrapRect || !gridRect || gridRect.height === 0) {
        return;
    }
    const cellSize = gridRect.height / PERK_GRID_DIM;
    const nodeSize = signalInEl.offsetHeight || 28;
    const centerY = gridRect.top + cellSize * 4 + cellSize / 2;
    const top = centerY - nodeSize / 2 - wrapRect.top;
    const leftIn = gridRect.left - wrapRect.left - nodeSize + 2;
    const leftOut = gridRect.right - wrapRect.left - 2;
    signalInEl.style.top = `${top}px`;
    signalOutEl.style.top = `${top}px`;
    signalInEl.style.left = `${leftIn}px`;
    signalOutEl.style.left = `${leftOut}px`;
}

function getRoutingOverlayMetrics() {
    if (!moduleGridEl || !routingCablesEl) {
        return { gridHeight: 0, svgWidth: 0, svgHeight: 0 };
    }
    const gridRect = moduleGridEl.getBoundingClientRect();
    const svgRect = routingCablesEl.getBoundingClientRect();
    return {
        gridHeight: gridRect ? gridRect.height : 0,
        svgWidth: svgRect ? svgRect.width : 0,
        svgHeight: svgRect ? svgRect.height : 0
    };
}

function routingRefresh(reason = 'unknown') {
    if (!isPerksOverlayOpen) {
        return;
    }
    if (!isRoutingModeActive) {
        return;
    }
    const maxRetries = 120;
    routingRefreshRetriesLeft = Math.max(routingRefreshRetriesLeft, maxRetries);
    if (routingRefreshFrameId) {
        return;
    }
    const attempt = () => {
        routingRefreshFrameId = null;
        if (!isPerksOverlayOpen || !isRoutingModeActive) {
            routingRefreshRetriesLeft = 0;
            return;
        }
        const { gridHeight, svgWidth, svgHeight } = getRoutingOverlayMetrics();
        if (DEBUG_MODE) {
            // eslint-disable-next-line no-console
            console.log('[ROUTING] refresh', { reason, gridHeight, svgWidth, svgHeight, retriesLeft: routingRefreshRetriesLeft });
        }
        if (gridHeight <= 0 || svgWidth <= 0 || svgHeight <= 0) {
            routingRefreshRetriesLeft -= 1;
            if (routingRefreshRetriesLeft > 0) {
                routingRefreshFrameId = requestAnimationFrame(attempt);
            }
            return;
        }
        routingRefreshRetriesLeft = 0;
        const builder = getPerkBuilderState();
        const effects = computePerkBuilderEffects(builder.grid, PERK_MODULES, getBaseRecoilMax());
        updateRoutingLayout();
        renderRoutingOverlay(effects.routingState);
    };
    routingRefreshFrameId = requestAnimationFrame(attempt);
}

function initRoutingResizeObserver() {
    if (routingResizeObserver || typeof ResizeObserver === 'undefined') {
        return;
    }
    if (!moduleGridEl) {
        return;
    }
    const target = moduleGridEl.parentElement || moduleGridEl;
    routingResizeObserver = new ResizeObserver(() => {
        routingRefresh('resize');
    });
    routingResizeObserver.observe(target);
}

function getRoutingNodeCenter(nodeId) {
    if (!routingCablesEl || !moduleGridEl) {
        return null;
    }
    let el = null;
    if (nodeId === 'in') {
        el = signalInEl;
    } else if (nodeId === 'out') {
        el = signalOutEl;
    } else {
        const index = Number(nodeId);
        if (!Number.isFinite(index)) {
            return null;
        }
        el = moduleGridEl.children[index];
    }
    if (!el) {
        return null;
    }
    const nodeRect = el.getBoundingClientRect();
    const svgRect = routingCablesEl.getBoundingClientRect();
    return {
        x: nodeRect.left + nodeRect.width / 2 - svgRect.left,
        y: nodeRect.top + nodeRect.height / 2 - svgRect.top
    };
}

function ensureRoutingSvgDefs() {
    if (!routingCablesEl) {
        return;
    }
    if (routingCablesEl.querySelector('#routing-arrow')) {
        return;
    }
    const defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
    const marker = document.createElementNS('http://www.w3.org/2000/svg', 'marker');
    marker.setAttribute('id', 'routing-arrow');
    marker.setAttribute('viewBox', '0 0 10 10');
    marker.setAttribute('refX', '8');
    marker.setAttribute('refY', '5');
    marker.setAttribute('markerWidth', '6');
    marker.setAttribute('markerHeight', '6');
    marker.setAttribute('orient', 'auto-start-reverse');
    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.setAttribute('d', 'M 0 0 L 10 5 L 0 10 z');
    path.setAttribute('class', 'routing-arrow');
    marker.appendChild(path);
    defs.appendChild(marker);
    routingCablesEl.appendChild(defs);
}

function renderRoutingOverlay(routingState) {
    if (!routingCablesEl || !moduleGridEl) {
        return;
    }
    const metrics = getRoutingOverlayMetrics();
    if (metrics.gridHeight <= 0 || metrics.svgWidth <= 0 || metrics.svgHeight <= 0) {
        routingRefresh('overlay-metrics-zero');
        return;
    }
    updateRoutingLayout();
    ensureRoutingSvgDefs();
    let layer = routingCablesEl.querySelector('#routing-edges-layer');
    if (!layer) {
        layer = document.createElementNS('http://www.w3.org/2000/svg', 'g');
        layer.setAttribute('id', 'routing-edges-layer');
        routingCablesEl.appendChild(layer);
    }
    if (!routingState || !routingState.routingEnabled) {
        layer.textContent = '';
        if (signalInEl) {
            signalInEl.classList.toggle('is-routing-start', routingStartNode === 'in');
        }
        if (signalOutEl) {
            signalOutEl.classList.toggle('is-routing-start', routingStartNode === 'out');
        }
        return;
    }
    const rect = routingCablesEl.getBoundingClientRect();
    if (!rect || rect.width <= 0 || rect.height <= 0) {
        routingRefresh('svg-rect-zero');
        return;
    }
    routingCablesEl.setAttribute('width', `${Math.ceil(rect.width)}`);
    routingCablesEl.setAttribute('height', `${Math.ceil(rect.height)}`);
    routingCablesEl.setAttribute('viewBox', `0 0 ${rect.width} ${rect.height}`);
    const edgePower = routingState.edgePower || new Map();
    const activeKeys = new Set();
    routingState.cables.forEach((edge, idx) => {
        const start = getRoutingNodeCenter(edge.from);
        const end = getRoutingNodeCenter(edge.to);
        if (!start || !end) {
            return;
        }
        const fromKey = getRoutingNodeKey(edge.from);
        const toKey = getRoutingNodeKey(edge.to);
        if (!fromKey || !toKey) {
            return;
        }
        const edgeKey = `${fromKey}->${toKey}`;
        const safeKey = edgeKey.replace(/[^a-z0-9_-]/gi, '_');
        activeKeys.add(safeKey);

        let group = layer.querySelector(`#routing-edge-${safeKey}`);
        if (!group) {
            group = document.createElementNS('http://www.w3.org/2000/svg', 'g');
            group.setAttribute('id', `routing-edge-${safeKey}`);
            layer.appendChild(group);

            const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
            line.setAttribute('marker-end', 'url(#routing-arrow)');
            line.dataset.from = fromKey;
            line.dataset.to = toKey;
            group.appendChild(line);

            const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
            path.setAttribute('id', `routing-path-${safeKey}`);
            path.setAttribute('fill', 'none');
            path.setAttribute('stroke', 'none');
            group.appendChild(path);

            const pulse = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
            pulse.setAttribute('r', '3');
            pulse.setAttribute('cx', '0');
            pulse.setAttribute('cy', '0');
            pulse.classList.add('routing-pulse');
            group.appendChild(pulse);

            const fade = document.createElementNS('http://www.w3.org/2000/svg', 'animate');
            fade.setAttribute('attributeName', 'opacity');
            fade.setAttribute('repeatCount', 'indefinite');
            fade.setAttribute('begin', `${(idx * 0.2) % 1}s`);
            fade.setAttribute('dur', '2s');
            fade.setAttribute('calcMode', 'linear');
            fade.setAttribute('keyTimes', '0;0.08;0.88;0.92;1');
            fade.setAttribute('values', '0;0.5;0.5;0;0');
            pulse.appendChild(fade);

            const animate = document.createElementNS('http://www.w3.org/2000/svg', 'animateMotion');
            animate.setAttribute('repeatCount', 'indefinite');
            animate.setAttribute('rotate', 'auto');
            animate.setAttribute('begin', `${(idx * 0.2) % 1}s`);
            const mpath = document.createElementNS('http://www.w3.org/2000/svg', 'mpath');
            mpath.setAttribute('href', `#routing-path-${safeKey}`);
            mpath.setAttributeNS('http://www.w3.org/1999/xlink', 'href', `#routing-path-${safeKey}`);
            animate.appendChild(mpath);
            pulse.appendChild(animate);
        }

        const line = group.querySelector('line');
        const path = group.querySelector('path');
        const pulse = group.querySelector('circle.routing-pulse');
        const animate = pulse ? pulse.querySelector('animateMotion') : null;
        const fade = pulse ? pulse.querySelector('animate[attributeName="opacity"]') : null;

        if (line) {
            line.setAttribute('x1', start.x);
            line.setAttribute('y1', start.y);
            line.setAttribute('x2', end.x);
            line.setAttribute('y2', end.y);
            line.dataset.from = fromKey;
            line.dataset.to = toKey;
        }
        if (path) {
            path.setAttribute('d', `M ${start.x} ${start.y} L ${end.x} ${end.y}`);
        }

        const power = edgePower.get(edgeKey) || 0;
        if (pulse) {
            if (power > 0) {
                const powerNorm = Math.min(2, Math.max(0, power / 100));
                const duration = 2.2 / (0.6 + 0.6 * powerNorm);
                pulse.style.setProperty('--pulse-glow', powerNorm.toFixed(2));
                pulse.style.display = '';
                if (animate) {
                    animate.setAttribute('dur', `${duration.toFixed(2)}s`);
                }
                if (fade) {
                    const maxOpacity = (0.25 + 0.35 * powerNorm);
                    fade.setAttribute('dur', `${duration.toFixed(2)}s`);
                    fade.setAttribute('values', `0;${maxOpacity.toFixed(2)};${maxOpacity.toFixed(2)};0;0`);
                }
            } else {
                pulse.style.display = 'none';
            }
        }
    });

    Array.from(layer.children).forEach((child) => {
        const id = child.getAttribute('id') || '';
        const key = id.startsWith('routing-edge-') ? id.slice('routing-edge-'.length) : null;
        if (key && !activeKeys.has(key)) {
            child.remove();
        }
    });

    if (signalInEl) {
        signalInEl.classList.toggle('is-routing-start', routingStartNode === 'in');
    }
    if (signalOutEl) {
        signalOutEl.classList.toggle('is-routing-start', routingStartNode === 'out');
    }
}

function renderTrainingStatus(routingState) {
    if (!trainingStatusEl || !perksWindow) {
        return;
    }
    const toolbar = perksWindow.querySelector('.perks-toolbar');
    if (toolbar) {
        toolbar.classList.remove('is-training-active', 'is-training-unstable', 'is-training-blocked');
    }
    perksWindow.classList.remove('is-training-active', 'is-training-unstable', 'is-training-blocked');
    if (!routingState || !routingState.trainingActive) {
        trainingStatusEl.textContent = '';
        return;
    }
    if (routingState.unstable) {
        if (toolbar) {
            toolbar.classList.add('is-training-unstable');
        }
        perksWindow.classList.add('is-training-unstable');
        trainingStatusEl.textContent = 'UNSTABLE \u2014 NO TRAINING';
        return;
    }
    const status = routingState.trainingTargetStatus;
    if (status && (!status.requirementMet || !(Number(status.xpPerTick) > 0))) {
        if (toolbar) {
            toolbar.classList.add('is-training-blocked');
        }
        perksWindow.classList.add('is-training-blocked');
        trainingStatusEl.textContent = 'TRAINING ACTIVE \u2014 PAUSED';
        return;
    }
    {
        if (toolbar) {
            toolbar.classList.add('is-training-active');
        }
        perksWindow.classList.add('is-training-active');
        trainingStatusEl.textContent = 'TRAINING ACTIVE';
    }
}

function handleRoutingCableClick(event) {
    if (!isRoutingModeActive || !isRoutingArmed) {
        return;
    }
    const target = event.target;
    if (!target || (target.tagName !== 'line' && target.tagName !== 'LINE')) {
        return;
    }
    const fromKey = target.dataset ? target.dataset.from : null;
    const toKey = target.dataset ? target.dataset.to : null;
    if (!fromKey || !toKey) {
        return;
    }
    const builder = getPerkBuilderState();
    if (!Array.isArray(builder.routingCables)) {
        return;
    }
    builder.routingCables = builder.routingCables.filter((edge) => {
        return getRoutingNodeKey(edge.from) !== fromKey || getRoutingNodeKey(edge.to) !== toKey;
    });
    routingStartNode = null;
    renderPerkBuilder();
    routingRefresh('remove-cable');
    scheduleSave();
}

function applySignalXp(builder, index, moduleId, gain) {
    if (!Number.isFinite(gain) || gain <= 0) {
        return { xpChanged: false, levelChanged: false };
    }
    const level = getModuleInstanceLevel(builder, index);
    let xp = getModuleInstanceXp(builder, index);
    xp += gain;
    let newLevel = level;
    while (newLevel < 10) {
        const needed = getTrainingXpRequirement(moduleId, newLevel);
        if (!Number.isFinite(needed) || needed <= 0 || xp < needed) {
            break;
        }
        xp -= needed;
        newLevel += 1;
    }
    if (!Array.isArray(builder.moduleLevels)) {
        builder.moduleLevels = Array.from({ length: PERK_GRID_SIZE }, () => 1);
    }
    if (!Array.isArray(builder.moduleSignalXp)) {
        builder.moduleSignalXp = Array.from({ length: PERK_GRID_SIZE }, () => 0);
    }
    builder.moduleLevels[index] = newLevel;
    builder.moduleSignalXp[index] = xp;
    return {
        xpChanged: true,
        levelChanged: newLevel !== level
    };
}

function runSignalRoutingTick() {
    const builder = getPerkBuilderState();
    if (!builder || !builder.routingEnabled) {
        return;
    }
    if (!Array.isArray(builder.routingCables) || builder.routingCables.length === 0) {
        return;
    }
    const effects = computePerkBuilderEffects(builder.grid, PERK_MODULES, getBaseRecoilMax());
    const routingState = effects.routingState;
    if (!routingState || !routingState.trainingActive || routingState.unstable) {
        return;
    }
    const status = computeTrainingTargetStatus(builder, effects.effectiveGrid, routingState);
    routingState.trainingRequirementMet = status.requirementMet;
    routingState.trainingRequirementReason = status.requirementReason;
    if (!status.requirementMet || !Number.isFinite(status.targetIndex)) {
        return;
    }
    const xpGain = Number(status.xpPerTick) || 0;
    const change = applySignalXp(builder, status.targetIndex, status.targetModuleId, xpGain);
    if (!change || !change.xpChanged) {
        return;
    }
    if (isModuleInventoryOpen) {
        renderModuleInventoryInfo();
    }
    if (isPerksOverlayOpen) {
        renderPerkModuleInfo(null, routingState);
    }
    if (change.levelChanged) {
        renderPerkBuilder();
    }
    scheduleSave();
}

function updateSignalRoutingTraining(dt) {
    if (!Number.isFinite(dt) || dt <= 0) {
        return;
    }
    moduleInfoRefreshMs += dt;
    if (moduleInfoRefreshMs >= 150) {
        moduleInfoRefreshMs = 0;
        if (isPerksOverlayOpen) {
            renderPerkModuleInfo();
            renderRoutingInfoPanel();
            renderTrainingStatus(lastRoutingState);
            renderRoutingOverlay(lastRoutingState);
        }
        if (isModuleInventoryOpen) {
            renderModuleInventoryInfo();
        }
    }
    trainingTickMs += dt;
    while (trainingTickMs >= 100) {
        trainingTickMs -= 100;
        runSignalRoutingTick();
        if (isPerksOverlayOpen) {
            renderRoutingInfoPanel();
            renderTrainingStatus(lastRoutingState);
        }
    }
}

function renderRecoilBar(effects) {
    const builder = getPerkBuilderState();
    const resolved = effects || computePerkBuilderEffects(builder.grid, PERK_MODULES, getBaseRecoilMax());
    const recoil = resolved.totalRecoil;
    const recoilMax = Math.max(1, Number(resolved.recoilMax) || 100);
    const ratio = recoilMax > 0 ? Math.min(recoil / recoilMax, 1) : 0;
    if (recoilBarEl) {
        const fill = recoilBarEl.querySelector('.recoil-bar-fill');
        if (fill) {
            fill.style.width = `${Math.max(0, ratio * 100).toFixed(2)}%`;
        }
        recoilBarEl.classList.toggle('is-danger', resolved.overcharged);
    }
    if (recoilValueEl) {
        recoilValueEl.textContent = `${formatRecoilValue(recoil)} / ${formatRecoilValue(recoilMax)}`;
    }
    ensurePerkNoticeElements();
    if (recoilWarningEl) {
        recoilWarningEl.classList.toggle('is-visible', resolved.overcharged);
    }
}

function renderSignalXpReadout(effects) {
    ensurePerkNoticeElements();
    if (!signalXpValueEl) {
        return;
    }
    const routingState = effects ? effects.routingState : null;
    if (!routingState || !routingState.trainingActive) {
        signalXpValueEl.textContent = '0 /s';
        return;
    }
    if (routingState.unstable) {
        signalXpValueEl.textContent = '0 /s (UNSTABLE)';
        return;
    }
    const xpPerSecond = Number(routingState.signalXpPerSecondTotal) || 0;
    signalXpValueEl.textContent = `+${xpPerSecond.toFixed(2)} /s`;
}

function renderPerkSummary(effects) {
    ensurePerkNoticeElements();
    if (!perkSummaryEl || !perkSummaryValues) {
        return;
    }
    const currencyPercent = (effects.currencyMult - 1) * 100;
    const xpPercent = (effects.xpMult - 1) * 100;
    const autoPercent = (effects.autoAimSpeedMult - 1) * 100;
    const spawnPercent = (effects.spawnRateMult - 1) * 100;
    perkSummaryValues.currency.textContent = formatSignedPercent(currencyPercent);
    perkSummaryValues.xp.textContent = formatSignedPercent(xpPercent);
    perkSummaryValues.auto.textContent = formatSignedPercent(autoPercent);
    perkSummaryValues.spawn.textContent = formatSignedPercent(spawnPercent);
    perkSummaryValues.chain.textContent = `+${formatChainValue(effects.chainBonus)}`;
    if (perkSummaryValues.recoil) {
        perkSummaryValues.recoil.textContent = `+${formatInt(effects.capacityRecoilBonus || 0)}`;
    }
    if (perkSummaryValues.boost) {
        perkSummaryValues.boost.textContent = formatSignedPercent(effects.boostPercent || 0);
    }
    if (perkSummaryOverchargeEl) {
        if (effects.overcharged) {
            perkSummaryOverchargeEl.textContent = 'OVERCHARGED \u2014 MODULES DISABLED';
        } else if (effects.perkBonusesDisabled) {
            perkSummaryOverchargeEl.textContent = 'TRAINING \u2014 PERK BONUSES DISABLED';
        } else {
            perkSummaryOverchargeEl.textContent = '';
        }
    }
}

function schedulePerkUiRender(reason = 'unknown') {
    if (perkUiRenderFrameId) {
        perkUiRenderReason = reason;
        return;
    }
    perkUiRenderReason = reason;
    perkUiRenderFrameId = requestAnimationFrame(() => {
        perkUiRenderFrameId = null;
        if (DEBUG_MODE) {
            // eslint-disable-next-line no-console
            console.log('[PERK UI] render', perkUiRenderReason);
        }
        renderPerkBuilder();
        perkUiRenderReason = null;
    });
}

function renderPerkBuilder() {
    if (perkUiRenderFrameId) {
        cancelAnimationFrame(perkUiRenderFrameId);
        perkUiRenderFrameId = null;
        perkUiRenderReason = null;
    }
    const builder = getPerkBuilderState();
    if (!Array.isArray(builder.grid) || builder.grid.length !== PERK_GRID_SIZE) {
        builder.grid = normalizePerkBuilder(builder).grid;
    }
    // `builder.routingEnabled` controls background training; `isRoutingModeActive` controls cable-edit UI.
    if (routingToggleBtn) {
        routingToggleBtn.classList.toggle('is-active', isRoutingModeActive);
        routingToggleBtn.setAttribute('aria-pressed', isRoutingModeActive ? 'true' : 'false');
    }
    const toolbar = perksWindow ? perksWindow.querySelector('.perks-toolbar') : null;
    if (toolbar) {
        toolbar.classList.toggle('is-routing-mode', isRoutingModeActive);
    }
    if (perksWindow) {
        perksWindow.classList.toggle('is-routing-mode', isRoutingModeActive);
    }
    const effects = computePerkBuilderEffects(builder.grid, PERK_MODULES, getBaseRecoilMax());
    const selection = getSelectedPerkModuleState(builder);
    renderPerkGrid();
    renderPerkModuleTiles(selection.selectedModuleId);
    renderPerkGridState(effects, effects.routingState);
    renderPerkModuleInfo(selection, effects.routingState);
    renderTrainingHeader(selection);
    renderRoutingInfoPanel(selection);
    renderRecoilBar(effects);
    renderSignalXpReadout(effects);
    renderPerkSummary(effects);
    renderRoutingOverlay(effects.routingState);
    renderTrainingStatus(effects.routingState);
    updatePerksModeTitle();
    if (isPerksOverlayOpen && isRoutingModeActive) {
        routingRefresh('render-builder');
    }
}

function handlePerkGridCellClick(event) {
    const cell = event.currentTarget;
    if (!cell || !cell.dataset) {
        return;
    }
    const index = Number(cell.dataset.index);
    if (!Number.isFinite(index)) {
        return;
    }
    const builder = getPerkBuilderState();
    const existing = builder.grid && Array.isArray(builder.grid) ? builder.grid[index] : null;
    if (isRoutingModeActive && isRoutingArmed) {
        handleRoutingNodeClick(index);
        return;
    }
    if (isDeleteModeActive) {
        return;
    }
    const moduleId = builder.selectedModuleId;
    if (!moduleId) {
        showPerkWarning('Select a module first.');
        return;
    }
    const result = existing ? overwriteModule(index, moduleId) : placeModule(index, moduleId);
    if (!result.ok) {
        if (result.reason === 'cap') {
            const module = getPerkModuleById(moduleId);
            showPerkWarning(module ? `${module.name} cap reached.` : 'Module cap reached.');
        }
        return;
    }
    cell.classList.add('is-placed');
    setTimeout(() => {
        cell.classList.remove('is-placed');
    }, 220);
    renderPerkBuilder();
    scheduleSave();
}

function handlePerkGridCellContext(event) {
    event.preventDefault();
}

function handlePerkGridMouseDown(event) {
    if (event.button !== 0) {
        return;
    }
    const cell = event.currentTarget;
    if (!cell || !cell.dataset) {
        return;
    }
    const index = Number(cell.dataset.index);
    if (Number.isFinite(index)) {
        if (isRoutingModeActive && isRoutingArmed) {
            isPerkDragPlacing = false;
            isPerkDragRemoving = false;
            startRoutingDrag(index);
            return;
        }
        const builder = getPerkBuilderState();
        const existing = builder.grid && Array.isArray(builder.grid) ? builder.grid[index] : null;
        if (isDeleteModeActive) {
            isPerkDragPlacing = false;
            isPerkDragRemoving = false;
            deleteDragMode = existing && pendingDelete.has(index) ? 'unmark' : 'mark';
            if (existing) {
                if (deleteDragMode === 'mark') {
                    pendingDelete.add(index);
                } else {
                    pendingDelete.delete(index);
                }
                renderPerkBuilder();
            }
            return;
        }
        const moduleId = builder.selectedModuleId;
        isPerkDragPlacing = Boolean(moduleId);
        isPerkDragRemoving = false;
    }
    handlePerkGridCellClick(event);
}

function handlePerkGridMouseEnter(event) {
    if (!isPerkDragPlacing && !isPerkDragRemoving && !deleteDragMode) {
        if (isRoutingModeActive && isRoutingArmed && isRoutingDragActive) {
            // continue
        } else {
            return;
        }
    }
    const cell = event.currentTarget;
    if (!cell || !cell.dataset) {
        return;
    }
    const index = Number(cell.dataset.index);
    if (!Number.isFinite(index)) {
        return;
    }
    if (isRoutingModeActive && isRoutingArmed) {
        if (isRoutingDragActive) {
            stepRoutingDrag(index);
        }
        return;
    }
    const builder = getPerkBuilderState();
    const existing = builder.grid && Array.isArray(builder.grid) ? builder.grid[index] : null;
    if (isDeleteModeActive) {
        if (!deleteDragMode) {
            return;
        }
        if (existing) {
            if (deleteDragMode === 'mark') {
                if (!pendingDelete.has(index)) {
                    pendingDelete.add(index);
                    renderPerkBuilder();
                }
            } else if (pendingDelete.has(index)) {
                pendingDelete.delete(index);
                renderPerkBuilder();
            }
        }
        return;
    }
    const moduleId = builder.selectedModuleId;
    if (!moduleId) {
        return;
    }
    const result = existing ? overwriteModule(index, moduleId) : placeModule(index, moduleId);
    if (!result.ok) {
        if (result.reason === 'cap') {
            const module = getPerkModuleById(moduleId);
            showPerkWarning(module ? `${module.name} cap reached.` : 'Module cap reached.');
        }
        return;
    }
    cell.classList.add('is-placed');
    setTimeout(() => {
        cell.classList.remove('is-placed');
    }, 220);
    renderPerkBuilder();
    scheduleSave();
}

function handlePerksOverlayClick(event) {
    if (!perksOverlay || event.target !== perksOverlay) {
        return;
    }
    closePerksOverlay();
}

function handleModuleInventoryOverlayClick(event) {
    if (!moduleInventoryOverlay || event.target !== moduleInventoryOverlay) {
        return;
    }
    closeModuleInventoryOverlay();
    openPerksOverlay();
}

function handlePerksKeydown(event) {
    if (!isPerksOverlayOpen) {
        return;
    }
    const key = event.key;
    if (key === 'Escape') {
        if (isRoutingArmed) {
            setRoutingArmed(false);
            event.preventDefault();
            return;
        }
        closePerksOverlay();
        return;
    }
    if (key !== 'ArrowUp' && key !== 'ArrowDown') {
        return;
    }
    const target = event.target;
    if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable)) {
        return;
    }
    event.preventDefault();
    const currentId = getPerkBuilderState().selectedModuleId;
    const currentIndex = PERK_MODULES.findIndex((module) => module.id === currentId);
    if (currentIndex < 0) {
        return;
    }
    const delta = key === 'ArrowUp' ? -1 : 1;
    const nextIndex = (currentIndex + delta + PERK_MODULES.length) % PERK_MODULES.length;
    const nextId = PERK_MODULES[nextIndex] ? PERK_MODULES[nextIndex].id : null;
    if (!nextId) {
        return;
    }
    setSelectedPerkModule(nextId);
}

function setRoutingArmed(active) {
    if (active && isDeleteModeActive) {
        setDeleteModeActive(false);
    }
    isRoutingArmed = Boolean(active);
    const container = routingToggleBtn ? routingToggleBtn.closest('.routing-controls') : null;
    if (!container) {
        return;
    }
    container.classList.toggle('is-armed', isRoutingArmed);
    const actions = container.querySelector('.routing-actions');
    if (actions) {
        actions.setAttribute('aria-hidden', isRoutingArmed ? 'false' : 'true');
    }
    updatePerksModeTitle();
}

function handleModuleInventoryKeydown(event) {
    if (event.key !== 'Escape' || !isModuleInventoryOpen) {
        return;
    }
    closeModuleInventoryOverlay();
    openPerksOverlay();
}

function handleBlueprintsOverlayClick(event) {
    if (!blueprintsOverlay || event.target !== blueprintsOverlay) {
        return;
    }
    closeBlueprintsOverlay();
}

function handleBlueprintInventoryOverlayClick(event) {
    if (!blueprintInventoryOverlay || event.target !== blueprintInventoryOverlay) {
        return;
    }
    closeBlueprintInventoryOverlay();
}

function handleBlueprintsKeydown(event) {
    if (event.key !== 'Escape') {
        return;
    }
    if (blueprintTargetDropdownOpen) {
        event.preventDefault();
        closeBlueprintTargetDropdown({ restoreFocus: true });
        return;
    }
    if (isBlueprintsOverlayOpen) {
        closeBlueprintsOverlay();
    } else if (isBlueprintInventoryOverlayOpen) {
        closeBlueprintInventoryOverlay();
    }
}

function canCraftBlueprintChest(type, state = getCanonicalState()) {
    const def = BLUEPRINT_CHEST_COSTS[type];
    if (!def) {
        return false;
    }
    const fragments = state.fragments || {};
    const available = Math.max(0, Math.floor(Number(fragments[def.tier]) || 0));
    if (available < def.cost) {
        return false;
    }
    if (def.tier === 't5') {
        const unlocked = getUnlockedFragmentTiers(state.researchLevel);
        return Boolean(unlocked.t5);
    }
    return true;
}

function craftBlueprintChest(type) {
    const state = getCanonicalState();
    updateBlueprintUnlocksFromResearchLevel(state);
    if (!canCraftBlueprintChest(type, state)) {
        return false;
    }
    const def = BLUEPRINT_CHEST_COSTS[type];
    state.fragments[def.tier] = Math.max(0, Math.floor(Number(state.fragments[def.tier]) || 0) - def.cost);
    ensureBlueprintBackendState(state);
    state.blueprints.chests[type] = Math.max(0, Math.floor(Number(state.blueprints.chests[type]) || 0)) + 1;
    // Sync UI inventory view.
    state.blueprintInv.chests[type] = state.blueprints.chests[type];
    updateResearchPanel();
    scheduleSave();
    return true;
}

function placeBlueprintPiece(setId, uid, x, y) {
    const state = getCanonicalState();
    updateBlueprintUnlocksFromResearchLevel(state);
    const pieces = state.blueprintInv.pieces || {};
    const piece = pieces[uid];
    if (!piece || piece.setId !== setId) {
        return false;
    }
    if (piece.sealed) {
        return false;
    }
    if (piece.x !== x || piece.y !== y) {
        return false;
    }
    const setState = state.blueprintSets[setId];
    if (!setState) {
        return false;
    }
    const key = `${x},${y}`;
    setState.placed[key] = uid;
    recomputeBlueprintCompletion(setId, state);
    scheduleSave();
    return true;
}

function clearBlueprintCell(setId, x, y) {
    const state = getCanonicalState();
    const setState = state.blueprintSets && state.blueprintSets[setId] ? state.blueprintSets[setId] : null;
    if (!setState || !setState.placed) {
        return false;
    }
    const key = `${x},${y}`;
    if (!setState.placed[key]) {
        return false;
    }
    delete setState.placed[key];
    recomputeBlueprintCompletion(setId, state);
    scheduleSave();
    return true;
}

function recomputeBlueprintCompletion(setId, state = getCanonicalState()) {
    return Boolean(markBlueprintSetCompletion(setId, state));
}

function getBlueprintMissingCoords(setId, state = getCanonicalState()) {
    const set = getBlueprintSetById(setId);
    if (!set) {
        return [];
    }
    ensureBlueprintBackendState(state);
    const owned = state.blueprints && state.blueprints.ownedPieces ? state.blueprints.ownedPieces : {};
    const parsed = parseBlueprintSetKey(setId);
    const missing = [];
    for (let x = 0; x < set.sizeN; x += 1) {
        for (let y = 0; y < set.sizeM; y += 1) {
            const uid = `${setId}:${x},${y}`;
            if (!parsed) {
                missing.push({ x, y, uid });
                continue;
            }
            const size = getGridSizeByRarity(parsed.rarityLetter);
            const slot = y * size + x + 1;
            const pieceId = makePieceId(parsed.rarityLetter, parsed.setIndex, slot);
            if (Math.max(0, Math.floor(Number(owned[pieceId]) || 0)) < 1) {
                missing.push({ x, y, uid });
            }
        }
    }
    return missing;
}

function canPrintBlueprintPiece(setId, state = getCanonicalState()) {
    if (!isBlueprintSetUsable(setId, state)) {
        return false;
    }
    const set = getBlueprintSetById(setId);
    if (!set) {
        return false;
    }
    ensureBlueprintBackendState(state);
    const bp = getActiveBlueprintEffects();
    const baseCost = BLUEPRINT_PRINT_DUST_COST[set.rarity] || 0;
    const cost = Math.ceil(Math.max(0, Number(baseCost) || 0) * (Number(bp.printCostMult) || 1));
    const dust = state.blueprints ? Math.max(0, Number(state.blueprints.dust) || 0) : 0;
    return dust >= cost;
}

function printBlueprintPiece(setId, x, y) {
    const state = getCanonicalState();
    updateBlueprintUnlocksFromResearchLevel(state);
    ensureBlueprintBackendState(state);
    const set = getBlueprintSetById(setId);
    if (!set) {
        return false;
    }
    if (!isBlueprintSetUsable(setId, state)) {
        return false;
    }
    const uid = `${setId}:${x},${y}`;
    const pieces = state.blueprintInv.pieces || {};
    const parsed = parseBlueprintSetKey(setId);
    if (!parsed) {
        return false;
    }
    const size = getGridSizeByRarity(parsed.rarityLetter);
    const slot = Math.max(0, Math.floor(Number(y) || 0)) * size + Math.max(0, Math.floor(Number(x) || 0)) + 1;
    const pieceId = makePieceId(parsed.rarityLetter, parsed.setIndex, slot);
    if (Math.max(0, Math.floor(Number(state.blueprints.ownedPieces[pieceId]) || 0)) >= 1) {
        return false;
    }
    const bp = getActiveBlueprintEffects();
    const baseCost = BLUEPRINT_PRINT_DUST_COST[set.rarity] || 0;
    const cost = Math.ceil(Math.max(0, Number(baseCost) || 0) * (Number(bp.printCostMult) || 1));
    const dust = Math.max(0, Number(state.blueprints.dust) || 0);
    if (dust < cost) {
        return false;
    }
    state.blueprints.dust = dust - cost;
    state.blueprintInv.dust = state.blueprints.dust;
    awardBlueprintPieceOwned(setId, x, y, state);
    addBlueprintPieceToInventory({ setId, rarity: set.rarity, x, y }, state);
    const setState = state.blueprintSets[setId];
    const key = `${x},${y}`;
    if (setState && setState.placed && !setState.placed[key]) {
        setState.placed[key] = uid;
        markBlueprintSetCompletion(setId, state);
    }
    scheduleSave();
    return true;
}

function autoplaceBlueprintSet(setId) {
    const state = getCanonicalState();
    updateBlueprintUnlocksFromResearchLevel(state);
    if (!isBlueprintSetUsable(setId, state)) {
        return 0;
    }
    const set = getBlueprintSetById(setId);
    const setState = state.blueprintSets[setId];
    if (!set || !setState) {
        return 0;
    }
    const placed = setState.placed || {};
    let count = 0;
    for (let x = 0; x < set.sizeN; x += 1) {
        for (let y = 0; y < set.sizeM; y += 1) {
            const key = `${x},${y}`;
            if (placed[key]) {
                continue;
            }
            const uid = `${setId}:${x},${y}`;
            const piece = state.blueprintInv.pieces[uid];
            if (!piece || piece.sealed || Number(piece.qty) <= 0) {
                continue;
            }
            placed[key] = uid;
            count += 1;
        }
    }
    setState.placed = placed;
    recomputeBlueprintCompletion(setId, state);
    scheduleSave();
    return count;
}

function handleBlueprintsContentClick(event) {
    const target = event.target;
    if (!(target instanceof HTMLElement)) {
        return;
    }
    const actionEl = target.closest('[data-blueprint-action]');
    if (!actionEl) {
        return;
    }
    const action = actionEl.dataset.blueprintAction;
    if (action === 'set-rarity') {
        const rarity = String(actionEl.dataset.rarity || '').toLowerCase();
        if (BLUEPRINT_RARITIES.includes(rarity)) {
            blueprintsActiveRarity = rarity;
            blueprintsSelectedSetId = null;
            renderBlueprintsOverlay();
        }
        return;
    }
    if (action === 'select-set') {
        const setId = String(actionEl.dataset.setId || '');
        if (setId) {
            blueprintsSelectedSetId = setId;
            renderBlueprintsOverlay();
        }
        return;
    }
    if (action === 'craft-chest') {
        const chest = String(actionEl.dataset.chest || '');
        if (craftBlueprintChest(chest)) {
            renderBlueprintsOverlay();
        }
        return;
    }
    if (action === 'autoplace') {
        if (blueprintsSelectedSetId) {
            autoplaceBlueprintSet(blueprintsSelectedSetId);
            renderBlueprintsOverlay();
        }
        return;
    }
    if (action === 'toggle-print') {
        blueprintPrintMode = !blueprintPrintMode;
        renderBlueprintsOverlay();
        return;
    }
    if (action === 'print-missing') {
        if (!blueprintsSelectedSetId) {
            return;
        }
        const x = Math.max(0, Math.floor(Number(actionEl.dataset.x) || 0));
        const y = Math.max(0, Math.floor(Number(actionEl.dataset.y) || 0));
        if (printBlueprintPiece(blueprintsSelectedSetId, x, y)) {
            blueprintPrintMode = false;
            renderBlueprintsOverlay();
        }
        return;
    }
    if (action === 'equip-set') {
        return;
    }
}

function handleBlueprintsContentInput(event) {
    const target = event.target;
    if (!(target instanceof HTMLInputElement)) {
        return;
    }
    if (target.id === 'blueprints-search') {
        blueprintsSearchQuery = target.value || '';
        renderBlueprintsOverlay();
    }
}

function ensureBlueprintEquipUi() {
    if (!blueprintsWindow) {
        return;
    }
    if (!document.getElementById('bpEquipSlotsDock')) {
        const dock = document.createElement('div');
        dock.id = 'bpEquipSlotsDock';
        dock.className = 'bp-equip-slots-dock';
        blueprintsWindow.appendChild(dock);
        blueprintsWindow.classList.add('has-equip-dock');
    }
    if (!document.getElementById('bpEquipOverlay')) {
        const overlay = document.createElement('div');
        overlay.id = 'bpEquipOverlay';
        overlay.className = 'bp-equip-overlay';
        overlay.setAttribute('aria-hidden', 'true');
        overlay.innerHTML = `
            <div class="bp-equip-card" role="dialog" aria-modal="true" aria-label="Equip Template">
                <div class="bp-equip-header">
                    <div class="bp-equip-title">${REBRAND.blueprints.equipTitle}</div>
                    <button type="button" class="perks-close bp-equip-close" data-bp-equip-action="close" aria-label="Close equip overlay">&times;</button>
                </div>
                <div class="bp-equip-search-row">
                    <input id="bp-equip-search" class="blueprints-search bp-equip-search" type="text" placeholder="Search..." value="" />
                </div>
                <div class="bp-equip-list" id="bp-equip-list"></div>
            </div>
        `;
        overlay.addEventListener('click', (event) => {
            if (event.target === overlay) {
                closeBlueprintEquipOverlay();
            }
        });
        blueprintsWindow.appendChild(overlay);
    }

    if (!ensureBlueprintEquipUi._bound) {
        ensureBlueprintEquipUi._bound = true;
        blueprintsWindow.addEventListener('click', handleBlueprintEquipUiClick);
        blueprintsWindow.addEventListener('input', handleBlueprintEquipUiInput);
        document.addEventListener('keydown', (event) => {
            if (!isBlueprintEquipOverlayOpen) return;
            if (event.key !== 'Escape') return;
            event.preventDefault();
            event.stopImmediatePropagation();
            closeBlueprintEquipOverlay();
        });
    }
}

function getEquippedSlot1Value(state) {
    const slot1 = state && state.blueprints && state.blueprints.equipSlots
        ? (state.blueprints.equipSlots['1'] ?? state.blueprints.equipSlots[1])
        : null;
    if (slot1 && typeof slot1 === 'object') {
        const rarity = typeof slot1.rarity === 'string' ? slot1.rarity : '';
        const setIndex = Math.max(0, Math.floor(Number(slot1.setIndex) || 0));
        return (rarity === 'C' || rarity === 'R' || rarity === 'L' || rarity === 'M' || rarity === 'S') && setIndex > 0
            ? { rarity, setIndex }
            : null;
    }
    return null;
}

function openBlueprintEquipOverlay() {
    ensureBlueprintEquipUi();
    const overlay = document.getElementById('bpEquipOverlay');
    if (!overlay) return;
    isBlueprintEquipOverlayOpen = true;
    blueprintEquipSearchQuery = '';
    const input = overlay.querySelector('#bp-equip-search');
    if (input) {
        input.value = '';
    }
    overlay.classList.add('is-open');
    overlay.setAttribute('aria-hidden', 'false');
    renderBlueprintEquipOverlayList();
}

function closeBlueprintEquipOverlay() {
    const overlay = document.getElementById('bpEquipOverlay');
    if (!overlay) return;
    isBlueprintEquipOverlayOpen = false;
    overlay.classList.remove('is-open');
    overlay.setAttribute('aria-hidden', 'true');
}

function renderBlueprintEquipSlotsDock() {
    const dock = document.getElementById('bpEquipSlotsDock');
    if (!dock) return;
    const state = getCanonicalState();
    ensureBlueprintBackendState(state);
    const slot1 = getEquippedSlot1Value(state);
    const def = getEquippedBlueprintDef();
    const equippedName = def && def.name ? String(def.name) : '';
    const rarityLabel = slot1 ? formatBlueprintRarityLabel(BLUEPRINT_LETTER_TO_RARITY[slot1.rarity] || 'common') : '';

    const slot1Content = slot1
        ? `
            <div class="bp-equip-slot-name">${escapeHtml(equippedName)} <span class="bp-equip-slot-rarity">(${escapeHtml(rarityLabel)})</span></div>
            <button type="button" class="buy-button bp-equip-slot-change" data-bp-equip-action="open">Change</button>
        `
        : `<button type="button" class="bp-equip-slot-plus" data-bp-equip-action="open" aria-label="Equip blueprint">+</button>`;

    dock.innerHTML = `
        <div class="bp-equip-slot-card" data-slot="1">
            <div class="bp-equip-slot-title">SLOT 1</div>
            <div class="bp-equip-slot-body">${slot1Content}</div>
        </div>
        <div class="bp-equip-slot-card is-locked" data-slot="2">
            <div class="bp-equip-slot-title">SLOT 2</div>
            <div class="bp-equip-slot-locked">🔒 LOCKED</div>
        </div>
        <div class="bp-equip-slot-card is-locked" data-slot="3">
            <div class="bp-equip-slot-title">SLOT 3</div>
            <div class="bp-equip-slot-locked">🔒 LOCKED</div>
        </div>
    `;
}

function getCompletedBlueprintSets(state) {
    const completed = state && state.blueprints && state.blueprints.completedSets ? state.blueprints.completedSets : {};
    const rarityOrder = ['S', 'M', 'L', 'R', 'C'];
    const list = [];
    rarityOrder.forEach((rarityLetter) => {
        const byRarity = BLUEPRINT_SETS[rarityLetter] || {};
        Object.keys(byRarity).forEach((idxRaw) => {
            const setIndex = Math.max(1, Math.floor(Number(idxRaw) || 0));
            const key = makeSetKey(rarityLetter, setIndex);
            const isDone = Boolean(completed && completed[key]) || isSetCompleted(rarityLetter, setIndex);
            if (!isDone) return;
            const def = byRarity[setIndex];
            list.push({
                setKey: key,
                rarityLetter,
                setIndex,
                name: def && def.name ? String(def.name) : key
            });
        });
    });
    list.sort((a, b) => {
        const order = { S: 0, M: 1, L: 2, R: 3, C: 4 };
        const ra = order[a.rarityLetter] ?? 99;
        const rb = order[b.rarityLetter] ?? 99;
        if (ra !== rb) return ra - rb;
        return a.setIndex - b.setIndex;
    });
    return list;
}

function equipBlueprintSlot1BySetKey(setKey) {
    const parsed = parseBlueprintSetKey(setKey);
    if (!parsed) {
        return false;
    }
    const state = getCanonicalState();
    ensureBlueprintBackendState(state);
    if (!state.blueprints.equipSlots || typeof state.blueprints.equipSlots !== 'object') {
        state.blueprints.equipSlots = { 1: null, 2: null, 3: null };
    }
    state.blueprints.equipSlots['1'] = { rarity: parsed.rarityLetter, setIndex: parsed.setIndex };
    state.blueprints.equipped = state.blueprints.equipSlots['1'];
    scheduleSave();
    return true;
}

function renderBlueprintEquipOverlayList() {
    const overlay = document.getElementById('bpEquipOverlay');
    if (!overlay) return;
    const listEl = overlay.querySelector('#bp-equip-list');
    if (!listEl) return;
    const state = getCanonicalState();
    ensureBlueprintBackendState(state);
    const equipped = getEquippedSlot1Value(state);
    const query = String(blueprintEquipSearchQuery || '').trim().toLowerCase();

    const sets = getCompletedBlueprintSets(state).filter((entry) => {
        if (!query) return true;
        return entry.name.toLowerCase().includes(query) || entry.setKey.toLowerCase().includes(query);
    });

    if (!sets.length) {
        listEl.innerHTML = `<div class="bp-equip-empty">${REBRAND.blueprints.noCompleted}</div>`;
        return;
    }

    listEl.innerHTML = `
        <div class="bp-equip-scroll">
            ${sets.map((entry) => {
                const rarity = formatBlueprintRarityLabel(BLUEPRINT_LETTER_TO_RARITY[entry.rarityLetter] || 'common');
                const isEq = equipped && equipped.rarity === entry.rarityLetter && equipped.setIndex === entry.setIndex;
                return `
                    <button type="button" class="bp-equip-row ${isEq ? 'is-equipped' : ''}" data-bp-equip-action="equip" data-bp-set-key="${entry.setKey}">
                        <span class="bp-equip-row-main">
                            <span class="bp-equip-row-name">${escapeHtml(entry.name)}</span>
                            <span class="bp-equip-row-meta">${escapeHtml(entry.setKey)}</span>
                        </span>
                        <span class="bp-equip-row-tag">${escapeHtml(rarity)}</span>
                    </button>
                `;
            }).join('')}
        </div>
    `;
}

function handleBlueprintEquipUiClick(event) {
    const target = event.target;
    if (!(target instanceof HTMLElement)) return;
    const actionEl = target.closest('[data-bp-equip-action]');
    if (!actionEl) return;
    const action = String(actionEl.dataset.bpEquipAction || '');
    if (action === 'open') {
        openBlueprintEquipOverlay();
        return;
    }
    if (action === 'close') {
        closeBlueprintEquipOverlay();
        return;
    }
    if (action === 'equip') {
        const setKey = String(actionEl.dataset.bpSetKey || '');
        if (!setKey) return;
        equipBlueprintSlot1BySetKey(setKey);
        closeBlueprintEquipOverlay();
        renderBlueprintsOverlay();
        renderBlueprintInventoryOverlay();
        return;
    }
}

function handleBlueprintEquipUiInput(event) {
    const target = event.target;
    if (!(target instanceof HTMLInputElement)) return;
    if (target.id !== 'bp-equip-search') return;
    blueprintEquipSearchQuery = target.value || '';
    renderBlueprintEquipOverlayList();
}

function handleBlueprintsDragStart(event) {
    const target = event.target;
    if (!(target instanceof HTMLElement)) {
        return;
    }
    const pieceEl = target.closest('[data-blueprint-piece]');
    if (!pieceEl) {
        return;
    }
    const uid = String(pieceEl.dataset.pieceUid || '');
    if (!uid) {
        return;
    }
    const state = getCanonicalState();
    const piece = state.blueprintInv && state.blueprintInv.pieces ? state.blueprintInv.pieces[uid] : null;
    if (!piece || piece.sealed) {
        event.preventDefault();
        return;
    }
    if (event.dataTransfer) {
        event.dataTransfer.setData('text/plain', uid);
        event.dataTransfer.effectAllowed = 'move';
    }
}

function handleBlueprintsDragOver(event) {
    const target = event.target;
    if (!(target instanceof HTMLElement)) {
        return;
    }
    const cell = target.closest('[data-blueprint-cell]');
    if (!cell) {
        return;
    }
    event.preventDefault();
    if (event.dataTransfer) {
        event.dataTransfer.dropEffect = 'move';
    }
}

function handleBlueprintsDrop(event) {
    const target = event.target;
    if (!(target instanceof HTMLElement)) {
        return;
    }
    const cell = target.closest('[data-blueprint-cell]');
    if (!cell) {
        return;
    }
    event.preventDefault();
    if (!blueprintsSelectedSetId) {
        return;
    }
    const x = Math.max(0, Math.floor(Number(cell.dataset.x) || 0));
    const y = Math.max(0, Math.floor(Number(cell.dataset.y) || 0));
    const uid = event.dataTransfer ? String(event.dataTransfer.getData('text/plain') || '') : '';
    if (!uid) {
        return;
    }
    if (placeBlueprintPiece(blueprintsSelectedSetId, uid, x, y)) {
        renderBlueprintsOverlay();
    }
}

function clearBlueprintHighlights() {
    if (!blueprintsContentEl) {
        return;
    }
    blueprintsContentEl.querySelectorAll('.blueprint-piece.is-highlight').forEach((el) => el.classList.remove('is-highlight'));
    const printBtn = blueprintsContentEl.querySelector('[data-blueprint-action="toggle-print"]');
    if (printBtn) {
        printBtn.classList.remove('is-highlight');
    }
}

function handleBlueprintInventoryContentClick(event) {
    const target = event.target;
    if (!(target instanceof HTMLElement)) {
        return;
    }
    const actionEl = target.closest('[data-blueprint-action]');
    if (!actionEl) {
        return;
    }
    const action = actionEl.dataset.blueprintAction;
    if (action === 'toggle-target-dropdown') {
        if (blueprintTargetDropdownOpen) {
            closeBlueprintTargetDropdown({ restoreFocus: false });
        } else {
            openBlueprintTargetDropdown();
        }
        return;
    }
    if (action === 'set-target') {
        const targetId = String(actionEl.dataset.targetId || '');
        const isDisabled = actionEl.getAttribute('aria-disabled') === 'true' || actionEl.classList.contains('is-disabled');
        if (!isDisabled) {
            setBlueprintTargetById(targetId);
            closeBlueprintTargetDropdown({ restoreFocus: true });
        }
        return;
    }
    if (action === 'select-chest') {
        const chest = String(actionEl.dataset.chest || '');
        if (chest === 'qcCache' || chest === 'archiveCase' || chest === 'encryptedCanister') {
            blueprintInventorySelectedChest = chest;
            renderBlueprintInventoryOverlay();
        }
        return;
    }
    if (action === 'open-chest') {
        const chest = String(actionEl.dataset.chest || '');
        if (isChestRevealAnimating) {
            return;
        }
        if (blueprintOpeningState.isOpening) {
            return;
        }
        blueprintOpeningState.isOpening = true;
        blueprintOpeningState.reveal = null;
        blueprintOpeningState.openedChestType = chest;
        renderBlueprintInventoryOverlay();

        const reveal = openBlueprintChest(chest);
        blueprintOpeningState.isOpening = false;
        blueprintOpeningState.reveal = null;
        blueprintOpeningState.openedChestType = null;
        renderBlueprintInventoryOverlay();
        if (isBlueprintsOverlayOpen) {
            renderBlueprintsOverlay();
        }
        playChestOpenAnimation(reveal, chest);
        return;
    }
    if (action === 'close-reveal') {
        blueprintOpeningState.reveal = null;
        renderBlueprintInventoryOverlay();
    }
}

function handleBlueprintInventoryContentChange(event) {
    const target = event.target;
    if (!(target instanceof HTMLSelectElement)) {
        return;
    }
    if (target.id !== 'blueprint-target-select') {
        return;
    }
    const value = String(target.value || '');
    gameState.blueprintTargetSetId = value || null;
    ensureBlueprintBackendState(gameState);
    if (!gameState.blueprints.targeting || typeof gameState.blueprints.targeting !== 'object') {
        gameState.blueprints.targeting = { enabled: false, targetSetKey: null };
    }
    gameState.blueprints.targeting.enabled = Boolean(value);
    gameState.blueprints.targeting.targetSetKey = value || null;
    updateBlueprintUnlocksFromResearchLevel();
    scheduleSave();
    renderBlueprintInventoryOverlay();
}

function setBlueprintTargetById(targetId) {
    const value = String(targetId || '');
    gameState.blueprintTargetSetId = value || null;
    ensureBlueprintBackendState(gameState);
    if (!gameState.blueprints.targeting || typeof gameState.blueprints.targeting !== 'object') {
        gameState.blueprints.targeting = { enabled: false, targetSetKey: null };
    }
    gameState.blueprints.targeting.enabled = Boolean(value);
    gameState.blueprints.targeting.targetSetKey = value || null;
    updateBlueprintUnlocksFromResearchLevel();
    scheduleSave();
    renderBlueprintInventoryOverlay();
}

function buildBlueprintTargetDropdownOptions(state) {
    if (!blueprintInventoryEls || !blueprintInventoryEls.targetDropdown) {
        return { key: '', selectedIndex: 0, optionButtons: [] };
    }
    const dropdown = blueprintInventoryEls.targetDropdown;
    const ensureScroll = () => {
        let scroll = dropdown.querySelector('.blueprint-inv-target-dropdown-scroll');
        if (!scroll) {
            scroll = document.createElement('div');
            scroll.className = 'blueprint-inv-target-dropdown-scroll';
            dropdown.innerHTML = '';
            dropdown.appendChild(scroll);
        }
        return scroll;
    };
    const scroll = ensureScroll();
    const current = String(state.blueprintTargetSetId || '');
    const usableMask = BLUEPRINT_CATALOG.map((set) => (isBlueprintSetUsable(set.setId, state) ? '1' : '0')).join('');
    const unlockKey = state.blueprintUnlocks
        ? `${state.blueprintUnlocks.common || 0}-${state.blueprintUnlocks.rare || 0}-${state.blueprintUnlocks.legendary || 0}-${state.blueprintUnlocks.mythic || 0}-${state.blueprintUnlocks.scope || 0}`
        : '0-0-0-0-0';
    const key = `${current}|${state.researchLevel || 1}|${unlockKey}|${usableMask}`;

    if (key === dropdown.dataset.optionsKey) {
        const existingButtons = Array.from(scroll.querySelectorAll('[data-target-option="1"]'));
        const selectedIndex = Math.max(0, existingButtons.findIndex((btn) => btn.dataset.targetId === current));
        return { key, selectedIndex: selectedIndex === -1 ? 0 : selectedIndex, optionButtons: existingButtons };
    }

    dropdown.dataset.optionsKey = key;
    scroll.innerHTML = '';

    const frag = document.createDocumentFragment();
    const addHeader = (label) => {
        const h = document.createElement('div');
        h.className = 'blueprint-inv-target-section';
        h.textContent = label;
        frag.appendChild(h);
    };
    const addOption = (label, idValue, disabled) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'blueprint-inv-target-option';
        btn.dataset.blueprintAction = 'set-target';
        btn.dataset.targetOption = '1';
        btn.dataset.targetId = idValue;
        btn.setAttribute('role', 'option');
        btn.setAttribute('aria-selected', idValue === current ? 'true' : 'false');
        if (disabled) {
            btn.classList.add('is-disabled');
            btn.setAttribute('aria-disabled', 'true');
            btn.tabIndex = -1;
        }
        btn.textContent = label;
        frag.appendChild(btn);
    };

    addOption('Target: None', '', false);

    const byRarity = BLUEPRINT_RARITIES.reduce((acc, rarity) => {
        acc[rarity] = [];
        return acc;
    }, {});
    BLUEPRINT_CATALOG.forEach((set) => {
        if (byRarity[set.rarity]) {
            byRarity[set.rarity].push(set);
        }
    });

    const rarityLabel = {
        common: 'COMMON',
        rare: 'RARE',
        legendary: 'LEGENDARY',
        mythic: 'MYTHIC',
        scope: 'SCOPE'
    };

    BLUEPRINT_RARITIES.forEach((rarity) => {
        addHeader(rarityLabel[rarity] || String(rarity).toUpperCase());
        byRarity[rarity].forEach((set) => {
            const disabled = !isBlueprintSetUsable(set.setId, state);
            addOption(set.displayName, set.setId, disabled);
        });
    });

    scroll.appendChild(frag);

    const optionButtons = Array.from(scroll.querySelectorAll('[data-target-option="1"]'));
    let selectedIndex = optionButtons.findIndex((btn) => btn.dataset.targetId === current);
    if (selectedIndex < 0) {
        selectedIndex = 0;
    }
    return { key, selectedIndex, optionButtons };
}

function applyBlueprintTargetDropdownSelection(index, optionButtons) {
    if (!blueprintInventoryEls || !blueprintInventoryEls.targetDropdown) {
        return;
    }
    const scroll = blueprintInventoryEls.targetDropdown.querySelector('.blueprint-inv-target-dropdown-scroll');
    const buttons = optionButtons || Array.from((scroll || blueprintInventoryEls.targetDropdown).querySelectorAll('[data-target-option="1"]'));
    const clamped = Math.max(0, Math.min(buttons.length - 1, index));
    buttons.forEach((btn, i) => {
        btn.classList.toggle('is-highlight', i === clamped);
    });
    const active = buttons[clamped];
    if (active && active.scrollIntoView) {
        active.scrollIntoView({ block: 'nearest' });
    }
}

function openBlueprintTargetDropdown() {
    if (!blueprintInventoryEls || !blueprintInventoryEls.targetDropdown || !blueprintInventoryEls.targetTrigger) {
        return;
    }
    const state = getCanonicalState();
    const { selectedIndex, optionButtons } = buildBlueprintTargetDropdownOptions(state);

    blueprintTargetDropdownOpen = true;
    blueprintInventoryEls.targetDropdown.classList.add('is-open');
    blueprintInventoryEls.targetDropdown.setAttribute('aria-hidden', 'false');
    blueprintInventoryEls.targetTrigger.setAttribute('aria-expanded', 'true');

    applyBlueprintTargetDropdownSelection(selectedIndex, optionButtons);

    const triggerRect = blueprintInventoryEls.targetTrigger.getBoundingClientRect();
    const windowRect = blueprintInventoryWindow ? blueprintInventoryWindow.getBoundingClientRect() : null;
    const dropdown = blueprintInventoryEls.targetDropdown;
    const dropdownLayer = blueprintInventoryEls.dropdownLayer;
    if (dropdownLayer && dropdown.parentNode !== dropdownLayer) {
        dropdownLayer.appendChild(dropdown);
    }

    const inset = 12;
    const gap = 8;
    const desiredW = Math.max(240, Math.min(triggerRect.width, 420));
    dropdown.style.width = `${desiredW}px`;

    if (windowRect) {
        const left = Math.max(inset, Math.min(triggerRect.left - windowRect.left, windowRect.width - desiredW - inset));
        const spaceBelow = (windowRect.bottom - triggerRect.bottom) - (gap + inset);
        const spaceAbove = (triggerRect.top - windowRect.top) - (gap + inset);
        const openDown = spaceBelow >= 220 || spaceBelow >= spaceAbove;
        const availableSpace = Math.max(120, openDown ? spaceBelow : spaceAbove);
        const maxH = Math.max(140, Math.min(320, Math.floor(availableSpace)));
        const scroll = dropdown.querySelector('.blueprint-inv-target-dropdown-scroll');
        if (scroll) {
            scroll.style.maxHeight = `${maxH}px`;
        }
        dropdown.style.left = `${left.toFixed(2)}px`;
        dropdown.style.right = 'auto';
        if (openDown) {
            dropdown.style.top = `${(triggerRect.bottom - windowRect.top + gap).toFixed(2)}px`;
            dropdown.style.bottom = 'auto';
        } else {
            dropdown.style.bottom = `${(windowRect.bottom - triggerRect.top + gap).toFixed(2)}px`;
            dropdown.style.top = 'auto';
        }
    }

    requestAnimationFrame(() => {
        dropdown.focus({ preventScroll: true });
    });
}

function closeBlueprintTargetDropdown({ restoreFocus = true } = {}) {
    if (!blueprintInventoryEls || !blueprintInventoryEls.targetDropdown || !blueprintInventoryEls.targetTrigger) {
        blueprintTargetDropdownOpen = false;
        return;
    }
    blueprintTargetDropdownOpen = false;
    blueprintInventoryEls.targetDropdown.classList.remove('is-open');
    blueprintInventoryEls.targetDropdown.setAttribute('aria-hidden', 'true');
    blueprintInventoryEls.targetTrigger.setAttribute('aria-expanded', 'false');
    if (restoreFocus) {
        blueprintInventoryEls.targetTrigger.focus({ preventScroll: true });
    }
}

function handleBlueprintTargetDropdownDocumentPointerDown(event) {
    if (!blueprintTargetDropdownOpen || !blueprintInventoryEls) {
        return;
    }
    const target = event.target;
    if (!(target instanceof Node)) {
        return;
    }
    if (blueprintInventoryEls.targetDropdown && blueprintInventoryEls.targetDropdown.contains(target)) {
        return;
    }
    if (blueprintInventoryEls.targetTrigger && blueprintInventoryEls.targetTrigger.contains(target)) {
        return;
    }
    closeBlueprintTargetDropdown({ restoreFocus: false });
}

function handleBlueprintTargetDropdownKeydown(event) {
    if (!blueprintInventoryEls || !blueprintInventoryEls.targetDropdown || !blueprintInventoryEls.targetTrigger) {
        return;
    }
    const isOnTrigger = event.target === blueprintInventoryEls.targetTrigger;
    if ((event.key === 'Enter' || event.key === ' ') && isOnTrigger) {
        event.preventDefault();
        if (blueprintTargetDropdownOpen) {
            closeBlueprintTargetDropdown({ restoreFocus: true });
        } else {
            openBlueprintTargetDropdown();
        }
        return;
    }
    if (!blueprintTargetDropdownOpen) {
        return;
    }
    if (event.key === 'Escape') {
        event.preventDefault();
        closeBlueprintTargetDropdown({ restoreFocus: true });
        return;
    }
    const scroll = blueprintInventoryEls.targetDropdown.querySelector('.blueprint-inv-target-dropdown-scroll');
    const buttons = Array.from((scroll || blueprintInventoryEls.targetDropdown).querySelectorAll('[data-target-option="1"]'));
    if (!buttons.length) {
        return;
    }
    const currentIndex = Math.max(0, buttons.findIndex((btn) => btn.classList.contains('is-highlight')));
    const step = (dir) => {
        let idx = currentIndex;
        for (let i = 0; i < buttons.length; i += 1) {
            idx = (idx + dir + buttons.length) % buttons.length;
            const btn = buttons[idx];
            const disabled = btn.getAttribute('aria-disabled') === 'true' || btn.classList.contains('is-disabled');
            if (!disabled) {
                applyBlueprintTargetDropdownSelection(idx, buttons);
                return;
            }
        }
    };
    if (event.key === 'ArrowDown') {
        event.preventDefault();
        step(1);
        return;
    }
    if (event.key === 'ArrowUp') {
        event.preventDefault();
        step(-1);
        return;
    }
    if (event.key === 'Enter') {
        event.preventDefault();
        const active = buttons[currentIndex];
        if (!active) {
            return;
        }
        const disabled = active.getAttribute('aria-disabled') === 'true' || active.classList.contains('is-disabled');
        if (disabled) {
            return;
        }
        setBlueprintTargetById(String(active.dataset.targetId || ''));
        closeBlueprintTargetDropdown({ restoreFocus: true });
    }
}

function initBlueprintsUI() {
    if (blueprintsCloseBtn) {
        blueprintsCloseBtn.addEventListener('click', () => closeBlueprintsOverlay());
    }
    if (blueprintsOverlay) {
        blueprintsOverlay.addEventListener('click', handleBlueprintsOverlayClick);
    }
    if (blueprintsContentEl) {
        blueprintsContentEl.addEventListener('click', handleBlueprintsContentClick);
        blueprintsContentEl.addEventListener('input', handleBlueprintsContentInput);
        blueprintsContentEl.addEventListener('dragstart', handleBlueprintsDragStart);
        blueprintsContentEl.addEventListener('dragover', handleBlueprintsDragOver);
        blueprintsContentEl.addEventListener('drop', handleBlueprintsDrop);
        blueprintsContentEl.addEventListener('mouseover', (event) => {
            const cell = event.target && event.target.closest ? event.target.closest('[data-blueprint-cell]') : null;
            if (!cell || !blueprintsSelectedSetId) {
                return;
            }
            const x = Math.max(0, Math.floor(Number(cell.dataset.x) || 0));
            const y = Math.max(0, Math.floor(Number(cell.dataset.y) || 0));
            const uid = `${blueprintsSelectedSetId}:${x},${y}`;
            clearBlueprintHighlights();
            const pill = blueprintsContentEl.querySelector(`[data-blueprint-piece][data-piece-uid="${uid}"]`);
            if (pill) {
                pill.classList.add('is-highlight');
            } else if (cell && !cell.classList.contains('is-filled')) {
                const printBtn = blueprintsContentEl.querySelector('[data-blueprint-action="toggle-print"]');
                if (printBtn) {
                    printBtn.classList.add('is-highlight');
                }
            }
        });
        blueprintsContentEl.addEventListener('mouseleave', () => {
            clearBlueprintHighlights();
        });
        blueprintsContentEl.addEventListener('click', (event) => {
            const cell = event.target && event.target.closest ? event.target.closest('[data-blueprint-cell]') : null;
            if (!cell || !blueprintsSelectedSetId) {
                return;
            }
            if (blueprintPrintMode && !cell.classList.contains('is-filled')) {
                const x = Math.max(0, Math.floor(Number(cell.dataset.x) || 0));
                const y = Math.max(0, Math.floor(Number(cell.dataset.y) || 0));
                if (printBlueprintPiece(blueprintsSelectedSetId, x, y)) {
                    blueprintPrintMode = false;
                    renderBlueprintsOverlay();
                }
                return;
            }
            if (!cell.classList.contains('is-filled')) {
                return;
            }
            const x = Math.max(0, Math.floor(Number(cell.dataset.x) || 0));
            const y = Math.max(0, Math.floor(Number(cell.dataset.y) || 0));
            if (clearBlueprintCell(blueprintsSelectedSetId, x, y)) {
                renderBlueprintsOverlay();
            }
        });
    }
    if (blueprintInventoryBtn) {
        blueprintInventoryBtn.addEventListener('click', () => openBlueprintInventoryOverlay());
    }
    if (blueprintInventoryCloseBtn) {
        blueprintInventoryCloseBtn.addEventListener('click', () => closeBlueprintInventoryOverlay());
    }
    if (blueprintInventoryOverlay) {
        blueprintInventoryOverlay.addEventListener('click', handleBlueprintInventoryOverlayClick);
    }
    if (blueprintInventoryWindow) {
        blueprintInventoryWindow.addEventListener('click', handleBlueprintInventoryContentClick);
        blueprintInventoryWindow.addEventListener('change', handleBlueprintInventoryContentChange);
    } else if (blueprintInventoryContentEl) {
        blueprintInventoryContentEl.addEventListener('click', handleBlueprintInventoryContentClick);
        blueprintInventoryContentEl.addEventListener('change', handleBlueprintInventoryContentChange);
    }
    document.addEventListener('keydown', handleBlueprintsKeydown);
    document.addEventListener('mousedown', handleBlueprintTargetDropdownDocumentPointerDown, true);
    document.addEventListener('keydown', handleBlueprintTargetDropdownKeydown, true);
}

function initPerksUI() {
    if (perksInitialized) {
        return;
    }
    perksInitialized = true;
    renderPerkBuilder();
    if (moduleListEl) {
        moduleListEl.addEventListener('click', handleModuleListClick);
    }
    initRoutingResizeObserver();
    if (perksCloseBtn) {
        perksCloseBtn.addEventListener('click', () => closePerksOverlay());
    }
    if (perksOverlay) {
        perksOverlay.addEventListener('click', handlePerksOverlayClick);
        perksOverlay.addEventListener('transitionend', (event) => {
            if (event.propertyName === 'opacity' && isPerksOverlayOpen) {
                routingRefresh('perks-overlay-transition');
            }
        });
    }
    if (moduleInventoryTrigger) {
        moduleInventoryTrigger.addEventListener('click', () => openModuleInventoryOverlay());
    }
    if (moduleInventoryCloseBtn) {
        moduleInventoryCloseBtn.addEventListener('click', () => {
            closeModuleInventoryOverlay();
            openPerksOverlay();
        });
    }
    if (routingToggleBtn) {
        routingToggleBtn.addEventListener('click', () => {
            if (isDeleteModeActive) {
                setDeleteModeActive(false);
            }
            if (isRoutingArmed) {
                setRoutingArmed(false);
                return;
            }
            if (!isRoutingModeActive) {
                setRoutingModeActive(true);
            }
            setRoutingArmed(true);
        });
    }
    const boostClickRoot = perksWindow || perksOverlay;
    if (boostClickRoot) {
        boostClickRoot.addEventListener('click', (event) => {
            const btn = event.target && event.target.closest ? event.target.closest('#overclock-boost-btn') : null;
            if (!btn) {
                return;
            }
            const builder = getPerkBuilderState();
            const effects = computePerkBuilderEffects(builder.grid, PERK_MODULES, getBaseRecoilMax());
            const routingState = effects.routingState;
            if (!routingState || !routingState.trainingActive || routingState.unstable) {
                return;
            }
            if (builder.trainingSelectedModuleId !== 'overclock') {
                return;
            }
            const status = routingState.trainingTargetStatus;
            if (!status || !status.requirementMet) {
                return;
            }
            if (activateOverclockBoost(builder)) {
                renderRoutingInfoPanel();
                renderSignalXpReadout(effects);
            }
        });
    }
    if (routingCancelBtn) {
        routingCancelBtn.addEventListener('click', () => {
            clearRoutingCables({ disableMode: true });
            setRoutingArmed(false);
        });
    }
    if (routingConfirmBtn) {
        routingConfirmBtn.addEventListener('click', () => {
            setRoutingModeActive(false);
            setRoutingArmed(false);
        });
    }
    if (trainingSlotWindowEl) {
        trainingSlotWindowEl.addEventListener('wheel', handleTrainingSlotWheel, { passive: false });
        trainingSlotWindowEl.addEventListener('keydown', handleTrainingSlotKeydown);
        if (!trainingSlotWindowEl.hasAttribute('tabindex')) {
            trainingSlotWindowEl.setAttribute('tabindex', '0');
        }
    }
    if (trainingSlotListEl) {
        trainingSlotListEl.addEventListener('click', handleTrainingSlotClick);
    }
    if (deleteModeSelectAllBtn) {
        deleteModeSelectAllBtn.addEventListener('click', () => {
            if (!isDeleteModeActive) {
                return;
            }
            const builder = getPerkBuilderState();
            pendingDelete.clear();
            if (Array.isArray(builder.grid)) {
                builder.grid.forEach((entry, index) => {
                    if (entry) {
                        pendingDelete.add(index);
                    }
                });
            }
            renderPerkBuilder();
        });
    }
    if (routingCablesEl) {
        routingCablesEl.addEventListener('click', handleRoutingCableClick);
    }
    if (signalInEl) {
        signalInEl.addEventListener('click', () => handleRoutingNodeClick('in'));
        signalInEl.addEventListener('mousedown', (event) => {
            if (event.button !== 0) {
                return;
            }
            event.preventDefault();
            startRoutingDrag('in');
        });
    }
    if (signalOutEl) {
        signalOutEl.addEventListener('click', () => handleRoutingNodeClick('out'));
        signalOutEl.addEventListener('mouseenter', () => {
            if (isRoutingModeActive && isRoutingArmed && isRoutingDragActive) {
                stepRoutingDrag('out');
            }
        });
    }
    if (deleteModeToggleBtn) {
        deleteModeToggleBtn.addEventListener('click', () => {
            setDeleteModeActive(!isDeleteModeActive);
        });
    }
    if (deleteModeCancelBtn) {
        deleteModeCancelBtn.addEventListener('click', () => {
            setDeleteModeActive(false);
        });
    }
    if (deleteModeDoneBtn) {
        deleteModeDoneBtn.addEventListener('click', () => {
            applyPendingDelete();
            setDeleteModeActive(false);
        });
    }
    if (moduleInventoryOverlay) {
        moduleInventoryOverlay.addEventListener('click', handleModuleInventoryOverlayClick);
    }
    document.addEventListener('keydown', handlePerksKeydown);
    document.addEventListener('keydown', handleModuleInventoryKeydown);
}

function updateMilestoneEffects() {
    milestoneEffects = getCalibrateEffects(calibrateState);
    updateCalibrateGates();
    if (activeCurrencyType === 'calibration') {
        buildHexNetwork();
    }
}

if (typeof window !== 'undefined') {
    window.updateMilestoneEffects = updateMilestoneEffects;
}

updateMilestoneEffects();

function getLocalDateKey(date = new Date()) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
}

function getDateIndexFromKey(key) {
    if (!key || typeof key !== 'string') {
        return null;
    }
    const parts = key.split('-').map((part) => Number(part));
    if (parts.length !== 3 || parts.some((value) => !Number.isFinite(value))) {
        return null;
    }
    const [year, month, day] = parts;
    return Math.floor(Date.UTC(year, month - 1, day) / 86400000);
}

function refreshDailyStreak() {
    const todayKey = getLocalDateKey();
    const lastKey = statsState.lastPlayDate;
    const todayIndex = getDateIndexFromKey(todayKey);
    const lastIndex = getDateIndexFromKey(lastKey);
    let changed = false;
    if (todayIndex === null) {
        return false;
    }
    if (lastIndex === null) {
        statsState.dailyStreak = 1;
        statsState.lastPlayDate = todayKey;
        return true;
    }
    if (todayIndex === lastIndex) {
        return false;
    }
    if (todayIndex - lastIndex === 1) {
        statsState.dailyStreak = Math.max(1, (statsState.dailyStreak || 1) + 1);
        changed = true;
    } else {
        statsState.dailyStreak = 1;
        changed = true;
    }
    statsState.lastPlayDate = todayKey;
    return changed;
}

function getUnlockedAchievementCount() {
    return Math.max(0, Math.floor(Number(statsState.achievementsUnlocked) || 0));
}

function getUnlockedWorldCount() {
    const worlds = gameState.worldUpgrades ? Object.keys(gameState.worldUpgrades) : [];
    return Math.max(1, worlds.length || 0);
}

function syncStatsFromGameState() {
    stats.general.lifetimeCurrency = statsState.lifetimeCurrencyEarned;
    stats.general.lifetimePlaytimeMs = statsState.timePlayedMs;
    stats.general.achievementsUnlocked = getUnlockedAchievementCount();
    stats.general.dailyStreak = statsState.dailyStreak;
    stats.general.lifetimeDotsClicked = statsState.lifetimeDotsClicked;
    stats.progression.currentWorld = clampWorld(gameState.currentWorld || 1);
    stats.progression.highestWorld = Math.max(stats.progression.highestWorld || 1, stats.progression.currentWorld);
    stats.progression.worldsUnlocked = Math.max(statsState.worldsUnlocked, getUnlockedWorldCount());
    stats.xpLevels.currentLevel = Math.max(1, gameState.level || 1);
    stats.xpLevels.lifetimeXPEarned = statsState.lifetimeXPEarned;
    stats.xpLevels.highestLevel = Math.max(statsState.highestLevelReached, stats.xpLevels.currentLevel);
    statsState.achievementsUnlocked = stats.general.achievementsUnlocked;
    statsState.worldsUnlocked = stats.progression.worldsUnlocked;
    statsState.highestLevelReached = stats.xpLevels.highestLevel;
    const panelId = getCurrentPanelId();
    if (panelId === 'panel-settings' && activeSettingsSection === 'stats') {
        renderStats();
    }
}
const statsElements = {
    lifetimeCurrency: document.getElementById('statLifetimeCurrency'),
    timePlayed: document.getElementById('statTimePlayed'),
    achievementsUnlocked: document.getElementById('statAchievementsUnlocked'),
    dailyStreak: document.getElementById('statDailyStreak'),
    lifetimeDotsClicked: document.getElementById('statDotsClicked'),
    currentWorld: document.getElementById('statCurrentWorld'),
    worldsUnlocked: document.getElementById('statWorldsUnlocked'),
    currentLevel: document.getElementById('statCurrentLevel'),
    lifetimeXP: document.getElementById('statLifetimeXP'),
    highestLevel: document.getElementById('statHighestLevel'),
    itemsCrafted: document.getElementById('statItemsCrafted'),
    materialsCollected: document.getElementById('statMaterialsCollected'),
    materialsSpent: document.getElementById('statMaterialsSpent'),
    totalWagered: document.getElementById('statTotalWagered'),
    netProfitLoss: document.getElementById('statNetProfitLoss'),
    biggestWin: document.getElementById('statBiggestWin')
};

function getXpToNextLevel(level) {
    const normalizedLevel = Math.max(1, Math.floor(Number(level) || 1));
    const base = Math.pow(normalizedLevel + 1, 1.6);
    const growth = Math.pow(1.02, normalizedLevel);
    const required = Math.floor(40 * base * growth);
    return Math.max(1, required);
}

function createDefaultUpgradeState() {
    const defaults = {};
    UPGRADE_IDS.forEach((id) => {
        defaults[id] = 0;
    });
    return defaults;
}

function normalizeUpgradeMap(source) {
    const normalized = createDefaultUpgradeState();
    if (source && typeof source === 'object') {
        UPGRADE_IDS.forEach((id) => {
            normalized[id] = normalizeUpgradeLevel(id, source[id]);
        });
    }
    return normalized;
}

function syncAutobuyerUpgradeState(state = getCanonicalState()) {
    if (!state || !state.upgrades) {
        return;
    }
    const worldKey = getWorldKey(state.currentWorld || 1);
    if (!state.worldUpgrades) {
        state.worldUpgrades = {};
    }
    if (!state.worldUpgrades[worldKey]) {
        state.worldUpgrades[worldKey] = normalizeUpgradeMap(state.upgrades);
    }
    const current = Math.max(0, Math.floor(Number(state.upgrades[AUTOBUYER_UPGRADE_ID]) || 0));
    const worldLevel = Math.max(0, Math.floor(Number(state.worldUpgrades[worldKey][AUTOBUYER_UPGRADE_ID]) || 0));
    const synced = current >= 1 || worldLevel >= 1 ? 1 : 0;
    state.upgrades[AUTOBUYER_UPGRADE_ID] = synced;
    state.worldUpgrades[worldKey][AUTOBUYER_UPGRADE_ID] = synced;
}

function clampWorld(value) {
    return Math.max(1, Math.floor(Number(value) || 1));
}

function getWorldKey(value) {
    return String(clampWorld(value));
}

const gameState = {
    currency: 0,
    xp: 0,
    lifetimeXp: 0,
    lifetimeClicks: 0,
    level: 1,
    highestLevel: 1,
    xpToNext: getXpToNextLevel(1),
    upgrades: createDefaultUpgradeState(),
    calibrationUpgrades: { ...DEFAULT_CALIBRATION_UPGRADES },
    perkBuilder: createDefaultPerkBuilder(),
    currentWorld: 1,
    worldUpgrades: {},
    prestige: calibrateState,
    autobuy: null,
    ui: {
        activeOverlay: null
    },
    scanModeEnabled: false,
    researchXp: 0,
    researchLevel: 1,
    qcCredits: 0,
    fragments: { t1: 0, t2: 0, t3: 0, t4: 0, t5: 0 },
    scanUpgrades: { speedLvl: 0, tierOddsLvl: 0, multiFragLvl: 0, rareTypeChanceLvl: 0, qcYieldLvl: 0, successZoneLvl: 0 },
    blueprintUnlocks: { common: 0, rare: 0, legendary: 0, mythic: 0, scope: 0 },
    blueprintCatalogVersion: 1,
    blueprintInv: {
        chests: { qcCache: 0, archiveCase: 0, encryptedCanister: 0 },
        pieces: {},
        dust: 0,
        decode: { mythic: 0, scope: 0 },
        pity: {
            qcCache: { mythic: 0, scope: 0 },
            archiveCase: { mythic: 0, scope: 0 },
            encryptedCanister: { mythic: 0, scope: 0 }
        }
    },
    blueprintSets: {},
    blueprintTargetSetId: null
};

let currentUpgradeEffects = null;
let autobuyIntervalId = null;
let autoBuyToggleBtn = null;
let autoBuyNoteEl = null;
const autobuyState = { enabledByUpgradeId: {} };
let gameLoaded = false;
let debugStripEl = null;
let lastDebugUpdateMs = 0;

gameState.autobuy = autobuyState;
ensureScannerCraftState(gameState);
if (typeof window !== 'undefined') {
    window.calibrateState = gameState.prestige;
    window.gameState = gameState;
    window.__getCalibrationResearchGate = (nextCount) => getCalibrationResearchGate(nextCount);
}

function saveGameState() {
    if (typeof localStorage === 'undefined') {
        return;
    }
    try {
        const state = getCanonicalState();
        ensureScannerCraftState(state);
        const builder = getPerkBuilderState();
        const savedGrid = Array.isArray(builder.grid)
            ? builder.grid.slice(0, PERK_GRID_SIZE)
            : createDefaultPerkBuilder().grid.slice();
        while (savedGrid.length < PERK_GRID_SIZE) {
            savedGrid.push(null);
        }
        const savedLevels = Array.isArray(builder.moduleLevels)
            ? builder.moduleLevels.slice(0, PERK_GRID_SIZE)
            : Array.from({ length: PERK_GRID_SIZE }, () => 1);
        while (savedLevels.length < PERK_GRID_SIZE) {
            savedLevels.push(1);
        }
        const savedSignalXp = Array.isArray(builder.moduleSignalXp)
            ? builder.moduleSignalXp.slice(0, PERK_GRID_SIZE)
            : Array.from({ length: PERK_GRID_SIZE }, () => 0);
        while (savedSignalXp.length < PERK_GRID_SIZE) {
            savedSignalXp.push(0);
        }
        const routingCables = Array.isArray(builder.routingCables)
            ? builder.routingCables.map((edge) => ({ from: edge.from, to: edge.to }))
            : [];
        const payload = {
            currency: state.currency,
            xp: state.xp,
            lifetimeXp: state.lifetimeXp,
            lifetimeClicks: state.lifetimeClicks,
            level: state.level,
            highestLevel: state.highestLevel,
            xpToNext: state.xpToNext,
            upgrades: state.upgrades,
            currentWorld: state.currentWorld,
            worldUpgrades: state.worldUpgrades,
            calibrationUpgrades: { ...state.calibrationUpgrades },
            recoilBudgetLevel: getRecoilBudgetLevel(),
            recoilBudgetMult: getRecoilBudgetMult(),
            perkBuilder: {
                selectedModuleId: builder.selectedModuleId || null,
                grid: savedGrid,
                recoilMax: Math.max(1, Math.floor(Number(builder.recoilMax) || 100)),
                moduleLevels: savedLevels,
                moduleSignalXp: savedSignalXp,
                trainingSelectedModuleId: builder.trainingSelectedModuleId || null,
                routingEnabled: Boolean(builder.routingEnabled),
                routingCables,
                overclockBoostActiveUntilMs: Math.max(0, Math.floor(Number(builder.overclockBoostActiveUntilMs) || 0)),
                overclockBoostCooldownUntilMs: Math.max(0, Math.floor(Number(builder.overclockBoostCooldownUntilMs) || 0))
            },
            stats: { ...statsState },
            prestige: {
                calibrationCount: state.prestige.calibrationCount,
                calibrationPoints: state.prestige.calibrationPoints,
                worldMomentumUntilMs: state.prestige.worldMomentumUntilMs
            },
            settings: {
                useScientificNotation: settingsToggleState.scientific === 'on',
                autoAim: settingsToggleState.autoaim === 'on',
                autoBuy: settingsToggleState.autoBuy === 'on'
            },
            autobuy: {
                enabledByUpgradeId: { ...state.autobuy.enabledByUpgradeId }
            },
            scanModeEnabled: Boolean(state.scanModeEnabled),
            researchXp: Math.max(0, Number(state.researchXp) || 0),
            researchLevel: Math.max(1, Math.floor(Number(state.researchLevel) || 1)),
            qcCredits: Math.max(0, Number(state.qcCredits) || 0),
            fragments: normalizeFragments(state.fragments),
            scanUpgrades: normalizeScanUpgrades(state.scanUpgrades),
            scannerCraft: state.scannerCraft && typeof state.scannerCraft === 'object' ? state.scannerCraft : ensureScannerCraftState(state),
            runStartTimeMs: Math.max(0, Math.floor(Number(state.runStartTimeMs) || Date.now())),
            blueprints: state.blueprints ? normalizeBlueprintBackend(state.blueprints) : normalizeBlueprintBackend(null),
            blueprintUnlocks: state.blueprintUnlocks ? { ...state.blueprintUnlocks } : { common: 0, rare: 0, legendary: 0, mythic: 0, scope: 0 },
            blueprintCatalogVersion: Math.max(1, Math.floor(Number(state.blueprintCatalogVersion) || 1)),
            blueprintInv: state.blueprintInv ? {
                chests: {
                    qcCache: Math.max(0, Math.floor(Number(state.blueprintInv.chests && state.blueprintInv.chests.qcCache) || 0)),
                    archiveCase: Math.max(0, Math.floor(Number(state.blueprintInv.chests && state.blueprintInv.chests.archiveCase) || 0)),
                    encryptedCanister: Math.max(0, Math.floor(Number(state.blueprintInv.chests && state.blueprintInv.chests.encryptedCanister) || 0))
                },
                pieces: state.blueprintInv.pieces && typeof state.blueprintInv.pieces === 'object' ? state.blueprintInv.pieces : {},
                dust: Math.max(0, Number(state.blueprintInv.dust) || 0),
                decode: {
                    mythic: Math.max(0, Math.floor(Number(state.blueprintInv.decode && state.blueprintInv.decode.mythic) || 0)),
                    scope: Math.max(0, Math.floor(Number(state.blueprintInv.decode && state.blueprintInv.decode.scope) || 0))
                },
                pity: state.blueprintInv.pity && typeof state.blueprintInv.pity === 'object' ? state.blueprintInv.pity : {
                    qcCache: { mythic: 0, scope: 0 },
                    archiveCase: { mythic: 0, scope: 0 },
                    encryptedCanister: { mythic: 0, scope: 0 }
                }
            } : {
                chests: { qcCache: 0, archiveCase: 0, encryptedCanister: 0 },
                pieces: {},
                dust: 0,
                decode: { mythic: 0, scope: 0 },
                pity: {
                    qcCache: { mythic: 0, scope: 0 },
                    archiveCase: { mythic: 0, scope: 0 },
                    encryptedCanister: { mythic: 0, scope: 0 }
                }
            },
            blueprintSets: state.blueprintSets && typeof state.blueprintSets === 'object' ? state.blueprintSets : {},
            blueprintTargetSetId: state.blueprintTargetSetId || null
        };
        localStorage.setItem(SAVE_KEY, JSON.stringify(payload));
    } catch (error) {
        // eslint-disable-next-line no-console
        console.error('[SAVE] Failed to save game state', error);
    }
}

const SAVE_DEBOUNCE_MS = 1000;
const SAVE_MIN_INTERVAL_MS = 2000;
let lastSaveAtMs = 0;
let savePending = false;

function scheduleSave() {
    savePending = true;
    if (saveTimeoutId) {
        return;
    }
    const schedule = (delay) => {
        saveTimeoutId = setTimeout(() => {
            saveTimeoutId = null;
            if (!savePending) {
                return;
            }
            const now = Date.now();
            const since = now - lastSaveAtMs;
            if (since < SAVE_MIN_INTERVAL_MS) {
                schedule(Math.max(50, SAVE_MIN_INTERVAL_MS - since));
                return;
            }
            savePending = false;
            lastSaveAtMs = now;
            saveGameState();
        }, delay);
    };
    schedule(SAVE_DEBOUNCE_MS);
}

function loadGameState() {
    if (typeof localStorage === 'undefined') {
        currentUpgradeEffects = computeUpgradeEffects();
        updateMilestoneEffects();
        return;
    }
    try {
        const raw = localStorage.getItem(SAVE_KEY);
        if (!raw) {
            ensureWorldStateInitialized();
            currentUpgradeEffects = computeUpgradeEffects();
            return;
        }
        const parsed = JSON.parse(raw);
        const normalized = normalizeState(parsed);
        gameState.currency = normalized.currency;
        gameState.xp = normalized.xp;
        gameState.lifetimeXp = normalized.lifetimeXp;
        gameState.lifetimeClicks = normalized.lifetimeClicks;
        gameState.level = normalized.level;
        gameState.highestLevel = normalized.highestLevel;
        gameState.xpToNext = normalized.xpToNext;
        gameState.upgrades = normalizeUpgradeMap(normalized.upgrades);
        gameState.worldUpgrades = { ...normalized.worldUpgrades };
        gameState.currentWorld = clampWorld(normalized.currentWorld || stats.progression.currentWorld || 1);
        gameState.calibrationUpgrades = normalizeCalibrationUpgrades(normalized.calibrationUpgrades);
        gameState.perkBuilder = normalizePerkBuilder(normalized.perkBuilder);
        selectedPerkModuleId = gameState.perkBuilder.selectedModuleId;
        gameState.scanModeEnabled = Boolean(normalized.scanModeEnabled);
        gameState.researchXp = Math.max(0, Number(normalized.researchXp) || 0);
        gameState.researchLevel = Math.max(1, Math.floor(Number(normalized.researchLevel) || 1));
        gameState.qcCredits = Math.max(0, Number(normalized.qcCredits) || 0);
        gameState.fragments = normalizeFragments(normalized.fragments);
        gameState.scanUpgrades = normalizeScanUpgrades(normalized.scanUpgrades);
        gameState.scannerCraft = ensureScannerCraftState(normalized);
        gameState.runStartTimeMs = Math.max(0, Math.floor(Number(normalized.runStartTimeMs) || Date.now()));
        gameState.blueprints = normalizeBlueprintBackend(normalized.blueprints);
        gameState.blueprintUnlocks = { ...normalized.blueprintUnlocks };
        gameState.blueprintCatalogVersion = Math.max(1, Math.floor(Number(normalized.blueprintCatalogVersion) || 1));
        gameState.blueprintInv = normalized.blueprintInv;
        gameState.blueprintSets = normalized.blueprintSets;
        gameState.blueprintTargetSetId = normalized.blueprintTargetSetId;

        const activeKey = getWorldKey(gameState.currentWorld);
        if (!Object.keys(gameState.worldUpgrades).length) {
            gameState.worldUpgrades[activeKey] = normalizeUpgradeMap(gameState.upgrades);
        }
        if (!gameState.worldUpgrades[activeKey]) {
            gameState.worldUpgrades[activeKey] = createDefaultUpgradeState();
        }
        gameState.upgrades = normalizeUpgradeMap(gameState.worldUpgrades[activeKey]);
        syncAutobuyerUpgradeState(gameState);

        if (normalized.settings) {
            if (typeof normalized.settings.useScientificNotation === 'boolean') {
                pendingScientificNotationSetting = normalized.settings.useScientificNotation ? 'on' : 'off';
            }
            pendingSettingsToggleState = {
                autoaim: typeof normalized.settings.autoAim === 'boolean' ? (normalized.settings.autoAim ? 'on' : 'off') : null,
                autoBuy: typeof normalized.settings.autoBuy === 'boolean' ? (normalized.settings.autoBuy ? 'on' : 'off') : null
            };
        }
        statsState = normalizeStatsState(normalized.stats);
        applyCalibrateState(normalized.prestige);
        if (normalized.autobuy && typeof normalized.autobuy === 'object') {
            const state = getCanonicalState();
            state.autobuy.enabledByUpgradeId = normalizeAutobuyState(normalized.autobuy.enabledByUpgradeId);
        }
        ensureDefaultAutobuyToggles(gameState);
        statsState.lifetimeXPEarned = Math.max(statsState.lifetimeXPEarned, gameState.lifetimeXp || 0);
        statsState.lifetimeDotsClicked = Math.max(statsState.lifetimeDotsClicked, gameState.lifetimeClicks || 0);
        statsState.lifetimeCurrencyEarned = Math.max(statsState.lifetimeCurrencyEarned, gameState.currency || 0);
        statsState.highestLevelReached = Math.max(statsState.highestLevelReached, gameState.highestLevel || gameState.level || 1);
        statsState.worldsUnlocked = Math.max(statsState.worldsUnlocked, getUnlockedWorldCount(), clampWorld(gameState.currentWorld || 1));
        ensureWorldStateInitialized();
    } catch (error) {
        // eslint-disable-next-line no-console
        console.error('[SAVE] Failed to load game state', error);
    } finally {
        ensureWorldStateInitialized();
        currentUpgradeEffects = computeUpgradeEffects();
        updateMilestoneEffects();
        updateBlueprintUnlocksFromResearchLevel();
        updateScannerUnlocksFromProgress();
        renderPerkBuilder();
        updateScanModeToggleUI();
    }
}

function getXpProgressState() {
    const needed = Math.max(1, gameState.xpToNext || getXpToNextLevel(gameState.level));
    const ratio = Math.max(0, Math.min(gameState.xp / needed, 1));
    return { needed, ratio };
}


let lastUiXpText = '';
let lastUiLevelText = '';
let lastUiProgressValue = '';
let lastUiProgressRatio = '';
let lastUiDetailsKey = '';
let lastUiWorldText = '';

function updateGameUI() {
    perfWrap('updateGameUI', () => {
        const panelId = getCurrentPanelId();
        const { needed, ratio } = getXpProgressState();
        updateTopCurrencyBar();
        const levelText = Number.isFinite(gameState.level) ? `Lv ${formatInt(gameState.level)}` : 'Lv ?';
        const xpText = `${Number.isFinite(gameState.xp) ? formatInt(gameState.xp) : '?'} / ${Number.isFinite(needed) ? formatInt(needed) : '?'}`;
        const progressValue = ratio.toFixed(4);

        if (progressValueEl && lastUiXpText !== xpText) {
            progressValueEl.textContent = xpText;
            lastUiXpText = xpText;
        }
        if (progressTargetValueEl && lastUiLevelText !== levelText) {
            progressTargetValueEl.textContent = levelText;
            lastUiLevelText = levelText;
        }
        if (progressPillEl && lastUiProgressRatio !== progressValue) {
            progressPillEl.style.setProperty('--progress-value', progressValue);
            lastUiProgressRatio = progressValue;
        }

        syncStatsFromGameState();

        const worldNumber = clampWorld(gameState.currentWorld || stats.progression.currentWorld || 1);
        const nextWorldText = `WORLD ${formatInt(worldNumber)}`;
        if (worldPillEl && lastUiWorldText !== nextWorldText) {
            worldPillEl.textContent = nextWorldText;
            lastUiWorldText = nextWorldText;
        }

        updateDotCounterDisplay();

        if (panelId === 'panel-upgrades' && activeNodeId && (activeCurrencyType === 'currency' || activeCurrencyType === 'calibration')) {
            const detailsKey = activeCurrencyType === 'calibration'
                ? `cal|${activeNodeId}|${Math.floor(Number(gameState.prestige && gameState.prestige.calibrationPoints) || 0)}|${getCalibrationUpgradeLevel(activeNodeId)}`
                : `cur|${activeNodeId}|${buyMode}|${Math.floor(Number(gameState.currency) || 0)}|${getUpgradeLevel(activeNodeId)}`;
            if (detailsKey !== lastUiDetailsKey) {
                if (activeCurrencyType === 'calibration') {
                    renderCalibrationDetailCard(activeNodeId);
                } else {
                    renderDetailCard(activeNodeId);
                }
                lastUiDetailsKey = detailsKey;
            }
        } else {
            lastUiDetailsKey = '';
        }

        if (panelId === 'panel-upgrades' && activeCurrencyType === 'research') {
            updateResearchPanel();
        }
    });
}

function safeFormatInt(value) {
    return Number.isFinite(value) ? formatInt(value) : '?';
}

function initDebugStrip() {
    if (!DEBUG_MODE || debugStripEl || typeof document === 'undefined') {
        return;
    }
    debugStripEl = document.createElement('div');
    debugStripEl.id = 'debug-strip';
    debugStripEl.className = 'debug-strip';
    document.body.appendChild(debugStripEl);
}

function updateDebugStrip(nowMs) {
    if (!DEBUG_MODE || !debugStripEl) {
        return;
    }
    const now = Number.isFinite(nowMs) ? nowMs : performance.now();
    if (now - lastDebugUpdateMs < 200) {
        return;
    }
    lastDebugUpdateMs = now;
    const state = getCanonicalState();
    const gate = canUseAutobuyers(state);
    const prestige = state.prestige || DEFAULT_CALIBRATE_STATE;
    const calCount = safeFormatInt(prestige.calibrationCount);
    const calPoints = safeFormatInt(prestige.calibrationPoints);
    const autobuyerLevel = safeFormatInt(getAutobuyerUpgradeLevel(state));
    const coreLevel = state.calibrationUpgrades ? safeFormatInt(state.calibrationUpgrades.autobuyerCore) : '0';
    const overlayName = state.ui && state.ui.activeOverlay ? state.ui.activeOverlay : 'none';
    const selected = activeNodeId || 'none';
    const fps = Number.isFinite(orbState.lastFpsAverage) ? Math.round(orbState.lastFpsAverage) : '--';
    debugStripEl.textContent = `DBG fps=${fps} overlay=${overlayName} selected=${selected} currency=${safeFormatInt(state.currency)} level=${safeFormatInt(state.level)} cal=${calCount}/${calPoints} core=${coreLevel} autobuyerLvl=${autobuyerLevel} gate=${gate.reason ?? 'null'}`;
}

let lastAssertStateMs = 0;
let lastAssertStateSignature = '';

function assertState(nowMs) {
    if (!DEBUG_MODE) {
        return;
    }
    const now = Number.isFinite(nowMs) ? nowMs : performance.now();
    if (now - lastAssertStateMs < 1000) {
        return;
    }
    lastAssertStateMs = now;
    const state = getCanonicalState();
    const issues = [];
    if (!state || typeof state !== 'object') {
        issues.push('state missing');
    } else {
        const numericKeys = ['currency', 'xp', 'level', 'highestLevel'];
        numericKeys.forEach((key) => {
            if (!Number.isFinite(state[key])) {
                issues.push(`${key}=NaN`);
            } else if (state[key] < 0) {
                issues.push(`${key}<0`);
            }
        });
        if (!state.upgrades || typeof state.upgrades !== 'object') {
            issues.push('upgrades missing');
        }
        if (!state.calibrationUpgrades || typeof state.calibrationUpgrades !== 'object') {
            issues.push('calibrationUpgrades missing');
        }
        if (!state.autobuy || !state.autobuy.enabledByUpgradeId) {
            issues.push('autobuy map missing');
        }
        if (!state.prestige || typeof state.prestige !== 'object') {
            issues.push('prestige missing');
        }
    }
    if (!issues.length) {
        lastAssertStateSignature = '';
        return;
    }
    const signature = issues.join('|');
    if (signature === lastAssertStateSignature) {
        return;
    }
    lastAssertStateSignature = signature;
    // eslint-disable-next-line no-console
    console.error('[ASSERT] State issues:', issues);
}

function exposeDebugHelpers() {
    if (!DEBUG_MODE || typeof window === 'undefined') {
        return;
    }
    window.__state = () => getCanonicalState();
    window.__dump = () => {
        const state = getCanonicalState();
        return {
            currency: state.currency,
            xp: state.xp,
            level: state.level,
            upgrades: { ...state.upgrades },
            calibrationUpgrades: { ...state.calibrationUpgrades },
            prestige: { ...state.prestige },
            autobuy: { enabledByUpgradeId: { ...state.autobuy.enabledByUpgradeId } },
            ui: { ...state.ui },
            selectedUpgradeId: activeNodeId
        };
    };
    window.__buy = (id) => purchaseUpgrade(id);
    window.__toggleOverlay = (name) => toggleOverlay(name);
}

function checkLevelUp() {
    let required = getXpToNextLevel(gameState.level);
    let leveledUp = false;
    while (gameState.xp >= required) {
        gameState.xp -= required;
        gameState.level += 1;
        gameState.highestLevel = Math.max(gameState.highestLevel, gameState.level);
        leveledUp = true;
        required = getXpToNextLevel(gameState.level);
    }
    gameState.xpToNext = required;
    if (leveledUp) {
        statsState.highestLevelReached = Math.max(statsState.highestLevelReached, gameState.level);
        scheduleSave();
    }
}

function getCalibrateMultipliersSafe() {
    return milestoneEffects || getCalibrateEffects();
}

function awardCurrency(amount = 0, source = 'normal') {
    const delta = Number(amount) || 0;
    if (!Number.isFinite(delta) || delta === 0) {
        return 0;
    }
    let adjusted = delta;
    const shouldApplyBoost = delta > 0 && (source === 'normal' || source === 'auto');
    if (shouldApplyBoost) {
        const effects = getCalibrateEffects();
        let currencyMult = Number(effects.currencyMult) || 1;
        const now = Date.now();
        if (effects.worldMomentumMult > 1 && effects.worldMomentumUntilMs > now) {
            currencyMult *= Number(effects.worldMomentumMult) || 1;
        }
        adjusted = delta * currencyMult;
        statsState.lifetimeCurrencyEarned += adjusted;
    }
    if (adjusted > 0) {
        const bp = getActiveBlueprintEffects();
        const runMult = Number(bp.runCurrencyMult) || 1;
        adjusted *= runMult;
    }
    gameState.currency += adjusted;
    updateGameUI();
    scheduleSave();
    return adjusted;
}

function awardXP(amount = 0, source = 'normal') {
    const delta = Number(amount) || 0;
    if (!Number.isFinite(delta) || delta === 0) {
        return 0;
    }
    let adjusted = delta;
    const shouldApplyBoost = delta > 0 && (source === 'normal' || source === 'auto');
    if (shouldApplyBoost) {
        const effects = getCalibrateEffects();
        const xpMult = Number(effects.xpMult) || 1;
        adjusted = delta * xpMult;
    }
    if (adjusted > 0) {
        const bp = getActiveBlueprintEffects();
        const xpMult = Number(bp.playerXpMult) || 1;
        adjusted *= xpMult;
    }
    gameState.xp += adjusted;
    gameState.lifetimeXp += adjusted;
    statsState.lifetimeXPEarned += adjusted;
    checkLevelUp();
    updateGameUI();
    scheduleSave();
    return adjusted;
}

function awardXp(amount = 0, source = 'normal') {
    return awardXP(amount, source);
}

function handleGatherReward(rewardMult = 1) {
    awardDotRewards({ source: 'normal', rewardMult: Number(rewardMult) || 1, currencyValueMult: 1, countClick: true });
}

function softcap(x, cap, p) {
    const value = Number(x) || 0;
    if (value <= cap) {
        return value;
    }
    return cap * Math.pow(value / cap, p);
}

const UPGRADE_DEFS = {
    dotMultiplier: {
        id: 'dotMultiplier',
        name: 'Dot Multiplier',
        shortLabel: 'Dot Multiplier',
        description: 'Massively boosts per-click currency.',
        maxLevel: 500,
        cost: { base: 10, growth: 1.15, k: 1.25, knee: 100, extra: 1.62 }
    },
    dotSize: {
        id: 'dotSize',
        name: 'Dot Size',
        shortLabel: 'Dot Size',
        description: 'Slightly increases dot radius.',
        maxLevel: 10,
        cost: { base: 8, growth: 1.12, k: 0.9, knee: 160, extra: 1.25 }
    },
    dotCount: {
        id: 'dotCount',
        name: 'Dot Count',
        shortLabel: 'Dot Count',
        description: 'Adds one more dot to the blob.',
        maxLevel: 100,
        cost: { base: 50, growth: 1.18, k: 1.45, knee: 35, extra: 1.85 }
    },
    dotCooldown: {
        id: 'dotCooldown',
        name: 'Dot Cooldown',
        shortLabel: 'Dot Cooldown',
        description: 'Shortens the time before the dot becomes clickable again.',
        maxLevel: 50,
        cost: { base: 15, growth: 1.14, k: 1.1, knee: 140, extra: 1.35 }
    },
    dotSpeed: {
        id: 'dotSpeed',
        name: 'Dot Speed',
        shortLabel: 'Dot Speed',
        description: 'Reduces the wait time before a new dot spawns.',
        maxLevel: 50,
        cost: { base: 20, growth: 1.13, k: 1.0, knee: 150, extra: 1.3 }
    },
    dotLevel: {
        id: 'dotLevel',
        name: 'Dot Level',
        shortLabel: 'Dot Level',
        description: 'Increases XP gained per dot click.',
        maxLevel: 500,
        cost: { base: 25, growth: 1.16, k: 1.3, knee: 120, extra: 1.55 }
    },
    dotRange: {
        id: 'dotRange',
        name: 'Dot Range',
        shortLabel: 'Dot Range',
        description: 'Clicking a dot also clicks nearby dots.',
        maxLevel: 5,
        cost: { base: 12, growth: 1.13, k: 0.95, knee: 150, extra: 1.28 }
    },
    autobuyer: {
        id: 'autobuyer',
        name: 'Autobuyer',
        shortLabel: 'Autobuyer',
        description: 'Automatically buys upgrades over time.',
        maxLevel: 1,
        cost: { base: 250, growth: 1.5, k: 1.1, knee: 8, extra: 1.4 }
    },
    autoAim: {
        id: 'autoAim',
        name: 'Auto Aim',
        shortLabel: 'Auto Aim',
        description: 'Automatically clicks ready dots.',
        maxLevel: 10,
        cost: { base: 200, growth: 1.4, k: 1.05, knee: 10, extra: 1.3 }
    },
    autoAimValue: {
        id: 'autoAimValue',
        name: 'Auto Aim Value',
        shortLabel: 'Auto Aim Value',
        description: 'Boosts currency gained per auto-click.',
        maxLevel: 10,
        cost: { base: 150, growth: 1.35, k: 1.05, knee: 10, extra: 1.3 }
    }
};

const CALIBRATION_UPGRADE_DEFS = {
    autobuyerCore: {
        id: 'autobuyerCore',
        name: 'Autobuyer Core',
        shortLabel: 'Autobuyer Core',
        description: 'Installs an automation core that unlocks the Autobuyer upgrade in base upgrades. Enables hands-free purchasing.',
        cost: 4
    },
    autoAimCore: {
        id: 'autoAimCore',
        name: 'Auto Aim Core',
        shortLabel: 'Auto Aim Core',
        description: 'Installs an automation core that unlocks the Auto Aim upgrade in base upgrades. Enables hands-free clicking.',
        cost: 8
    },
    autoAimValueCore: {
        id: 'autoAimValueCore',
        name: 'Auto Aim Value Core',
        shortLabel: 'Auto Aim Value Core',
        description: 'Installs an automation core that unlocks the Auto Aim Value upgrade in base upgrades. Improves auto-click value.',
        cost: 7
    },
    recoilBudget: {
        id: 'recoilBudget',
        name: 'More Recoil',
        shortLabel: 'More Recoil',
        description: 'Doubles your recoil limit for Perk Modules each level.',
        requiresMilestone: 25,
        maxLevel: 20,
        cost: (nextLevel) => Math.max(1, Math.floor((2 + nextLevel * 2) * 5))
    }
};

function isUpgradeUnlocked(id) {
    if (!id) {
        return false;
    }
    const state = getCanonicalState();
    const effects = getCalibrateEffects(state.prestige || DEFAULT_CALIBRATE_STATE);
    if (id === AUTOBUYER_UPGRADE_ID) {
        return !!effects.autoBuyerUnlocked && !!(state.calibrationUpgrades && state.calibrationUpgrades.autobuyerCore >= 1);
    }
    if (id === 'autoAim') {
        return !!effects.autoAimUnlocked && !!(state.calibrationUpgrades && state.calibrationUpgrades.autoAimCore >= 1);
    }
    if (id === 'autoAimValue') {
        return !!effects.autoAimValueUnlocked && !!(state.calibrationUpgrades && state.calibrationUpgrades.autoAimValueCore >= 1);
    }
    return true;
}

function getUpgradeDefinition(id) {
    if (activeCurrencyType === 'currency') {
        return isUpgradeUnlocked(id) ? UPGRADE_DEFS[id] || null : null;
    }
    return null;
}

function getUpgradeLevelRaw(id) {
    if (!gameState.upgrades || !(id in gameState.upgrades)) {
        return 0;
    }
    return normalizeUpgradeLevel(id, gameState.upgrades[id]);
}

function getAutobuyerUpgradeLevel(state = getCanonicalState()) {
    if (!state || !state.upgrades) {
        return 0;
    }
    return normalizeUpgradeLevel(AUTOBUYER_UPGRADE_ID, state.upgrades[AUTOBUYER_UPGRADE_ID]);
}

function canUseAutobuyers(state = getCanonicalState()) {
    const prestige = state.prestige || DEFAULT_CALIBRATE_STATE;
    const calCount = Math.max(0, Math.floor(Number(prestige.calibrationCount) || 0));
    if (calCount < 3) {
        return { unlocked: false, reason: 'locked_milestone' };
    }
    if (!state.calibrationUpgrades || state.calibrationUpgrades.autobuyerCore < 1) {
        return { unlocked: false, reason: 'locked_core' };
    }
    if (getAutobuyerUpgradeLevel(state) < 1) {
        return { unlocked: false, reason: 'needs_autobuyer_upgrade' };
    }
    return { unlocked: true, reason: null };
}

function isAutobuyEnabledForUpgrade(upgradeId) {
    const state = getCanonicalState();
    return !!state.autobuy.enabledByUpgradeId[upgradeId];
}

function ensureDefaultAutobuyToggles(state = getCanonicalState()) {
    if (!state || !state.autobuy || !state.autobuy.enabledByUpgradeId) {
        return;
    }
    if (Object.keys(state.autobuy.enabledByUpgradeId).length) {
        return;
    }
    UPGRADE_IDS.forEach((id) => {
        if (id === AUTOBUYER_UPGRADE_ID) {
            return;
        }
        const def = UPGRADE_DEFS[id];
        if (!def || def.maxLevel <= 0) {
            return;
        }
        if (!isUpgradeUnlocked(id)) {
            return;
        }
        state.autobuy.enabledByUpgradeId[id] = true;
    });
}

function setAutobuyEnabledForUpgrade(upgradeId, enabled) {
    if (!upgradeId) {
        return;
    }
    const state = getCanonicalState();
    state.autobuy.enabledByUpgradeId[upgradeId] = !!enabled;
    scheduleSave();
    updateAutoBuyToggleButton();
}

function ensureAutoBuyToggleButton() {
    if (!detailsHeadEl || autoBuyToggleBtn) {
        return;
    }
    const wrapper = document.createElement('div');
    wrapper.className = 'details-head-text';
    while (detailsHeadEl.firstChild) {
        wrapper.appendChild(detailsHeadEl.firstChild);
    }
    detailsHeadEl.appendChild(wrapper);
    autoBuyToggleBtn = document.createElement('button');
    autoBuyToggleBtn.type = 'button';
    autoBuyToggleBtn.className = 'auto-buy-toggle';
    autoBuyToggleBtn.setAttribute('aria-pressed', 'false');
    autoBuyToggleBtn.addEventListener('click', () => {
        if (!activeNodeId || autoBuyToggleBtn.disabled) {
            return;
        }
        setAutobuyEnabledForUpgrade(activeNodeId, !isAutobuyEnabledForUpgrade(activeNodeId));
    });
    const autoBuyWrap = document.createElement('div');
    autoBuyWrap.className = 'auto-buy-wrap';
    autoBuyNoteEl = document.createElement('div');
    autoBuyNoteEl.className = 'auto-buy-note';
    autoBuyWrap.appendChild(autoBuyToggleBtn);
    autoBuyWrap.appendChild(autoBuyNoteEl);
    detailsHeadEl.appendChild(autoBuyWrap);
    updateAutoBuyToggleButton();
}

function updateAutoBuyToggleButton() {
    if (!autoBuyToggleBtn) {
        return;
    }
    const show = activeCurrencyType === 'currency' && !!activeNodeId && UPGRADE_IDS.includes(activeNodeId);
    autoBuyToggleBtn.style.display = show ? '' : 'none';
    if (autoBuyNoteEl) {
        autoBuyNoteEl.style.display = show ? '' : 'none';
    }
    if (!show) {
        return;
    }
    const state = getCanonicalState();
    const status = canUseAutobuyers(state);
    if (!status.unlocked) {
        autoBuyToggleBtn.disabled = true;
        autoBuyToggleBtn.classList.remove('is-on', 'is-off');
        autoBuyToggleBtn.classList.add('is-locked');
        autoBuyToggleBtn.textContent = status.reason === 'needs_autobuyer_upgrade'
            ? 'AUTO BUY: NEEDS AUTOBUYER'
            : 'AUTO BUY: LOCKED';
        autoBuyToggleBtn.setAttribute('aria-pressed', 'false');
        const reason = status.reason === 'locked_milestone'
            ? 'Requires Milestone 03.'
            : status.reason === 'locked_core'
                ? 'Requires Autobuyer Core.'
                : 'Buy Autobuyer upgrade to enable.';
        autoBuyToggleBtn.title = reason;
        if (autoBuyNoteEl) {
            autoBuyNoteEl.textContent = reason;
        }
        return;
    }
    autoBuyToggleBtn.disabled = false;
    autoBuyToggleBtn.classList.remove('is-locked');
    const enabled = isAutobuyEnabledForUpgrade(activeNodeId);
    autoBuyToggleBtn.classList.toggle('is-on', enabled);
    autoBuyToggleBtn.classList.toggle('is-off', !enabled);
    autoBuyToggleBtn.textContent = enabled ? 'AUTO BUY: ON' : 'AUTO BUY: OFF';
    autoBuyToggleBtn.setAttribute('aria-pressed', enabled ? 'true' : 'false');
    autoBuyToggleBtn.title = 'Toggle autobuy for this upgrade.';
    if (autoBuyNoteEl) {
        autoBuyNoteEl.textContent = '';
    }
}

function getAutobuyCandidate() {
    let best = null;
    let bestCost = Infinity;
    UPGRADE_IDS.forEach((id) => {
        if (!isAutobuyEnabledForUpgrade(id)) {
            return;
        }
        if (!isUpgradeUnlocked(id)) {
            return;
        }
        const def = UPGRADE_DEFS[id];
        if (!def) {
            return;
        }
        const level = getUpgradeLevel(id);
        if (level >= def.maxLevel) {
            return;
        }
        const cost = getUpgradeCost(def, level);
        if (!Number.isFinite(cost)) {
            return;
        }
        if (cost < bestCost) {
            bestCost = cost;
            best = { id, cost };
        }
    });
    return best;
}

function runAutobuyTick() {
    const state = getCanonicalState();
    if (!isToggleOn('autoBuy')) {
        return;
    }
    if (!canUseAutobuyers(state).unlocked) {
        return;
    }
    let purchases = 0;
    while (purchases < AUTOBUY_MAX_PURCHASES_PER_TICK) {
        const candidate = getAutobuyCandidate();
        if (!candidate || state.currency < candidate.cost) {
            break;
        }
        purchaseUpgrade(candidate.id, '1x', true);
        purchases += 1;
    }
    if (purchases > 0) {
        trackAutoAction(purchases);
    }
}

function startAutobuyLoop() {
    if (autobuyIntervalId) {
        return;
    }
    autobuyIntervalId = setInterval(runAutobuyTick, AUTOBUY_TICK_MS);
}

function getCalibrationUpgradeDefinition(id) {
    if (activeCurrencyType === 'calibration') {
        return CALIBRATION_UPGRADE_DEFS[id] || null;
    }
    return null;
}

function getCalibrationUpgradeLevel(id) {
    const state = getCanonicalState();
    if (!state.calibrationUpgrades || !(id in state.calibrationUpgrades)) {
        return 0;
    }
    const normalized = Math.max(0, Math.floor(Number(state.calibrationUpgrades[id]) || 0));
    const def = CALIBRATION_UPGRADE_DEFS[id];
    const maxLevel = def && Number.isFinite(def.maxLevel) ? Math.max(1, Math.floor(def.maxLevel)) : 1;
    return Math.min(normalized, maxLevel);
}

function isCalibrationUpgradePurchased(id) {
    return getCalibrationUpgradeLevel(id) >= 1;
}

function purchaseCalibrationUpgrade(id) {
    const state = getCanonicalState();
    const upgrade = CALIBRATION_UPGRADE_DEFS[id];
    if (!upgrade) {
        return false;
    }
    const calCount = Math.max(0, Math.floor(Number(state.prestige.calibrationCount) || 0));
    if (calCount < 3) {
        return false;
    }
    if (Number.isFinite(upgrade.requiresMilestone) && calCount < upgrade.requiresMilestone) {
        return false;
    }
    const currentLevel = getCalibrationUpgradeLevel(id);
    const maxLevel = upgrade && Number.isFinite(upgrade.maxLevel) ? Math.max(1, Math.floor(upgrade.maxLevel)) : 1;
    if (currentLevel >= maxLevel) {
        return false;
    }
    const nextLevel = currentLevel + 1;
    const cost = typeof upgrade.cost === 'function' ? Number(upgrade.cost(nextLevel)) : (Number(upgrade.cost) || 0);
    const points = Math.max(0, Math.floor(Number(state.prestige.calibrationPoints) || 0));
    if (cost <= 0 || points < cost) {
        return false;
    }
    state.prestige.calibrationPoints = points - cost;
    updateTopCurrencyBar();
    if (!state.calibrationUpgrades) {
        state.calibrationUpgrades = { ...DEFAULT_CALIBRATION_UPGRADES };
    }
    state.calibrationUpgrades[id] = nextLevel;
    if (id === 'autobuyerCore' || id === 'autoAimCore' || id === 'autoAimValueCore' || id === 'recoilBudget') {
        buildHexNetwork();
    }
    scheduleSave();
    if (activeCurrencyType === 'calibration') {
        renderCalibrationDetailCard(id);
    }
    updateAutoBuyToggleButton();
    return true;
}

function normalizeUpgradeLevel(id, level) {
    const normalized = Math.max(0, Math.floor(Number(level) || 0));
    const def = UPGRADE_DEFS && id ? (UPGRADE_DEFS[id] || null) : null;
    const maxLevel = def && Number.isFinite(def.maxLevel) ? Math.max(0, Math.floor(def.maxLevel)) : null;
    if (maxLevel !== null) {
        return Math.min(normalized, maxLevel);
    }
    return normalized;
}

function getUpgradeLevel(id) {
    if (!gameState.upgrades || !(id in gameState.upgrades)) {
        return 0;
    }
    return normalizeUpgradeLevel(id, gameState.upgrades[id]);
}

function ensureWorldEntry(worldId) {
    const key = getWorldKey(worldId);
    if (!gameState.worldUpgrades[key]) {
        gameState.worldUpgrades[key] = createDefaultUpgradeState();
    } else {
        const entry = gameState.worldUpgrades[key];
        UPGRADE_IDS.forEach((id) => {
            entry[id] = normalizeUpgradeLevel(id, entry[id]);
        });
    }
    return gameState.worldUpgrades[key];
}

function syncWorldUpgradesFromCurrent() {
    const key = getWorldKey(gameState.currentWorld || 1);
    gameState.worldUpgrades[key] = normalizeUpgradeMap(gameState.upgrades);
}

function applyWorldChange(newWorldNumber) {
    const targetWorld = clampWorld(newWorldNumber);
    syncWorldUpgradesFromCurrent();
    const key = getWorldKey(targetWorld);
    const entry = ensureWorldEntry(key);
    const normalizedLevels = normalizeUpgradeMap(entry);
    gameState.worldUpgrades[key] = normalizedLevels;
    gameState.currentWorld = targetWorld;
    gameState.upgrades = { ...normalizedLevels };
    syncAutobuyerUpgradeState(gameState);
    currentUpgradeEffects = computeUpgradeEffects();
    applyUpgradeEffectsToOrb();
    updateGameUI();
    if (activeNodeId) {
        renderDetailCard(activeNodeId);
    }
}

function ensureWorldStateInitialized() {
    const key = getWorldKey(gameState.currentWorld || 1);
    if (!gameState.worldUpgrades[key]) {
        gameState.worldUpgrades[key] = normalizeUpgradeMap(gameState.upgrades);
    }
    stats.progression.currentWorld = clampWorld(gameState.currentWorld || stats.progression.currentWorld || 1);
    stats.progression.highestWorld = Math.max(stats.progression.highestWorld, stats.progression.currentWorld);
    stats.progression.worldsUnlocked = Math.max(stats.progression.worldsUnlocked, stats.progression.currentWorld);
    statsState.worldsUnlocked = Math.max(statsState.worldsUnlocked, stats.progression.worldsUnlocked, getUnlockedWorldCount());
}

function getBaseCostForLevel(def, level) {
    if (!def || !def.cost) {
        return Infinity;
    }
    const { base, growth, k } = def.cost;
    return base * Math.pow(growth, level) * Math.pow(level + 1, k);
}

function getTailFactorForLevel(def, level) {
    if (!def || !def.cost) {
        return 1;
    }
    const { knee, extra } = def.cost;
    if (level <= knee) {
        return 1;
    }
    return Math.pow(extra, level - knee);
}

const AUTO_AIM_LEVEL_COSTS = [
    1e7,
    8e7,
    6.4e8,
    5.12e9,
    4.096e10,
    3.277e11,
    2.621e12,
    2.097e13,
    1.678e14,
    1.342e15
];
const AUTO_AIM_VALUE_LEVEL_COSTS = [
    1e9,
    1.2e10,
    1.44e11,
    1.728e12,
    2.0736e13,
    2.48832e14,
    2.985984e15,
    3.5831808e16,
    4.29981696e17,
    5.159780352e18
];

function getUpgradeCost(defOrId, level) {
    if (typeof defOrId === 'number') {
        const baseCost = Number(defOrId);
        if (!Number.isFinite(baseCost)) {
            return Infinity;
        }
        const upgradeId = typeof level === 'string' ? level : null;
        const shouldDiscount = !!upgradeId && UPGRADE_IDS.includes(upgradeId);
        const effects = getCalibrateEffects();
        const multiplier = shouldDiscount ? Number(effects.baseUpgradeCostMult) || 1 : 1;
        return Math.max(1, baseCost * multiplier);
    }
    const def = typeof defOrId === 'string' ? getUpgradeDefinition(defOrId) : defOrId;
    if (!def) {
        return Infinity;
    }
    if (def.id === 'autoAim') {
        const index = Math.max(0, Math.floor(Number(level) || 0));
        const baseCost = AUTO_AIM_LEVEL_COSTS[index];
        if (!Number.isFinite(baseCost)) {
            return Infinity;
        }
        return getUpgradeCost(baseCost, def.id);
    }
    if (def.id === 'autoAimValue') {
        const index = Math.max(0, Math.floor(Number(level) || 0));
        const baseCost = AUTO_AIM_VALUE_LEVEL_COSTS[index];
        if (!Number.isFinite(baseCost)) {
            return Infinity;
        }
        return getUpgradeCost(baseCost, def.id);
    }
    const baseCost = getBaseCostForLevel(def, level);
    const adjustedBase = getUpgradeCost(baseCost, def.id);
    return adjustedBase * getTailFactorForLevel(def, level);
}

if (typeof window !== 'undefined') {
    window.awardCurrency = awardCurrency;
    window.awardXP = awardXP;
    window.getUpgradeCost = getUpgradeCost;
    window.getCalibrateEffects = getCalibrateEffects;
}

function getDotMultiplierValue(level) {
    const raw = Math.pow(1.12, level);
    return softcap(raw, 1e6, 0.55);
}

function getDotCooldownMs(level) {
    const normalized = Math.max(0, Math.floor(Number(level) || 0));
    const base = 5000;
    const perLevel = 100;
    const min = 500;
    const raw = base - normalized * perLevel;
    return Math.max(min, Math.min(base, raw));
}

function getDotCountValue(level) {
    const normalized = Math.max(0, Math.floor(Number(level) || 0));
    return normalized + 1;
}

const DOT_SIZE_LINEAR_LEVELS = 10;
const DOT_SIZE_MIN_MULTIPLIER = 0.3;
const DOT_SIZE_LINEAR_SPAN = 1;
const DOT_SIZE_PER_LEVEL = DOT_SIZE_LINEAR_SPAN / DOT_SIZE_LINEAR_LEVELS;
const DOT_RESPAWN_BASE_DELAY_MS = 5000;
const DOT_RESPAWN_PER_LEVEL_MS = 100;
const DOT_RESPAWN_MIN_DELAY_MS = 250;
const AUTO_AIM_BASE_INTERVAL_MS = 2000;
const AUTO_AIM_INTERVAL_STEP_MS = 150;
const AUTO_AIM_MIN_INTERVAL_MS = 350;
const AUTO_AIM_VALUE_BONUS_PER_LEVEL = 0.15;
const AUTOBUYER_BASE_INTERVAL_MS = 4500;
const AUTOBUYER_INTERVAL_STEP_MS = 350;
const AUTOBUYER_MIN_INTERVAL_MS = 700;
const ORB_CENTER_Y_OFFSET_PX = 35
;

function getDotSizeScale(level) {
    const normalizedLevel = Math.max(0, Math.floor(Number(level) || 0));
    const levelForSize = Math.min(normalizedLevel, DOT_SIZE_LINEAR_LEVELS);
    return DOT_SIZE_MIN_MULTIPLIER + levelForSize * DOT_SIZE_PER_LEVEL;
}

function getDotRangeScale(level) {
    const base = 1 + 0.18 * Math.log10(1 + level);
    const mult = Number(getCalibrateEffects().rangeEffectMult) || 1;
    return base * mult;
}

function getDotRangeClickCount(level) {
    const normalized = Math.max(0, Math.floor(Number(level) || 0));
    if (normalized === 0) {
        return 1 + (getCalibrateEffects().chainBonus || 0);
    }
    const base = Math.max(1, Math.min(5, normalized));
    return base + (getCalibrateEffects().chainBonus || 0);
}

function getDotRangeRadius(level) {
    const normalized = Math.max(0, Math.floor(Number(level) || 0));
    return DOT_RANGE_BASE_RADIUS_PX + (normalized - 1) * DOT_RANGE_STEP_RADIUS_PX;
}

function getDotRespawnDelayMs(level) {
    const normalized = Math.max(0, Math.floor(Number(level) || 0));
    const raw = DOT_RESPAWN_BASE_DELAY_MS - normalized * DOT_RESPAWN_PER_LEVEL_MS;
    return Math.max(DOT_RESPAWN_MIN_DELAY_MS, Math.min(DOT_RESPAWN_BASE_DELAY_MS, raw));
}

function getAutoAimIntervalMs(level) {
    const normalized = Math.max(0, Math.floor(Number(level) || 0));
    if (normalized <= 0) {
        return Infinity;
    }
    const raw = AUTO_AIM_BASE_INTERVAL_MS - (normalized - 1) * AUTO_AIM_INTERVAL_STEP_MS;
    const perkSpeed = Number(getCalibrateEffects().autoAimSpeedMult) || 1;
    return Math.max(AUTO_AIM_MIN_INTERVAL_MS, raw / Math.max(0.0001, perkSpeed));
}

function getAutoAimClicksPerMinute(level) {
    const interval = getAutoAimIntervalMs(level);
    if (!Number.isFinite(interval) || interval <= 0) {
        return 0;
    }
    return Math.round(60000 / interval);
}

function getAutoAimValueBonus(level) {
    const normalized = Math.max(0, Math.floor(Number(level) || 0));
    return normalized * AUTO_AIM_VALUE_BONUS_PER_LEVEL;
}

function getAutoAimValueMultiplier(level) {
    return 1 + getAutoAimValueBonus(level);
}

function getAutoAimValuePercent(level) {
    return Math.round(getAutoAimValueBonus(level) * 100);
}

function getAutobuyerIntervalMs(level) {
    const normalized = Math.max(0, Math.floor(Number(level) || 0));
    if (normalized <= 0) {
        return Infinity;
    }
    const raw = AUTOBUYER_BASE_INTERVAL_MS - (normalized - 1) * AUTOBUYER_INTERVAL_STEP_MS;
    return Math.max(AUTOBUYER_MIN_INTERVAL_MS, raw);
}

function getAutobuyerPurchasesPerMinute(level) {
    const interval = getAutobuyerIntervalMs(level);
    if (!Number.isFinite(interval) || interval <= 0) {
        return 0;
    }
    return Math.round(60000 / interval);
}

function getXpPerClickForLevel(level) {
    const normalized = Math.max(0, Math.floor(Number(level) || 0));
    const raw = getXpPerClickRaw(level);
    return Math.floor(raw);
}

function getXpPerClickRaw(level) {
    const normalized = Math.max(0, Math.floor(Number(level) || 0));
    return Math.max(1, Math.pow(1.015, normalized));
}

function getXpPerClick() {
    return getXpPerClickForLevel(getUpgradeLevel('dotLevel'));
}

function computeUpgradeEffects() {
    const dotMultiplier = getDotMultiplierValue(getUpgradeLevel('dotMultiplier'));
    const dotCount = getDotCountValue(getUpgradeLevel('dotCount'));
    const cooldownMs = getDotCooldownMs(getUpgradeLevel('dotCooldown'));
    const dotSizeScale = getDotSizeScale(getUpgradeLevel('dotSize'));
    const dotRangeScale = getDotRangeScale(getUpgradeLevel('dotRange'));
    const respawnDelayMs = getDotRespawnDelayMs(getUpgradeLevel('dotSpeed'));
    return {
        dotMultiplier,
        dotCount,
        cooldownMs,
        dotSizeScale,
        dotRangeScale,
        respawnDelayMs
    };
}

function ensureUpgradeEffects() {
    if (!currentUpgradeEffects) {
        currentUpgradeEffects = computeUpgradeEffects();
    }
    return currentUpgradeEffects;
}

function getGainPerClick() {
    const effects = ensureUpgradeEffects();
    let gain = 1;
    gain *= effects.dotMultiplier;
    return gain;
}

function getTotalCostForLevels(def, startLevel, levelsToBuy, currencyLimit = Infinity) {
    if (!def) {
        return { totalCost: 0, levelsPurchased: 0 };
    }
    let totalCost = 0;
    let levelsPurchased = 0;
    for (let i = 0; i < levelsToBuy; i += 1) {
        const levelForCost = startLevel + i;
        if (levelForCost >= def.maxLevel) {
            break;
        }
        const cost = getUpgradeCost(def, levelForCost);
        if (!Number.isFinite(cost)) {
            break;
        }
        if (totalCost + cost > currencyLimit) {
            break;
        }
        totalCost += cost;
        levelsPurchased += 1;
    }
    return { totalCost, levelsPurchased };
}

function planPurchase(upgradeId, mode, currency = gameState.currency) {
    const def = getUpgradeDefinition(upgradeId);
    if (!def) {
        return { totalCost: 0, levelsPurchased: 0 };
    }
    const currentLevel = getUpgradeLevel(upgradeId);
    if (currentLevel >= def.maxLevel) {
        return { totalCost: 0, levelsPurchased: 0 };
    }
    const parsedMode = mode === 'Max' ? Infinity : parseInt(mode, 10) || 1;
    const desiredLevels = parsedMode === Infinity ? def.maxLevel - currentLevel : parsedMode;
    return getTotalCostForLevels(def, currentLevel, desiredLevels, currency);
}

function planPurchaseWithDef(def, upgradeId, mode, currency = gameState.currency) {
    if (!def) {
        return { totalCost: 0, levelsPurchased: 0 };
    }
    const currentLevel = getUpgradeLevel(upgradeId);
    if (currentLevel >= def.maxLevel) {
        return { totalCost: 0, levelsPurchased: 0 };
    }
    const parsedMode = mode === 'Max' ? Infinity : parseInt(mode, 10) || 1;
    const desiredLevels = parsedMode === Infinity ? def.maxLevel - currentLevel : parsedMode;
    return getTotalCostForLevels(def, currentLevel, desiredLevels, currency);
}

function purchaseUpgrade(upgradeId, overrideMode = null, ignoreCurrencyType = false) {
    if (!isUpgradeUnlocked(upgradeId)) {
        return;
    }
    const state = getCanonicalState();
    const def = ignoreCurrencyType ? (UPGRADE_DEFS[upgradeId] || null) : getUpgradeDefinition(upgradeId);
    if (!def) {
        return;
    }
    const currentLevel = getUpgradeLevel(upgradeId);
    if (currentLevel >= def.maxLevel) {
        return;
    }
    const modeToUse = overrideMode || buyMode;
    const { totalCost, levelsPurchased } = ignoreCurrencyType
        ? planPurchaseWithDef(def, upgradeId, modeToUse, state.currency)
        : planPurchase(upgradeId, modeToUse, state.currency);
    if (levelsPurchased <= 0 || totalCost <= 0 || state.currency < totalCost) {
        return;
    }
    state.currency -= totalCost;
    const nextLevel = normalizeUpgradeLevel(upgradeId, currentLevel + levelsPurchased);
    state.upgrades[upgradeId] = nextLevel;
    if (upgradeId === AUTOBUYER_UPGRADE_ID) {
        syncAutobuyerUpgradeState(state);
        ensureDefaultAutobuyToggles(state);
    }
    if (DEBUG_MODE && upgradeId === AUTOBUYER_UPGRADE_ID && state.upgrades[AUTOBUYER_UPGRADE_ID] < 1) {
        // eslint-disable-next-line no-console
        console.error('[AUTOBUYER] Purchase did not persist', {
            upgradeId,
            currentLevel,
            nextLevel,
            totalCost,
            currency: state.currency
        });
    }
    currentUpgradeEffects = computeUpgradeEffects();
    applyUpgradeEffectsToOrb();
    updateGameUI();
    syncWorldUpgradesFromCurrent();
    if (activeNodeId) {
        renderDetailCard(activeNodeId);
    }
    if (upgradeId === AUTOBUYER_UPGRADE_ID) {
        updateAutoBuyToggleButton();
    }
    scheduleSave();
}

const NUMBER_SUFFIXES_DEFAULT = [
    '', 'K', 'M', 'B', 'T', 'Qa', 'Qi', 'Sx', 'Sp', 'Oc', 'No', 'Dc', 'Ud', 'Dd', 'Td',
    'Qad', 'Qid', 'Sxd', 'Spd', 'Ocd', 'Nod', 'Vg', 'Uvg', 'Dvg', 'Tvg', 'Qavg', 'Qivg'
];

let NUMBER_SUFFIXES = [...NUMBER_SUFFIXES_DEFAULT];
let SUFFIX_DATA = null;
let suffixesLoaded = false;

function createDefaultSuffixData() {
    const defaultData = [];
    const defaultExps = [0, 3, 6, 9, 12, 15, 18, 21, 24, 27, 30, 33, 36, 39, 42, 45, 48, 51, 54, 57, 60, 63, 66, 69, 72, 75, 78];
    defaultExps.forEach((exp, index) => {
        defaultData.push({
            exp,
            group: index,
            suffix: NUMBER_SUFFIXES_DEFAULT[index] || ''
        });
    });
    return defaultData;
}

async function loadSuffixesFromJSON() {
    // Supports either:
    // 1) suffixes_only.json  -> ["", "K", "M", ...]
    // 2) suffixes.json       -> [{ exp, group, suffix, ... }, ...]
    const urlCandidates = ['../suffixes_only.json', '../data/suffixes_only.json', '../suffixes.json'];

    for (const url of urlCandidates) {
        try {
            const response = await fetch(url, { cache: 'no-store' });
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const data = await response.json();
            if (!Array.isArray(data) || data.length === 0) {
                throw new Error('Invalid JSON structure: expected non-empty array');
            }

            // Case A: suffix-only array of strings
            if (typeof data[0] === 'string') {
                const suffixes = data.map((s) => (typeof s === 'string' ? s : ''));

                NUMBER_SUFFIXES = suffixes;
                SUFFIX_DATA = null;
                suffixesLoaded = true;
                updateGameUI();
                return;
            }

            // Case B: object array with exp/group/suffix
            const validData = data.filter((item) => {
                return item && typeof item === 'object' &&
                       'exp' in item && 'group' in item && 'suffix' in item &&
                       Number.isFinite(Number(item.exp)) && Number.isFinite(Number(item.group));
            });

            if (validData.length === 0) {
                throw new Error('No valid suffix objects found');
            }

            SUFFIX_DATA = validData.sort((a, b) => Number(a.exp) - Number(b.exp));

            const suffixMap = new Map();
            SUFFIX_DATA.forEach((item) => {
                suffixMap.set(Number(item.group), item.suffix || '');
            });

            const maxGroup = Math.max(...Array.from(suffixMap.keys()));
            const suffixes = [];
            for (let i = 0; i <= maxGroup; i += 1) {
                suffixes.push(suffixMap.get(i) || '');
            }

            NUMBER_SUFFIXES = suffixes;
            suffixesLoaded = true;
            updateGameUI();
            return;
        } catch (_error) {
            // Try the next candidate silently.
        }
    }

    // Final fallback
    SUFFIX_DATA = createDefaultSuffixData();
    NUMBER_SUFFIXES = [...NUMBER_SUFFIXES_DEFAULT];
    suffixesLoaded = false;
}

function formatNumber(value, useScientific = null) {
    const num = Number(value);
    if (!Number.isFinite(num)) {
        return '0';
    }
    const floored = Math.floor(num);
    const absValue = Math.abs(floored);
    const isNegative = floored < 0;
    
    if (absValue < 1000) {
        return floored.toLocaleString('en-US');
    }
    
    if (useScientific === null) {
        useScientific = settingsToggleState.scientific === 'on';
    }
    
    if (useScientific) {
        if (absValue < 1e6) {
            return floored.toLocaleString('en-US');
        }
        const exponent = Math.floor(Math.log10(absValue));
        const powerOf10 = Math.pow(10, exponent);
        let mantissa = Math.floor(absValue / powerOf10);
        while (mantissa >= 10) {
            mantissa = Math.floor(mantissa / 10);
        }
        const normalizedMantissa = Math.max(1, Math.min(9, mantissa));
        const representation = `${normalizedMantissa}e${exponent}`;
        return isNegative ? `-${representation}` : representation;
    } else {
        const exponent = Math.floor(Math.log10(absValue));
        if (exponent < 3) {
            return floored.toLocaleString('en-US');
        }

        // Fast path: suffix-only array (suffixes_only.json) where each index = exponent/3 group
        if (!SUFFIX_DATA && Array.isArray(NUMBER_SUFFIXES)) {
            const group = Math.floor(exponent / 3);
            if (group >= 0 && group < NUMBER_SUFFIXES.length) {
                const matchExp = group * 3;
                const powerOf10 = Math.pow(10, matchExp);
                const scaled = Math.floor(absValue / powerOf10);
                if (scaled >= 1 && scaled < 1000) {
                    const suffix = NUMBER_SUFFIXES[group] || '';
                    const formatted = `${scaled}${suffix}`;
                    return isNegative ? `-${formatted}` : formatted;
                }
            }
        }
        const suffixData = SUFFIX_DATA || createDefaultSuffixData();
        let bestMatch = null;
        for (let i = suffixData.length - 1; i >= 0; i -= 1) {
            const item = suffixData[i];
            const itemExp = Number(item.exp);
            if (itemExp <= exponent) {
                bestMatch = item;
                break;
            }
        }
        if (!bestMatch) {
            const fallbackExponent = Math.floor(Math.log10(absValue));
            const powerOf10 = Math.pow(10, fallbackExponent);
            let mantissa = Math.floor(absValue / powerOf10);
            while (mantissa >= 10) {
                mantissa = Math.floor(mantissa / 10);
            }
            const normalizedMantissa = Math.max(1, Math.min(9, mantissa));
            return isNegative ? `-${normalizedMantissa}e${fallbackExponent}` : `${normalizedMantissa}e${fallbackExponent}`;
        }
        const matchExp = Number(bestMatch.exp);
        const powerOf10 = Math.pow(10, matchExp);
        const scaled = Math.floor(absValue / powerOf10);
        if (scaled < 1) {
            return floored.toLocaleString('en-US');
        }
        if (scaled >= 1000) {
            const fallbackExponent = Math.floor(Math.log10(absValue));
            const fallbackPower = Math.pow(10, fallbackExponent);
            let mantissa = Math.floor(absValue / fallbackPower);
            while (mantissa >= 10) {
                mantissa = Math.floor(mantissa / 10);
            }
            const normalizedMantissa = Math.max(1, Math.min(9, mantissa));
            return isNegative ? `-${normalizedMantissa}e${fallbackExponent}` : `${normalizedMantissa}e${fallbackExponent}`;
        }
        const suffix = bestMatch.suffix || '';
        const formatted = `${scaled}${suffix}`;
        return isNegative ? `-${formatted}` : formatted;
    }
}

function formatInt(value) {
    return formatNumber(value);
}

function formatXp(value) {
    const num = Number(value);
    if (!Number.isFinite(num)) {
        return '0';
    }
    return formatNumber(Math.floor(num));
}

function formatPercentInt(value) {
    const num = Number(value);
    if (!Number.isFinite(num)) {
        return '0%';
    }
    const rounded = Math.round(num);
    return `${rounded}%`;
}

function formatSeconds(ms) {
    const value = Number(ms);
    if (!Number.isFinite(value) || value < 0) {
        return '0.0s';
    }
    const tenths = Math.round(value / 100);
    return `${(tenths / 10).toFixed(1)}s`;
}

function getNowMs() {
    if (typeof performance !== 'undefined' && typeof performance.now === 'function') {
        return performance.now();
    }
    return Date.now();
}

const UPGRADE_GAIN_SUFFIX = {
    dotMultiplier: 'multiplier',
    dotLevel: 'XP / click',
    dotCooldown: 'ms',
    dotCount: 'dots',
    dotSize: 'size',
    dotSpeed: 's respawn delay',
    dotRange: 'range',
    autobuyer: 'buys / min',
    autoAim: 'clicks / min',
    autoAimValue: '% auto value'
};

function getUpgradeGainEffectValue(upgradeId, level) {
    switch (upgradeId) {
        case 'dotMultiplier':
            return getDotMultiplierValue(level);
        case 'dotLevel':
            return getXpPerClickForLevel(level);
        case 'dotCooldown':
            return getDotCooldownMs(level);
        case 'dotCount':
            return getDotCountValue(level);
        case 'dotSize':
            return getDotSizeScale(level);
        case 'dotSpeed':
            return getDotRespawnDelayMs(level);
        case 'dotRange':
            return getDotRangeScale(level);
        case 'autobuyer':
            return getAutobuyerPurchasesPerMinute(level);
        case 'autoAim':
            return getAutoAimClicksPerMinute(level);
        case 'autoAimValue':
            return getAutoAimValuePercent(level);
        default:
            return 0;
    }
}

function formatUpgradeGainDelta(upgradeId, delta) {
    if (!Number.isFinite(delta)) {
        return null;
    }
    const suffix = UPGRADE_GAIN_SUFFIX[upgradeId] || '';
    const sign = delta > 0 ? '+' : delta < 0 ? '-' : '';
    const magnitude = upgradeId === 'dotMultiplier'
        ? (Math.round(Math.abs(delta) * 100) / 100).toFixed(2).replace(/\.?0+$/, '')
        : formatInt(Math.abs(delta));
    const valueText = suffix ? `${magnitude} ${suffix}` : magnitude;
    return `${sign}${valueText}`.trim();
}

function getUpgradeGainLineContent(upgradeId, level) {
    const def = getUpgradeDefinition(upgradeId);
    if (!def) {
        return null;
    }
    const isDotLevel = upgradeId === 'dotLevel';
    const capped = level >= def.maxLevel;
    if (capped && !isDotLevel) {
        return null;
    }
    const currentValue = getUpgradeGainEffectValue(upgradeId, level);
    const nextLevel = capped ? level : level + 1;
    const nextValue = getUpgradeGainEffectValue(upgradeId, nextLevel);
    if (!Number.isFinite(currentValue) || !Number.isFinite(nextValue)) {
        return null;
    }
    if (upgradeId === 'dotSize') {
        const deltaPercent = Math.round((nextValue - currentValue) * 100);
        const sign = deltaPercent > 0 ? '+' : deltaPercent < 0 ? '-' : '+';
        const magnitude = formatInt(Math.abs(deltaPercent));
        return `${sign}${magnitude}% size`;
    }
    if (upgradeId === 'dotLevel') {
        const rawCurrent = getXpPerClickRaw(level);
        const rawNext = getXpPerClickRaw(nextLevel);
        const delta = Math.max(0, rawNext - rawCurrent);
        const rounded = Math.round(delta * 100) / 100;
        const shown = rounded.toFixed(2).replace(/\.?0+$/, '');
        if (capped) {
            return `+${shown} XP / click`;
        }
        return `+${shown} XP / click`;
    }
    if (upgradeId === 'dotMultiplier') {
        const delta = nextValue - currentValue;
        const rounded = Math.round(Math.abs(delta) * 100) / 100;
        const sign = delta >= 0 ? '+' : '-';
        return `${sign}${rounded.toFixed(2).replace(/\\.?0+$/, '')} multiplier`;
    }
    if (upgradeId === 'dotCooldown') {
        const deltaMs = currentValue - nextValue;
        if (deltaMs <= 0) {
            return null;
        }
        const seconds = Math.round(deltaMs / 100) / 10;
        return `-${seconds.toFixed(1)}s`;
    }
    if (upgradeId === 'dotSpeed') {
        const deltaMs = currentValue - nextValue;
        if (deltaMs <= 0) {
            return null;
        }
        const tenths = Math.round(deltaMs / 100) / 10;
        return `-${tenths.toFixed(1)}s respawn delay`;
    }
    if (upgradeId === 'dotRange') {
        const currentClickCount = getDotRangeClickCount(level);
        const nextClickCount = getDotRangeClickCount(nextLevel);
        const delta = nextClickCount - currentClickCount;
        if (capped) {
            return '+0 dot clicked';
        }
        return `+${formatInt(Math.max(0, delta))} dot clicked`;
    }
    const delta = nextValue - currentValue;
    return formatUpgradeGainDelta(upgradeId, delta);
}

function getUpgradeEffectSnapshot(upgradeId) {
    const level = getUpgradeLevel(upgradeId);
    switch (upgradeId) {
        case 'dotMultiplier': {
            const value = getDotMultiplierValue(level);
            const rounded = Math.round(value * 100) / 100;
            const shown = rounded.toFixed(2).replace(/\.?0+$/, '');
            return { value, display: `x${shown} value` };
        }
        case 'dotLevel': {
            const value = getXpPerClickRaw(level);
            const shown = value.toFixed(2).replace(/\.?0+$/, '');
            return { value, display: `+${shown} XP / click` };
        }
        case 'dotCooldown': {
            const value = getDotCooldownMs(level);
            return { value, display: `${formatSeconds(value)} to unlock click` };
        }
        case 'dotCount': {
            const count = getDotCountValue(level);
            return { value: count, display: `Dots active: ${formatInt(count)}` };
        }
        case 'dotSize': {
            const value = getDotSizeScale(level);
            const percent = Math.round(value * 100);
            return { value, display: `${formatInt(percent)}% size` };
        }
        case 'dotSpeed': {
            const value = getDotRespawnDelayMs(level);
            return { value, display: `Respawn delay: ${formatSeconds(value)}` };
        }
        case 'dotRange': {
            const clickCount = getDotRangeClickCount(level);
            return { value: clickCount, display: `Clicks ${formatInt(clickCount)} dots per click` };
        }
        case 'autobuyer': {
            const value = getAutobuyerPurchasesPerMinute(level);
            return { value, display: `${formatInt(value)} auto buys / min` };
        }
        case 'autoAim': {
            const value = getAutoAimClicksPerMinute(level);
            return { value, display: `${formatInt(value)} auto clicks / min` };
        }
        case 'autoAimValue': {
            const value = getAutoAimValuePercent(level);
            return { value, display: `+${formatInt(value)}% auto click value` };
        }
        default:
            return { value: 0, display: '' };
    }
}

const networkLayout = [
    { position: 'top', ids: ['dotMultiplier'] },
    { position: 'upper', ids: ['dotSize', 'dotCount'] },
    { position: 'lower', ids: ['dotCooldown', 'dotSpeed'] },
    { position: 'bottom', ids: ['dotLevel', 'dotRange'] },
    { ids: ['autobuyer', 'autoAim', 'autoAimValue'] }
];

const calibrationLayout = [
    { position: 'top', ids: ['autobuyerCore', 'autoAimCore', 'autoAimValueCore'] },
    { position: 'middle', ids: ['recoilBudget'] }
];

const panelDefinitions = [
    { id: 'panel-settings', name: 'Settings' },
    { id: 'panel-gather', name: REBRAND.panels.gather },
    { id: 'panel-upgrades', name: 'Upgrades' }
];
const gatherPanelIndex = panelDefinitions.findIndex((panel) => panel.id === 'panel-gather');

let nodeLookup = new Map();
const nodeButtons = new Map();
const panelTransitionClassNames = ['panel-rotate-in-left', 'panel-rotate-in-right', 'panel-rotate-out-left', 'panel-rotate-out-right'];
let activeNodeId = null;
const INITIAL_PANEL_INDEX = 1;
let currentPanelIndex = INITIAL_PANEL_INDEX;
let appInitialized = false;
let adminMenuBound = false;

function formatDuration(ms) {
    const totalSeconds = Math.max(0, Math.floor((ms || 0) / 1000));
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    const parts = [];
    if (days) {
        parts.push(`${days}d`);
    }
    if (hours) {
        parts.push(`${hours}h`);
    }
    if (minutes) {
        parts.push(`${minutes}m`);
    }
    if (!parts.length) {
        parts.push(`${seconds}s`);
    }
    return parts.slice(0, 3).join(' ');
}

function setStatText(key, value) {
    const el = statsElements[key];
    if (el) {
        el.textContent = value;
    }
}

function updateWorldPill() {
    if (!worldPillEl) {
        return;
    }
    const worldNumber = clampWorld(gameState.currentWorld || stats.progression.currentWorld || 1);
    worldPillEl.textContent = `WORLD ${formatInt(worldNumber)}`;
}

function getActiveDotCount() {
    if (Number.isFinite(orbState.activeDotCount)) {
        return Math.max(0, Math.floor(orbState.activeDotCount));
    }
    return recountActiveDots();
}

function updateDotCounterDisplay() {
    const targetDots = Math.max(1, Math.round(orbState.dotCount || 1));
    const activeDots = getActiveDotCount();
    const text = `Dots: ${formatInt(activeDots)} / ${formatInt(targetDots)}`;
    const hudText = `DOTS: ${formatInt(activeDots)} / ${formatInt(targetDots)}`;
    if (text === lastDotCounterText) {
        return;
    }
    if (dotCounterEl) {
        dotCounterEl.textContent = text;
    }
    if (hudDotBarEl) {
        hudDotBarEl.textContent = hudText;
    }
    lastDotCounterText = text;
}

function getAvailableWorlds() {
    const highest = Math.max(
        1,
        clampWorld(stats.progression.worldsUnlocked || 1),
        clampWorld(stats.progression.highestWorld || 1),
        clampWorld(gameState.currentWorld || 1)
    );
    const worlds = [];
    for (let i = 1; i <= highest; i += 1) {
        worlds.push(i);
    }
    return worlds;
}

function refreshAdminWorldOptions() {
    const selects = [adminWorldSelect, adminUpgradeWorldSelect];
    const worlds = getAvailableWorlds();
    selects.forEach((select) => {
        if (!select) {
            return;
        }
        const previous = select.value;
        select.innerHTML = '';
        worlds.forEach((world) => {
            const option = document.createElement('option');
            option.value = String(world);
            option.textContent = `World ${formatInt(world)}`;
            select.appendChild(option);
        });
        const targetValue = worlds.some((world) => String(world) === previous)
            ? previous
            : String(gameState.currentWorld || worlds[0]);
        select.value = targetValue;
    });
}

function parseAdminNumberInput(value) {
    if (typeof value !== 'string') {
        return null;
    }
    const trimmed = value.trim();
    if (!trimmed) {
        return null;
    }
    const parsed = Number(trimmed);
    if (!Number.isFinite(parsed)) {
        return null;
    }
    const floored = Math.floor(parsed);
    return floored < 0 ? 0 : floored;
}

function parseAdminFragmentInput(value) {
    if (typeof value !== 'string') {
        return null;
    }
    const trimmed = value.trim();
    if (!trimmed) {
        return null;
    }
    const match = trimmed.match(/^\s*(t[1-5])\s*(?:\/\s*(t[1-5])\s*)?(?:[:/ ]+)\s*([0-9]+)\s*$/i);
    if (!match) {
        return null;
    }
    const tier = String(match[1] || '').toLowerCase();
    const amount = parseAdminNumberInput(String(match[3] || ''));
    if (!tier || amount === null) {
        return null;
    }
    return { tier, amount };
}

function setAdminError(section, message) {
    const map = {
        currency: adminCurrencyErrorEl,
        xp: adminXPErrorEl,
        world: adminWorldErrorEl,
        upgrade: adminUpgradeErrorEl,
        reset: adminResetErrorEl,
        resetLayer: adminResetLayerErrorEl
    };
    const target = map[section];
    if (target) {
        target.textContent = message || '';
    }
}

function clearAdminError(section) {
    setAdminError(section, '');
}

function clearAllAdminErrors() {
    ['currency', 'xp', 'world', 'upgrade', 'resetLayer', 'reset'].forEach(clearAdminError);
}

function setActiveOverlay(name) {
    const state = getCanonicalState();
    if (!state.ui) {
        state.ui = { activeOverlay: null };
    }
    state.ui.activeOverlay = name || null;
}

function clearActiveOverlay(name) {
    const state = getCanonicalState();
    if (!state.ui) {
        state.ui = { activeOverlay: null };
    }
    if (!name || state.ui.activeOverlay === name) {
        state.ui.activeOverlay = null;
    }
}

function openPerksOverlay(fromOverlay = false) {
    if (!fromOverlay) {
        openOverlay('perks');
        return;
    }
    if (!perksOverlay || isPerksOverlayOpen) {
        return;
    }
    perksOverlay.classList.add('is-open');
    perksOverlay.setAttribute('aria-hidden', 'false');
    if (perksTriggerBtn) {
        perksTriggerBtn.setAttribute('aria-expanded', 'true');
    }
    isPerksOverlayOpen = true;
    renderPerkBuilder();
    routingRefresh('open-perks');
    requestAnimationFrame(() => routingRefresh('open-perks-raf2'));
    setTimeout(() => routingRefresh('open-perks-timeout'), 0);
    setTimeout(() => routingRefresh('open-perks-timeout2'), 300);
}

function openModuleInventoryOverlay(fromOverlay = false) {
    if (!fromOverlay) {
        openOverlay('moduleInventory');
        return;
    }
    if (!moduleInventoryOverlay || isModuleInventoryOpen) {
        return;
    }
    moduleInventoryOverlay.classList.add('is-open');
    moduleInventoryOverlay.setAttribute('aria-hidden', 'false');
    if (moduleInventoryTrigger) {
        moduleInventoryTrigger.setAttribute('aria-expanded', 'true');
    }
    isModuleInventoryOpen = true;
    if (!selectedInventoryModuleId && MODULE_INVENTORY_MODULES.length) {
        selectedInventoryModuleId = MODULE_INVENTORY_MODULES[0].id;
    }
    renderModuleInventory();
}

function openBlueprintsOverlay(fromOverlay = false) {
    if (!fromOverlay) {
        openOverlay('blueprints');
        return;
    }
    if (!blueprintsOverlay || isBlueprintsOverlayOpen) {
        return;
    }
    updateBlueprintUnlocksFromResearchLevel();
    ensureBlueprintEquipUi();
    blueprintsOverlay.classList.add('is-open');
    blueprintsOverlay.setAttribute('aria-hidden', 'false');
    isBlueprintsOverlayOpen = true;
    renderBlueprintsOverlay();
}

function openBlueprintInventoryOverlay(fromOverlay = false) {
    if (!fromOverlay) {
        openOverlay('blueprintInventory');
        return;
    }
    if (!blueprintInventoryOverlay || isBlueprintInventoryOverlayOpen) {
        return;
    }
    updateBlueprintUnlocksFromResearchLevel();
    blueprintInventoryOverlay.classList.add('is-open');
    blueprintInventoryOverlay.setAttribute('aria-hidden', 'false');
    isBlueprintInventoryOverlayOpen = true;
    renderBlueprintInventoryOverlay();
}

function closePerksOverlay(fromOverlay = false) {
    if (!fromOverlay) {
        closeOverlay('perks');
        return;
    }
    if (!perksOverlay || !isPerksOverlayOpen) {
        return;
    }
    perksOverlay.classList.remove('is-open');
    perksOverlay.setAttribute('aria-hidden', 'true');
    if (perksTriggerBtn) {
        perksTriggerBtn.setAttribute('aria-expanded', 'false');
    }
    setDeleteModeActive(false);
    routingStartNode = null;
    isPerksOverlayOpen = false;
}

function closeModuleInventoryOverlay(fromOverlay = false) {
    if (!fromOverlay) {
        closeOverlay('moduleInventory');
        return;
    }
    if (!moduleInventoryOverlay || !isModuleInventoryOpen) {
        return;
    }
    moduleInventoryOverlay.classList.remove('is-open');
    moduleInventoryOverlay.setAttribute('aria-hidden', 'true');
    if (moduleInventoryTrigger) {
        moduleInventoryTrigger.setAttribute('aria-expanded', 'false');
    }
    isModuleInventoryOpen = false;
}

function closeBlueprintsOverlay(fromOverlay = false) {
    if (!fromOverlay) {
        closeOverlay('blueprints');
        return;
    }
    if (isChestRevealAnimating) {
        return;
    }
    if (!blueprintsOverlay || !isBlueprintsOverlayOpen) {
        return;
    }
    blueprintsOverlay.classList.remove('is-open');
    blueprintsOverlay.setAttribute('aria-hidden', 'true');
    isBlueprintsOverlayOpen = false;
}

function closeBlueprintInventoryOverlay(fromOverlay = false) {
    if (!fromOverlay) {
        closeOverlay('blueprintInventory');
        return;
    }
    if (isChestRevealAnimating) {
        return;
    }
    if (!blueprintInventoryOverlay || !isBlueprintInventoryOverlayOpen) {
        return;
    }
    blueprintInventoryOverlay.classList.remove('is-open');
    blueprintInventoryOverlay.setAttribute('aria-hidden', 'true');
    isBlueprintInventoryOverlayOpen = false;
    blueprintOpeningState = { isOpening: false, reveal: null, openedChestType: null };
    closeBlueprintTargetDropdown({ restoreFocus: false });
}

function getOverlayHandlers() {
    return {
        currencyMenu: {
            open: () => openCurrencyMenu(true),
            close: () => closeCurrencyMenu(true)
        },
        buyModeMenu: {
            open: () => openBuyModeMenu(true),
            close: () => closeBuyModeMenu(true)
        },
        adminMenu: {
            open: () => openAdminMenu(true),
            close: () => closeAdminMenu(true)
        },
        calibrate: {
            open: () => {
                if (typeof window !== 'undefined' && window.Calibrate && typeof window.Calibrate.openOverlay === 'function') {
                    window.Calibrate.openOverlay(true);
                }
            },
            close: () => {
                if (typeof window !== 'undefined' && window.Calibrate && typeof window.Calibrate.closeOverlay === 'function') {
                    window.Calibrate.closeOverlay(true);
                }
            }
        },
        perks: {
            open: () => openPerksOverlay(true),
            close: () => closePerksOverlay(true)
        },
        moduleInventory: {
            open: () => openModuleInventoryOverlay(true),
            close: () => closeModuleInventoryOverlay(true)
        },
        blueprints: {
            open: () => openBlueprintsOverlay(true),
            close: () => closeBlueprintsOverlay(true)
        },
        blueprintInventory: {
            open: () => openBlueprintInventoryOverlay(true),
            close: () => closeBlueprintInventoryOverlay(true)
        }
    };
}

function openOverlay(name) {
    perfWrap(`overlay open:${name}`, () => {
        const state = getCanonicalState();
        const handlers = getOverlayHandlers();
        const handler = handlers[name];
        if (!handler) {
            return;
        }
        if (state.ui && state.ui.activeOverlay && state.ui.activeOverlay !== name) {
            const current = state.ui.activeOverlay;
            if (handlers[current]) {
                handlers[current].close();
            }
        }
        handler.open();
        setActiveOverlay(name);
    });
}

function closeOverlay(name = null) {
    perfWrap(`overlay close:${name || ''}`, () => {
        const state = getCanonicalState();
        const target = name || (state.ui ? state.ui.activeOverlay : null);
        if (!target) {
            return;
        }
        const handlers = getOverlayHandlers();
        if (handlers[target]) {
            handlers[target].close();
        }
        clearActiveOverlay(target);
    });
}

function toggleOverlay(name) {
    const state = getCanonicalState();
    if (state.ui && state.ui.activeOverlay === name) {
        closeOverlay(name);
    } else {
        openOverlay(name);
    }
}

if (typeof window !== 'undefined') {
    window.openOverlay = openOverlay;
    window.closeOverlay = closeOverlay;
    window.__setOverlayState = setActiveOverlay;
    window.__clearOverlayState = clearActiveOverlay;
}

function openAdminMenu(fromOverlay = false) {
    if (!fromOverlay) {
        openOverlay('adminMenu');
        return;
    }
    if (isAdminMenuOpen || !adminMenuEl) {
        return;
    }
    adminMenuEl.classList.add('is-open');
    adminMenuEl.setAttribute('aria-hidden', 'false');
    if (adminButton) {
        adminButton.setAttribute('aria-pressed', 'true');
        adminButton.setAttribute('aria-label', 'Close admin menu');
    }
    isAdminMenuOpen = true;
    requestAnimationFrame(() => {
        adminMenuEl.scrollTop = 0;
    });
}

function closeAdminMenu(fromOverlay = false) {
    if (!fromOverlay) {
        closeOverlay('adminMenu');
        return;
    }
    if (!isAdminMenuOpen || !adminMenuEl) {
        return;
    }
    adminMenuEl.classList.remove('is-open');
    adminMenuEl.setAttribute('aria-hidden', 'true');
    if (adminButton) {
        adminButton.setAttribute('aria-pressed', 'false');
        adminButton.setAttribute('aria-label', 'Open admin menu');
    }
    isAdminMenuOpen = false;
}

function toggleAdminMenu() {
    toggleOverlay('adminMenu');
}

function handleAdminDocumentClick(event) {
    if (!isAdminMenuOpen) {
        return;
    }
    if (adminMenuEl && event.target instanceof Node && adminMenuEl.contains(event.target)) {
        return;
    }
    if (adminButton && event.target instanceof Node && adminButton.contains(event.target)) {
        return;
    }
    closeAdminMenu();
}

function handleAdminKeydown(event) {
    if (!event) {
        return;
    }
    if (event.key === 'Escape' && isAdminMenuOpen) {
        closeAdminMenu();
        if (adminButton) {
            adminButton.focus();
        }
    }
}

function applyCurrency() {
    if (!gameState) {
        return;
    }
    const target = adminCurrencySelect ? adminCurrencySelect.value : 'currency';
    if (target === 'currency') {
        const amount = parseAdminNumberInput(adminCurrencyInput ? adminCurrencyInput.value : '');
        if (amount === null) {
            setAdminError('currency', 'Enter a valid number.');
            return;
        }
        gameState.currency = amount;
    } else if (target === 'qcCredits') {
        const amount = parseAdminNumberInput(adminCurrencyInput ? adminCurrencyInput.value : '');
        if (amount === null) {
            setAdminError('currency', 'Enter a valid number.');
            return;
        }
        gameState.qcCredits = Math.max(0, Math.floor(amount));
        updateResearchPanel();
        updateTopCurrencyBar();
    } else if (target === 'calibrationPoints') {
        const amount = parseAdminNumberInput(adminCurrencyInput ? adminCurrencyInput.value : '');
        if (amount === null) {
            setAdminError('currency', 'Enter a valid number.');
            return;
        }
        const state = getCanonicalState();
        state.prestige.calibrationPoints = Math.max(0, Math.floor(amount));
        gameState.prestige.calibrationPoints = state.prestige.calibrationPoints;
        updateMilestoneEffects();
        if (activeCurrencyType === 'calibration' && activeNodeId) {
            renderCalibrationDetailCard(activeNodeId);
        }
        updateTopCurrencyBar();
    } else if (target === 'fragments') {
        const parsed = parseAdminFragmentInput(adminCurrencyInput ? adminCurrencyInput.value : '');
        if (!parsed) {
            setAdminError('currency', 'Enter like: T1 64 or t3/1200');
            return;
        }
        if (!gameState.fragments || typeof gameState.fragments !== 'object') {
            gameState.fragments = normalizeFragments(null);
        }
        gameState.fragments[parsed.tier] = Math.max(0, Math.floor(Number(parsed.amount) || 0));
        updateResearchPanel();
        updateTopCurrencyBar();
    } else {
        setAdminError('currency', 'Unsupported currency type.');
        return;
    }
    clearAdminError('currency');
    updateGameUI();
    scheduleSave();
    pushUiToast('Applied!');
}

function applyXP() {
    const target = adminXpTargetSelect ? adminXpTargetSelect.value : 'xp';
    const value = parseAdminNumberInput(adminXPInput ? adminXPInput.value : '');
    if (value === null) {
        setAdminError('xp', 'Enter a valid XP value.');
        return;
    }
    if (target === 'researchLevel') {
        gameState.researchLevel = Math.max(1, Math.floor(value));
        gameState.researchXp = Math.max(0, Number(gameState.researchXp) || 0);
        updateBlueprintUnlocksFromResearchLevel();
        updateScannerUnlocksFromProgress();
        updateResearchPanel();
        updateMilestoneEffects();
        if (activeCurrencyType === 'calibration' && activeNodeId) {
            renderCalibrationDetailCard(activeNodeId);
        }
        updateTopCurrencyBar();
    } else {
        const nextLevel = Math.max(1, Math.floor(value));
        gameState.level = nextLevel;
        gameState.highestLevel = Math.max(gameState.highestLevel || 1, nextLevel);
        gameState.xp = 0;
        gameState.xpToNext = getXpToNextLevel(nextLevel);
        statsState.highestLevelReached = Math.max(statsState.highestLevelReached, nextLevel);
    }
    clearAdminError('xp');
    updateGameUI();
    scheduleSave();
    pushUiToast('Applied!');
}

function applyWorld() {
    if (!adminWorldSelect) {
        return;
    }
    const selected = clampWorld(adminWorldSelect.value);
    if (selected === gameState.currentWorld) {
        clearAdminError('world');
        return;
    }
    setWorld(selected);
    clearAdminError('world');
    pushUiToast('Applied!');
}

function applyUpgradeLevel() {
    if (!adminUpgradeSelect) {
        return;
    }
    const selectedWorld = adminUpgradeWorldSelect ? clampWorld(adminUpgradeWorldSelect.value) : clampWorld(gameState.currentWorld);
    const upgradeId = adminUpgradeSelect.value;
    const inputValue = adminUpgradeLevelInput ? adminUpgradeLevelInput.value : '';
    const rawText = String(inputValue || '').trim();
    const wantsMax = rawText.toLowerCase() === 'max';
    const parsedLevel = wantsMax ? 0 : parseAdminNumberInput(rawText);
    if (!wantsMax && parsedLevel === null) {
        setAdminError('upgrade', 'Enter a valid level (or MAX).');
        return;
    }
    if (upgradeId && upgradeId.startsWith('cal:')) {
        const calId = upgradeId.slice(4);
        const def = getCalibrationUpgradeDefinition(calId);
        if (!def) {
            setAdminError('upgrade', 'Select a valid calibration upgrade.');
            return;
        }
        const maxLevel = Number.isFinite(def.maxLevel) ? Math.max(0, Math.floor(def.maxLevel)) : 1;
        const nextLevel = wantsMax ? maxLevel : Math.min(Math.max(0, Math.floor(parsedLevel)), maxLevel);
        if (!gameState.calibrationUpgrades || typeof gameState.calibrationUpgrades !== 'object') {
            gameState.calibrationUpgrades = { ...DEFAULT_CALIBRATION_UPGRADES };
        }
        gameState.calibrationUpgrades[calId] = nextLevel;
        updateMilestoneEffects();
        buildHexNetwork();
        if (activeCurrencyType === 'calibration' && activeNodeId) {
            renderCalibrationDetailCard(activeNodeId);
        } else if (activeNodeId) {
            renderDetailCard(activeNodeId);
        }
        updateTopCurrencyBar();
        clearAdminError('upgrade');
        updateGameUI();
        scheduleSave();
        pushUiToast('Applied!');
        return;
    }

    const def = UPGRADE_DEFS[upgradeId] || null;
    if (!def) {
        setAdminError('upgrade', 'Select a valid upgrade.');
        return;
    }
    const maxLevel = Number.isFinite(def.maxLevel) ? Math.max(0, Math.floor(def.maxLevel)) : 0;
    const nextLevel = wantsMax ? maxLevel : Math.min(Math.max(0, Math.floor(parsedLevel)), maxLevel);
    const worldKey = getWorldKey(selectedWorld);
    const worldEntry = ensureWorldEntry(worldKey);
    worldEntry[upgradeId] = nextLevel;
    const selectedMatchesCurrent = clampWorld(gameState.currentWorld) === clampWorld(selectedWorld);
    if (selectedMatchesCurrent) {
        gameState.upgrades[upgradeId] = nextLevel;
        currentUpgradeEffects = computeUpgradeEffects();
        applyUpgradeEffectsToOrb();
        updateGameUI();
        syncWorldUpgradesFromCurrent();
    }
    gameState.worldUpgrades[worldKey] = worldEntry;
    if (activeNodeId) {
        renderDetailCard(activeNodeId);
    }
    clearAdminError('upgrade');
    scheduleSave();
    pushUiToast('Applied!');
}

function applyResetLayerLevel() {
    if (!adminResetLayerSelect || !adminResetLayerLevelInput) {
        return;
    }
    const layer = adminResetLayerSelect.value;
    if (layer !== 'calibrate') {
        setAdminError('resetLayer', 'Select a valid reset layer.');
        return;
    }
    const parsedLevel = parseAdminNumberInput(adminResetLayerLevelInput.value);
    if (parsedLevel === null) {
        setAdminError('resetLayer', 'Enter a valid level.');
        return;
    }
    const state = getCanonicalState();
    state.prestige.calibrationCount = Math.max(0, parsedLevel);
    state.prestige.calibrationPoints = Math.max(0, parsedLevel);
    updateMilestoneEffects();
    if (activeCurrencyType === 'calibration' && activeNodeId) {
        renderCalibrationDetailCard(activeNodeId);
    } else if (activeNodeId) {
        renderDetailCard(activeNodeId);
    }
    updateAutoBuyToggleButton();
    clearAdminError('resetLayer');
    scheduleSave();
    pushUiToast('Applied!');
}

function resetGameToDefaults() {
    // Close any open overlays/menus so UI doesn't hold stale state after a hard reset.
    try { closeOverlay('currencyMenu'); } catch (_) {}
    try { closeOverlay('buyModeMenu'); } catch (_) {}
    try { closeOverlay('perks'); } catch (_) {}
    try { closeOverlay('moduleInventory'); } catch (_) {}
    try { closeOverlay('blueprints'); } catch (_) {}
    try { closeOverlay('blueprintInventory'); } catch (_) {}
    try { closeBlueprintEquipOverlay(); } catch (_) {}
    try { closeScannerInstallDropdown(); } catch (_) {}
    try { closeScannerOverlay(); } catch (_) {}
    try { closeBpChestRevealOverlay(); } catch (_) {}
    isChestRevealAnimating = false;
    isBlueprintEquipOverlayOpen = false;
    isScannerOverlayOpen = false;
    scannerUiEls = null;

    cancelActiveScan();
    chargedClicksRemaining = 0;
    overloadPenaltyUntilMs = 0;

    const defaultWorldValue = clampWorld(1);
    const defaultWorldKey = getWorldKey(defaultWorldValue);
    const defaultUpgrades = createDefaultUpgradeState();
    if (gameState.autobuy && gameState.autobuy.enabledByUpgradeId) {
        gameState.autobuy.enabledByUpgradeId = {};
    }
    if (gameState.ui) {
        gameState.ui.activeOverlay = null;
    }
    gameState.currency = 0;
    gameState.xp = 0;
    gameState.lifetimeXp = 0;
    gameState.lifetimeClicks = 0;
    gameState.level = 1;
    gameState.highestLevel = 1;
    gameState.xpToNext = getXpToNextLevel(1);
    gameState.currentWorld = defaultWorldValue;
    gameState.calibrationUpgrades = { ...DEFAULT_CALIBRATION_UPGRADES };
    gameState.perkBuilder = createDefaultPerkBuilder();
    gameState.recoilBudgetLevel = 0;
    gameState.recoilBudgetMult = 1;
    gameState.runStartTimeMs = Date.now();

    gameState.scanModeEnabled = false;
    gameState.researchXp = 0;
    gameState.researchLevel = 1;
    gameState.qcCredits = 0;
    gameState.fragments = { t1: 0, t2: 0, t3: 0, t4: 0, t5: 0 };
    gameState.scanUpgrades = { speedLvl: 0, tierOddsLvl: 0, multiFragLvl: 0, rareTypeChanceLvl: 0, qcYieldLvl: 0, successZoneLvl: 0 };
    gameState.scannerCraft = null;
    ensureScannerCraftState(gameState);

    gameState.blueprints = normalizeBlueprintBackend(null);
    gameState.blueprintUnlocks = { common: 0, rare: 0, legendary: 0, mythic: 0, scope: 0 };
    gameState.blueprintCatalogVersion = 1;
    gameState.blueprintInv = {
        chests: { qcCache: 0, archiveCase: 0, encryptedCanister: 0 },
        pieces: {},
        dust: 0,
        decode: { mythic: 0, scope: 0 },
        pity: {
            qcCache: { mythic: 0, scope: 0 },
            archiveCase: { mythic: 0, scope: 0 },
            encryptedCanister: { mythic: 0, scope: 0 }
        }
    };
    gameState.blueprintSets = {};
    gameState.blueprintTargetSetId = null;
    blueprintInventorySelectedChest = 'qcCache';
    blueprintTargetDropdownOpen = false;
    blueprintPrintMode = false;
    blueprintOpeningState = { isOpening: false, reveal: null, openedChestType: null };
    gameState.worldUpgrades = {
        [defaultWorldKey]: defaultUpgrades
    };
    gameState.upgrades = defaultUpgrades;
    syncAutobuyerUpgradeState(gameState);
    currentUpgradeEffects = null;
    resetStatsToDefaults();
    resetStatsStateToDefaults();
    resetCalibrateStateToDefaults();
    updateMilestoneEffects();
    resetSettingsTogglesToDefault();
    updateBuyModeControls('1x');
    resetOrbState();
    ensureWorldEntry(defaultWorldValue);
    syncWorldUpgradesFromCurrent();
    const normalizedEntry = gameState.worldUpgrades[defaultWorldKey];
    if (normalizedEntry) {
        gameState.upgrades = normalizedEntry;
    }
    currentUpgradeEffects = computeUpgradeEffects();
    applyUpgradeEffectsToOrb();
    updateGameUI();
    updateWorldPill();
    updateResearchPanel();
    updateBlueprintUnlocksFromResearchLevel();
    updateScannerUnlocksFromProgress();
    refreshAdminWorldOptions();
    if (activeNodeId) {
        renderDetailCard(activeNodeId);
    }
    clearAllAdminErrors();
    localStorage.removeItem(SAVE_KEY);
    saveGameState();
}

function resetRunStateForCalibrate() {
    gameState.runStartTimeMs = Date.now();
    const defaultWorldValue = clampWorld(1);
    const defaultWorldKey = getWorldKey(defaultWorldValue);
    const preservedCalibrationUpgrades = gameState.calibrationUpgrades
        ? { ...gameState.calibrationUpgrades }
        : { ...DEFAULT_CALIBRATION_UPGRADES };
    const preservedCalibratedMainUpgrades = {
        [AUTOBUYER_UPGRADE_ID]: gameState.upgrades ? gameState.upgrades[AUTOBUYER_UPGRADE_ID] : 0,
        autoAim: gameState.upgrades ? gameState.upgrades.autoAim : 0,
        autoAimValue: gameState.upgrades ? gameState.upgrades.autoAimValue : 0
    };
    const defaultUpgrades = createDefaultUpgradeState();
    const keepCurrencyFraction = getCalibrateEffects().keepCurrencyFractionOnCalibrate || 0;
    const carryoverCurrency = keepCurrencyFraction > 0 ? Math.max(0, gameState.currency * keepCurrencyFraction) : 0;
    gameState.currency = 0;
    gameState.xp = 0;
    const calibrationCount = Math.max(0, Math.floor(Number(getCanonicalState().prestige.calibrationCount) || 0));
    const startLevel = Math.max(1, 1 + calibrationCount);
    gameState.level = startLevel;
    gameState.highestLevel = startLevel;
    gameState.xpToNext = getXpToNextLevel(startLevel);
    gameState.currentWorld = defaultWorldValue;
    gameState.calibrationUpgrades = preservedCalibrationUpgrades;
    Object.keys(preservedCalibratedMainUpgrades).forEach((id) => {
        defaultUpgrades[id] = normalizeUpgradeLevel(id, preservedCalibratedMainUpgrades[id]);
    });
    gameState.worldUpgrades = {
        [defaultWorldKey]: defaultUpgrades
    };
    gameState.upgrades = defaultUpgrades;
    syncAutobuyerUpgradeState(gameState);
    currentUpgradeEffects = computeUpgradeEffects();
    stats.progression.currentWorld = defaultWorldValue;
    stats.progression.highestWorld = defaultWorldValue;
    stats.progression.worldsUnlocked = defaultWorldValue;
    statsState.worldsUnlocked = defaultWorldValue;
    statsState.highestLevelReached = Math.max(statsState.highestLevelReached || 1, startLevel);
    resetOrbState();
    ensureWorldEntry(defaultWorldValue);
    syncWorldUpgradesFromCurrent();
    applyUpgradeEffectsToOrb();
    updateGameUI();
    updateWorldPill();
    if (carryoverCurrency > 0) {
        gameState.currency = carryoverCurrency;
        updateGameUI();
    }
    refreshAdminWorldOptions();
    if (activeNodeId) {
        renderDetailCard(activeNodeId);
    }
    scheduleSave();
}

if (typeof window !== 'undefined') {
    window.performCalibrateReset = resetRunStateForCalibrate;
    window.__getActiveBlueprintEffects = () => getActiveBlueprintEffects();
}

function handleResetEverything() {
    const message = 'This will erase ALL progress (currency, XP, worlds, upgrades, stats, settings). This cannot be undone. Continue?';
    if (!window.confirm(message)) {
        return;
    }
    resetGameToDefaults();
    closeAdminMenu();
}

function initAdminMenu() {
    if (adminMenuBound) {
        return;
    }
    if (adminButton) {
        adminButton.addEventListener('click', toggleAdminMenu);
    }
    if (adminCurrencySelect) {
        adminCurrencySelect.innerHTML = '';
        CURRENCY_OPTIONS.forEach((option) => {
            const optionEl = document.createElement('option');
            optionEl.value = option.id;
            optionEl.textContent = option.label;
            adminCurrencySelect.appendChild(optionEl);
        });
    }
    refreshAdminWorldOptions();
    if (adminWorldSelect) {
        adminWorldSelect.value = String(gameState.currentWorld || 1);
    }
    if (adminUpgradeWorldSelect) {
        adminUpgradeWorldSelect.value = String(gameState.currentWorld || 1);
    }
    if (adminCurrencyApplyBtn) {
        adminCurrencyApplyBtn.addEventListener('click', applyCurrency);
    }
    if (adminXPApplyBtn) {
        adminXPApplyBtn.addEventListener('click', applyXP);
    }
    if (adminWorldApplyBtn) {
        adminWorldApplyBtn.addEventListener('click', applyWorld);
    }
    if (adminUpgradeApplyBtn) {
        adminUpgradeApplyBtn.addEventListener('click', applyUpgradeLevel);
    }
    if (adminResetLayerApplyBtn) {
        adminResetLayerApplyBtn.addEventListener('click', applyResetLayerLevel);
    }
    if (adminResetBtn) {
        adminResetBtn.addEventListener('click', handleResetEverything);
    }
    adminMenuBound = true;
}

function computeMostUsedBuyMode() {
    const usage = stats.automation.buyModeUsage || {};
    const modes = ['1x', '10x', '100x', 'Max'];
    let topMode = stats.automation.mostUsedBuyMode || modes[0];
    let topCount = -Infinity;
    modes.forEach((mode) => {
        const count = usage[mode] || 0;
        if (count > topCount) {
            topCount = count;
            topMode = mode;
        }
    });
    return topMode;
}

function renderStats() {
    setStatText('lifetimeCurrency', formatInt(stats.general.lifetimeCurrency));
    setStatText('timePlayed', formatDuration(stats.general.lifetimePlaytimeMs));
    setStatText('achievementsUnlocked', formatInt(stats.general.achievementsUnlocked));
    setStatText('dailyStreak', formatInt(stats.general.dailyStreak));
    setStatText('lifetimeDotsClicked', formatInt(stats.general.lifetimeDotsClicked));

    setStatText('currentWorld', formatInt(stats.progression.currentWorld));
    setStatText('worldsUnlocked', formatInt(stats.progression.worldsUnlocked));

    setStatText('currentLevel', formatInt(stats.xpLevels.currentLevel));
    setStatText('lifetimeXP', formatInt(stats.xpLevels.lifetimeXPEarned));
    setStatText('highestLevel', formatInt(stats.xpLevels.highestLevel));

    setStatText('itemsCrafted', formatInt(stats.crafting.lifetimeItemsCrafted));
    setStatText('materialsCollected', formatInt(stats.crafting.lifetimeMaterialsCollected));
    setStatText('materialsSpent', formatInt(stats.crafting.lifetimeMaterialsSpent));

    setStatText('totalWagered', formatInt(stats.gambling.totalWagered));
    setStatText('netProfitLoss', formatInt(stats.gambling.netProfitLoss));
    setStatText('biggestWin', formatInt(stats.gambling.biggestWin));
}

function trackXPEarned(amount = 0) {
    const delta = Number(amount) || 0;
    statsState.lifetimeXPEarned += delta;
    gameState.lifetimeXp += delta;
    syncStatsFromGameState();
}

function trackLevelUp(newLevel) {
    const nextLevel = Number(newLevel);
    if (!Number.isFinite(nextLevel)) {
        return;
    }
    stats.xpLevels.currentLevel = nextLevel;
    stats.xpLevels.highestLevel = Math.max(stats.xpLevels.highestLevel, nextLevel);
    statsState.highestLevelReached = Math.max(statsState.highestLevelReached, stats.xpLevels.highestLevel);
    syncStatsFromGameState();
}

function trackItemCrafted(n = 1) {
    const delta = Math.max(0, Number(n) || 0);
    stats.crafting.lifetimeItemsCrafted += delta;
    renderStats();
}

function setWorld(newWorldNumber) {
    const nextWorld = clampWorld(newWorldNumber);
    if (nextWorld === gameState.currentWorld) {
        return;
    }
    applyWorldChange(nextWorld);
    const calibrateEffects = getCalibrateEffects();
    if (calibrateEffects.worldMomentumMult > 1) {
        calibrateState.worldMomentumUntilMs = Date.now() + 30000;
        updateMilestoneEffects();
    }
    const previousWorld = stats.progression.currentWorld;
    stats.progression.currentWorld = nextWorld;
    stats.progression.highestWorld = Math.max(stats.progression.highestWorld, nextWorld);
    if (nextWorld > stats.progression.worldsUnlocked) {
        stats.progression.worldsUnlocked = nextWorld;
    }
    statsState.worldsUnlocked = Math.max(statsState.worldsUnlocked, getUnlockedWorldCount(), nextWorld);
    refreshAdminWorldOptions();
    renderStats();
    scheduleSave();
}

function trackAutomationEnabled(msDelta = 0) {
    const delta = Math.max(0, Number(msDelta) || 0);
    stats.automation.automationEnabledMs += delta;
    renderStats();
}

function trackAutoAction(n = 1) {
    const delta = Math.max(0, Number(n) || 0);
    stats.automation.autoActionsPerformed += delta;
    renderStats();
}

function trackMaterialsCollected(amount = 0) {
    const delta = Math.max(0, Number(amount) || 0);
    stats.crafting.lifetimeMaterialsCollected += delta;
    renderStats();
}

function trackMaterialsSpent(amount = 0) {
    const delta = Math.max(0, Number(amount) || 0);
    stats.crafting.lifetimeMaterialsSpent += delta;
    renderStats();
}

function trackGamble(wagerAmount = 0, profitLossAmount = 0, winAmount = 0) {
    stats.gambling.totalWagered += Number(wagerAmount) || 0;
    stats.gambling.netProfitLoss += Number(profitLossAmount) || 0;
    const winValue = Number(winAmount) || 0;
    stats.gambling.biggestWin = Math.max(stats.gambling.biggestWin, winValue);
    renderStats();
}

function trackBuyModeUsed(mode) {
    const normalized = ['1x', '10x', '100x', 'Max'].includes(mode) ? mode : '1x';
    stats.automation.buyModeUsage[normalized] = (stats.automation.buyModeUsage[normalized] || 0) + 1;
    stats.automation.mostUsedBuyMode = computeMostUsedBuyMode();
    renderStats();
}

panelDefinitions.forEach((panelDef) => {
    const panelEl = document.getElementById(panelDef.id);
    if (panelEl) {
        panelEl.addEventListener('transitionend', handlePanelTransitionEnd);
    }
});

function buildHexNetwork() {
    if (!hexGrid) {
        return;
    }

    hexGrid.innerHTML = '';
    if (networkPillSlot) {
        networkPillSlot.innerHTML = '';
    }
    nodeButtons.clear();
    nodeLookup = new Map();
    activeNodeId = null;

    if (activeCurrencyType === 'calibration') {
        const calCount = Math.max(0, Math.floor(Number(getCanonicalState().prestige.calibrationCount) || 0));
        if (calCount < 3) {
            const placeholder = document.createElement('div');
            placeholder.className = 'calibration-placeholder';
            placeholder.textContent = 'Requires 3 Shifts Completed to unlock service upgrades.';
            hexGrid.appendChild(placeholder);
            if (detailsStage) {
                detailsStage.innerHTML = '<div class="details-placeholder"><p class="placeholder-title">Service upgrades are locked until 3 shifts.</p></div>';
            }
            return;
        }
        const upgradeNodes = Object.values(CALIBRATION_UPGRADE_DEFS).filter((node) => {
            if (!node || typeof node !== 'object') {
                return false;
            }
            const milestoneReq = Number.isFinite(node.requiresMilestone) ? Math.max(0, Math.floor(node.requiresMilestone)) : null;
            return milestoneReq === null || calCount >= milestoneReq;
        });
        nodeLookup = new Map(upgradeNodes.map((node) => [node.id, node]));

        calibrationLayout.forEach((row) => {
            const rowEl = document.createElement('div');
            rowEl.className = 'cluster-row';
            if (row.position) {
                rowEl.dataset.position = row.position;
            }

            row.ids.forEach((id) => {
                const node = nodeLookup.get(id);
                if (!node) {
                    return;
                }
                const button = document.createElement('button');
                button.type = 'button';
                button.className = 'hex-node';
                button.textContent = node.shortLabel;
                button.setAttribute('data-node', id);
                button.addEventListener('click', () => handleNodeClick(id));
                rowEl.appendChild(button);
                nodeButtons.set(id, button);
            });

            hexGrid.appendChild(rowEl);
        });
        return;
    }

    if (activeCurrencyType !== 'currency') {
        const placeholder = document.createElement('div');
        placeholder.className = 'calibration-placeholder';
        placeholder.textContent = 'Service upgrades are not available yet.';
        hexGrid.appendChild(placeholder);
        if (detailsStage) {
            detailsStage.innerHTML = '<div class="details-placeholder"><p class="placeholder-title">Service upgrades are unavailable.</p></div>';
        }
        return;
    }

    const upgradeNodes = Object.values(UPGRADE_DEFS).filter((node) => isUpgradeUnlocked(node.id));
    nodeLookup = new Map(upgradeNodes.map((node) => [node.id, node]));

    networkLayout.forEach((row) => {
        const rowEl = document.createElement('div');
        rowEl.className = 'cluster-row';
        if (row.position) {
            rowEl.dataset.position = row.position;
        }

        row.ids.forEach((id) => {
            const node = nodeLookup.get(id);
            if (!node) {
                return;
            }
            const button = document.createElement('button');
            button.type = 'button';
            button.className = 'hex-node';
            button.textContent = node.shortLabel;
            button.setAttribute('data-node', id);
            button.addEventListener('click', () => handleNodeClick(id));
            rowEl.appendChild(button);
            nodeButtons.set(id, button);
        });

        hexGrid.appendChild(rowEl);
    });

}

function setSettingsSection(sectionId) {
    if (!sectionId) {
        return;
    }
    activeSettingsSection = sectionId;
    settingsNavButtons.forEach((button) => {
        const isActive = button.dataset.settingsNav === sectionId;
        button.classList.toggle('is-active', isActive);
        button.setAttribute('aria-pressed', isActive ? 'true' : 'false');
    });
    settingsSections.forEach((section) => {
        const isActive = section.dataset.settingsSection === sectionId;
        section.classList.toggle('is-active', isActive);
        section.setAttribute('aria-hidden', isActive ? 'false' : 'true');
    });
}

function initializeSettingsToggles() {
    settingsToggleRows.forEach((row) => {
        const key = row.dataset.toggleKey;
        const pill = row.querySelector('.toggle-pill');
        if (!key || !pill) {
            return;
        }
        settingsToggleLookup.set(key, pill);
        const initialState = pill.dataset.toggleState === 'off' ? 'off' : 'on';
        const options = Array.from(pill.querySelectorAll('.toggle-option'));
        options.forEach((option) => {
            option.addEventListener('click', () => {
                setToggleState(key, option.dataset.toggleValue);
            });
        });
        DEFAULT_TOGGLE_STATES.set(key, initialState);
        setToggleState(key, initialState);
    });
    if (pendingScientificNotationSetting !== null && settingsToggleLookup.has('scientific')) {
        setToggleState('scientific', pendingScientificNotationSetting);
        pendingScientificNotationSetting = null;
    }
    if (pendingSettingsToggleState) {
        Object.entries(pendingSettingsToggleState).forEach(([key, value]) => {
            if (value && settingsToggleLookup.has(key)) {
                setToggleState(key, value);
            }
        });
        pendingSettingsToggleState = null;
    }
}

function setToggleState(key, value) {
    if (!key || !settingsToggleLookup.has(key)) {
        return;
    }
    const normalizedValue = value === 'on' ? 'on' : 'off';
    const pill = settingsToggleLookup.get(key);
    pill.dataset.toggleState = normalizedValue;
    const options = pill.querySelectorAll('.toggle-option');
    options.forEach((option) => {
        const isPressed = option.dataset.toggleValue === normalizedValue;
        option.setAttribute('aria-pressed', isPressed ? 'true' : 'false');
    });
    const previousValue = settingsToggleState[key];
    settingsToggleState[key] = normalizedValue;
    if ((key === 'scientific' || key === 'autoaim' || key === 'autoBuy') && previousValue !== normalizedValue) {
        scheduleSave();
        updateGameUI();
    }
}

function isToggleOn(key) {
    return settingsToggleState[key] !== 'off';
}

function resetSettingsTogglesToDefault() {
    if (!DEFAULT_TOGGLE_STATES.size) {
        return;
    }
    DEFAULT_TOGGLE_STATES.forEach((value, key) => {
        setToggleState(key, value);
    });
}

function updateBuyModeControls(mode) {
    const normalizedMode = ['1x', '10x', '100x', 'Max'].includes(mode) ? mode : '1x';
    buyMode = normalizedMode;
    if (buyModeLabelEl) {
        buyModeLabelEl.textContent = normalizedMode;
    }
    buyModeOptions.forEach((option) => {
        const isSelected = option.dataset.mode === normalizedMode;
        option.classList.toggle('is-selected', isSelected);
        option.setAttribute('aria-checked', isSelected ? 'true' : 'false');
    });
}

function setBuyMode(mode) {
    if (!mode) {
        return;
    }
    const normalizedMode = ['1x', '10x', '100x', 'Max'].includes(mode) ? mode : '1x';
    updateBuyModeControls(normalizedMode);
    if (activeNodeId) {
        renderDetailCard(activeNodeId);
    }
    trackBuyModeUsed(normalizedMode);
}

function openBuyModeMenu(fromOverlay = false) {
    if (!fromOverlay) {
        openOverlay('buyModeMenu');
        return;
    }
    if (!buyModeMenu || isBuyModeMenuOpen) {
        return;
    }
    buyModeMenu.classList.add('is-open');
    buyModeMenu.setAttribute('aria-hidden', 'false');
    if (buyModeToggle) {
        buyModeToggle.setAttribute('aria-expanded', 'true');
    }
    if (buyModeWrapper) {
        buyModeWrapper.classList.add('is-open');
    }
    isBuyModeMenuOpen = true;
}

function closeBuyModeMenu(fromOverlay = false) {
    if (!fromOverlay) {
        closeOverlay('buyModeMenu');
        return;
    }
    if (!buyModeMenu || !isBuyModeMenuOpen) {
        return;
    }
    buyModeMenu.classList.remove('is-open');
    buyModeMenu.setAttribute('aria-hidden', 'true');
    if (buyModeToggle) {
        buyModeToggle.setAttribute('aria-expanded', 'false');
    }
    if (buyModeWrapper) {
        buyModeWrapper.classList.remove('is-open');
    }
    isBuyModeMenuOpen = false;
}

function toggleBuyModeMenu() {
    toggleOverlay('buyModeMenu');
}

function handleBuyModeToggle(event) {
    event.preventDefault();
    event.stopPropagation();
    toggleBuyModeMenu();
}

function handleBuyModeOptionClick(event) {
    event.preventDefault();
    event.stopPropagation();
    const target = event.currentTarget;
    const selectedMode = target && target.dataset ? target.dataset.mode : null;
    if (selectedMode) {
        setBuyMode(selectedMode);
    }
    closeBuyModeMenu();
    if (buyModeToggle) {
        buyModeToggle.focus();
    }
}

function handleBuyModeDocumentClick(event) {
    if (!isBuyModeMenuOpen) {
        return;
    }
    if (buyModeWrapper && event.target instanceof Node && buyModeWrapper.contains(event.target)) {
        return;
    }
    closeBuyModeMenu();
}

function handleBuyModeKeydown(event) {
    if (!event) {
        return;
    }
    if (event.key === 'Escape' && isBuyModeMenuOpen) {
        closeBuyModeMenu();
        if (buyModeToggle) {
            buyModeToggle.focus();
        }
    }
}

function mountCurrencySelectorPill() {
    if (!worldStackEl || !currencySelectorEl) {
        return;
    }
    if (worldStackEl.contains(currencySelectorEl)) {
        return;
    }
    worldStackEl.appendChild(currencySelectorEl);
}

function buildCurrencyMenu() {
    if (!currencyMenu) {
        return;
    }
    currencyMenu.innerHTML = '';
    CURRENCY_TYPES.forEach((type) => {
        const option = document.createElement('button');
        option.type = 'button';
        option.className = `buy-mode-option${type.id === activeCurrencyType ? ' is-selected' : ''}`;
        option.dataset.currency = type.id;
        option.setAttribute('role', 'menuitemradio');
        option.setAttribute('aria-checked', type.id === activeCurrencyType ? 'true' : 'false');
        option.textContent = type.label;
        option.addEventListener('click', () => setCurrencyType(type.id));
        currencyMenu.appendChild(option);
        if (type.id === 'calibration') {
            const perksButton = document.createElement('button');
            perksButton.type = 'button';
            perksButton.id = 'calibration-perks';
            perksButton.className = 'buy-mode-option';
            perksButton.setAttribute('role', 'menuitem');
            perksButton.setAttribute('aria-haspopup', 'dialog');
            perksButton.setAttribute('aria-expanded', isPerksOverlayOpen ? 'true' : 'false');
            perksButton.textContent = 'Perks';
            perksButton.addEventListener('click', () => openPerksOverlay());
            currencyMenu.appendChild(perksButton);
            perksTriggerBtn = perksButton;
        }
        // Scanner is opened from the Diagnostics panel, not from this currency selector.
    });
    updateCalibrateGates();
}

function setCurrencyType(typeId) {
    const found = CURRENCY_TYPES.find((type) => type.id === typeId);
    if (!found) {
        return;
    }
    activeCurrencyType = found.id;
    if (currencyLabelEl) {
        currencyLabelEl.textContent = found.label;
    }
    closeCurrencyMenu();
    buildCurrencyMenu();
    if (activeCurrencyType !== 'research') {
        buildHexNetwork();
    }
    if (detailsStage) {
        if (activeCurrencyType === 'calibration') {
            const calCount = Math.max(0, Math.floor(Number(getCanonicalState().prestige.calibrationCount) || 0));
            detailsStage.innerHTML = calCount < 3
                ? '<div class="details-placeholder"><p class="placeholder-title">Service upgrades are locked until 3 shifts.</p></div>'
                : '<div class="details-placeholder"><p class="placeholder-title">Select a service upgrade to inspect.</p></div>';
        } else if (activeCurrencyType === 'research') {
            renderResearchPanel();
        } else if (activeCurrencyType !== 'currency') {
            detailsStage.innerHTML = '<div class="details-placeholder"><p class="placeholder-title">Service upgrades are unavailable.</p></div>';
        }
    }
    updateAutoBuyToggleButton();
    updateTopCurrencyBar();
    updateUpgradesResearchLayout();
}

function openCurrencyMenu(fromOverlay = false) {
    if (!fromOverlay) {
        openOverlay('currencyMenu');
        return;
    }
    if (!currencyMenu || isCurrencyMenuOpen) {
        return;
    }
    currencyMenu.classList.add('is-open');
    currencyMenu.setAttribute('aria-hidden', 'false');
    if (currencyBtn) {
        currencyBtn.setAttribute('aria-expanded', 'true');
    }
    if (currencySelectorEl) {
        currencySelectorEl.classList.add('is-open');
    }
    isCurrencyMenuOpen = true;
}

function closeCurrencyMenu(fromOverlay = false) {
    if (!fromOverlay) {
        closeOverlay('currencyMenu');
        return;
    }
    if (!currencyMenu || !isCurrencyMenuOpen) {
        return;
    }
    currencyMenu.classList.remove('is-open');
    currencyMenu.setAttribute('aria-hidden', 'true');
    if (currencyBtn) {
        currencyBtn.setAttribute('aria-expanded', 'false');
    }
    if (currencySelectorEl) {
        currencySelectorEl.classList.remove('is-open');
    }
    isCurrencyMenuOpen = false;
}

function toggleCurrencyMenu() {
    toggleOverlay('currencyMenu');
}

function handleCurrencyDocumentClick(event) {
    if (!isCurrencyMenuOpen) {
        return;
    }
    if (currencyBtn && event.target instanceof Node && currencyBtn.contains(event.target)) {
        return;
    }
    if (currencyMenu && event.target instanceof Node && currencyMenu.contains(event.target)) {
        return;
    }
    closeCurrencyMenu();
}

function handleCurrencyKeydown(event) {
    if (!event) {
        return;
    }
    if (event.key === 'Escape' && isCurrencyMenuOpen) {
        closeCurrencyMenu();
        if (currencyBtn) {
            currencyBtn.focus();
        }
    }
}

function handleNodeClick(id) {
    if (activeCurrencyType !== 'currency' && activeCurrencyType !== 'calibration') {
        return;
    }
    const renderCard = activeCurrencyType === 'calibration' ? renderCalibrationDetailCard : renderDetailCard;
    if (activeNodeId === id) {
        renderCard(id);
        return;
    }

    if (activeNodeId && nodeButtons.has(activeNodeId)) {
        nodeButtons.get(activeNodeId).classList.remove('active');
    }

    const nextButton = nodeButtons.get(id);
    const nodeData = nodeLookup.get(id);

    if (!nextButton || !nodeData) {
        return;
    }

    nextButton.classList.add('active');
    activeNodeId = id;
    renderCard(id);
    updateAutoBuyToggleButton();
}

function renderCalibrationDetailCard(upgradeId) {
    const upgrade = typeof upgradeId === 'string' ? getCalibrationUpgradeDefinition(upgradeId) : upgradeId;
    if (!detailsStage || !upgrade) {
        return;
    }
    const previousCard = detailsStage.querySelector('.detail-card');
    const suppressAnim = !!(previousCard && previousCard.dataset && previousCard.dataset.upgradeId === upgrade.id);
    const state = getCanonicalState();
    const calCount = Math.max(0, Math.floor(Number(state.prestige.calibrationCount) || 0));
    const calPoints = Math.max(0, Math.floor(Number(state.prestige.calibrationPoints) || 0));
    const milestoneReq = upgrade && Number.isFinite(upgrade.requiresMilestone) ? Math.max(0, Math.floor(upgrade.requiresMilestone)) : null;
    const unlocked = calCount >= 3 && (milestoneReq === null || calCount >= milestoneReq);
    const level = getCalibrationUpgradeLevel(upgrade.id);
    const maxLevel = upgrade && Number.isFinite(upgrade.maxLevel) ? Math.max(1, Math.floor(upgrade.maxLevel)) : 1;
    const maxed = level >= maxLevel;
    const nextLevel = Math.min(maxLevel, level + 1);
    const cost = typeof upgrade.cost === 'function' ? Number(upgrade.cost(nextLevel)) : (Number(upgrade.cost) || 0);
    const canAfford = unlocked && !maxed && calPoints >= cost;
    const card = document.createElement('article');
    card.className = 'detail-card';
    card.dataset.upgradeId = upgrade.id;
    if (suppressAnim) {
        card.classList.add('no-anim');
    }
    detailsStage.innerHTML = '';
    const cardBody = document.createElement('div');
    cardBody.className = 'detail-card-body';
    const title = unlocked ? upgrade.name : 'Locked';
    const levelLine = unlocked ? `Level ${formatInt(level)}${maxed ? ' (Max)' : ''}` : 'Locked';
    const lockLine = milestoneReq !== null ? `Requires ${formatInt(milestoneReq)} Shifts Completed` : 'Requires 3 Shifts Completed';
    const costLine = unlocked ? `${formatInt(cost)} ${REBRAND.currencies.calibrationPoints}` : lockLine;
    const description = unlocked ? upgrade.description : (milestoneReq !== null ? `Reach ${formatInt(milestoneReq)} Shifts Completed to unlock this upgrade.` : 'Requires 3 Shifts Completed to unlock this upgrade.');
    const statusLine = unlocked ? (maxed ? 'Maxed' : canAfford ? 'Ready to unlock' : `Not enough ${REBRAND.currencies.calibrationPoints}`) : 'Locked';
    cardBody.innerHTML = `
        <h2>${title}</h2>
        <p class="level">${levelLine}</p>
        <p class="card-line cost">Cost: ${costLine}</p>
        <p class="card-line">${description}</p>
        <p class="card-line bonus">${statusLine}</p>
    `;
    const buyButton = document.createElement('button');
    buyButton.type = 'button';
    buyButton.className = 'buy-button';
    const buttonLabel = unlocked ? (maxed ? 'Maxed' : `Upgrade (${formatInt(cost)} ${REBRAND.currencies.calibrationPointsShort})`) : 'Locked';
    const buttonDisabled = !unlocked || maxed || !canAfford;
    buyButton.textContent = buttonLabel;
    buyButton.disabled = buttonDisabled;
    buyButton.classList.toggle('is-maxed', maxed);
    buyButton.setAttribute('aria-disabled', buttonDisabled ? 'true' : 'false');
    buyButton.addEventListener('click', (event) => {
        if (buyButton.disabled) {
            event.preventDefault();
            return;
        }
        purchaseCalibrationUpgrade(upgrade.id);
    });
    card.appendChild(cardBody);
    const cardActions = document.createElement('div');
    cardActions.className = 'detail-card-actions';
    cardActions.appendChild(buyButton);
    card.appendChild(cardActions);
      detailsStage.appendChild(card);
      updateAutoBuyToggleButton();
  }

function renderDetailCard(upgradeId) {
    const upgrade = typeof upgradeId === 'string' ? getUpgradeDefinition(upgradeId) : upgradeId;
    if (!detailsStage || !upgrade) {
        return;
    }
    const previousCard = detailsStage.querySelector('.detail-card');
    const suppressAnim = !!(previousCard && previousCard.dataset && previousCard.dataset.upgradeId === upgrade.id);
    const level = getUpgradeLevel(upgrade.id);
    const effectSnapshot = getUpgradeEffectSnapshot(upgrade.id);
    const nextCost = level >= upgrade.maxLevel ? null : getUpgradeCost(upgrade, level);
    const { totalCost, levelsPurchased } = planPurchase(upgrade.id, buyMode, gameState.currency);
    const card = document.createElement('article');
    card.className = 'detail-card';
    card.dataset.upgradeId = upgrade.id;
    if (suppressAnim) {
        card.classList.add('no-anim');
    }
    const levelLine = `Level ${formatInt(level)} / ${formatInt(upgrade.maxLevel)}`;
    const costLine = level >= upgrade.maxLevel ? 'Maxed' : formatInt(nextCost);
    const buyLine = level >= upgrade.maxLevel
        ? 'Upgrade capped'
        : levelsPurchased > 0
            ? `Buy ${formatInt(levelsPurchased)} for <span class="buy-cost">${formatInt(totalCost)}</span>`
            : 'Not enough currency';
    const gainLineContent = getUpgradeGainLineContent(upgrade.id, level);
    const gainLineMarkup = gainLineContent ? `<p class="card-line gain">Gain per level: ${gainLineContent}</p>` : '';
    detailsStage.innerHTML = '';
    const cardBody = document.createElement('div');
    cardBody.className = 'detail-card-body';
    cardBody.innerHTML = `
        <h2>${upgrade.name}</h2>
        <p class="level">${levelLine}</p>
        <p class="card-line">${upgrade.description}</p>
        <p class="card-line bonus">Current: ${effectSnapshot.display}</p>
        <p class="card-line cost">Next cost: ${costLine}</p>
        ${gainLineMarkup}
        <p class="card-line have">Mode ${buyMode}: ${buyLine}</p>
    `;
    const buyButton = document.createElement('button');
    buyButton.type = 'button';
    buyButton.className = 'buy-button';
    const isMaxed = level >= upgrade.maxLevel;
    const buttonLabel = isMaxed ? 'MAX' : `Buy (${buyMode})`;
    const buttonDisabled = isMaxed || levelsPurchased <= 0;
    buyButton.textContent = buttonLabel;
    buyButton.disabled = buttonDisabled;
    buyButton.classList.toggle('is-maxed', isMaxed);
    buyButton.setAttribute('aria-disabled', buttonDisabled ? 'true' : 'false');
    buyButton.addEventListener('click', (event) => {
        if (buyButton.disabled) {
            event.preventDefault();
            return;
        }
        purchaseUpgrade(upgrade.id);
    });
    card.appendChild(cardBody);
    const cardActions = document.createElement('div');
    cardActions.className = 'detail-card-actions';
    cardActions.appendChild(buyButton);
      card.appendChild(cardActions);
      detailsStage.appendChild(card);
      updateAutoBuyToggleButton();
  }

let researchPanelMounted = false;
let researchPanelEls = null;
let researchPanelHostEl = null;
let lastResearchPanelKey = '';
let researchSubTab = 'qc';

const FRAGMENT_TIER_ORDER = ['t1', 't2', 't3', 't4', 't5'];
const FRAGMENT_TIER_VALUES = { t1: 1, t2: 4, t3: 16, t4: 64, t5: 256 };

const BLUEPRINT_RARITIES = ['common', 'rare', 'legendary', 'mythic', 'scope'];
const BLUEPRINT_RARITY_TO_LETTER = {
    common: 'C',
    rare: 'R',
    legendary: 'L',
    mythic: 'M',
    scope: 'S'
};
const BLUEPRINT_LETTER_TO_RARITY = {
    C: 'common',
    R: 'rare',
    L: 'legendary',
    M: 'mythic',
    S: 'scope'
};

function getGridSizeByRarity(rarityLetter) {
    if (rarityLetter === 'C') return 2;
    if (rarityLetter === 'R') return 3;
    if (rarityLetter === 'L') return 4;
    if (rarityLetter === 'M') return 5;
    return 10;
}

function getTotalSlots(rarityLetter) {
    return getGridSizeByRarity(rarityLetter) ** 2;
}

function makeSetKey(rarityLetter, setIndex) {
    return `${rarityLetter}${setIndex}`;
}

function makePieceId(rarityLetter, setIndex, slotNumber) {
    return `${rarityLetter}${setIndex}-${slotNumber}`;
}

function isRarityUnlocked(rarityLetter, researchLevel) {
    const rl = Math.max(0, Math.floor(Number(researchLevel) || 0));
    if (rarityLetter === 'C') return rl >= 1;
    if (rarityLetter === 'R') return rl >= 3;
    if (rarityLetter === 'L') return rl >= 6;
    if (rarityLetter === 'M') return rl >= 13;
    return rl >= 20;
}

function getRunAgeSec() {
    const state = getCanonicalState();
    const start = state && Number.isFinite(state.runStartTimeMs) ? Number(state.runStartTimeMs) : Date.now();
    return (Date.now() - start) / 1000;
}

const BLUEPRINT_SETS = {
    C: {
        1: {
            key: 'C1',
            name: 'Printer Manual',
            descriptionLines: ['Merging Diagnostics XP: +5%'],
            effects: { fusionResearchXpMult: 1.05 }
        },
        2: {
            key: 'C2',
            name: 'Clean Contacts',
            descriptionLines: ['Successful inspections: 3% chance to gain +1 extra Paper Scrap (same tier)'],
            effects: { extraFragmentRolls: [{ on: 'scanSuccess', chance: 0.03, amount: 1, tier: 'same' }] }
        },
        3: {
            key: 'C3',
            name: 'Lucky Feed Roll',
            descriptionLines: [
                'Paper Bundle: 1% chance to upgrade rarity +1 tier (excludes Master)',
                'Ink Crate: 2% chance to upgrade rarity +1 tier (excludes Master)'
            ],
            effects: { caseLuck: { qcCacheUpgradeChance: 0.01, archiveCaseUpgradeChance: 0.02, excludeScope: true } }
        },
        4: {
            key: 'C4',
            name: 'Dust-Free Bay',
            descriptionLines: ['Toner Dust from duplicates: +5%'],
            effects: { dustMult: 1.05 }
        },
        5: {
            key: 'C5',
            name: 'Warm-Up Burst',
            descriptionLines: ['For 120s after starting a new shift: Ink from inspections +250%, Paper Scraps from inspections +250%'],
            effects: { coldStart: { durationSec: 120, scanQcMult: 3.5, fragmentMult: 3.5 } }
        }
    },
    R: {
        1: {
            key: 'R1',
            name: 'Priority Paper Stack',
            descriptionLines: ['Higher-tier Paper Scrap weighting: +15%'],
            effects: { highTierWeightMult: 1.15 }
        },
        2: {
            key: 'R2',
            name: 'Ink Ledger',
            descriptionLines: ['Ink from inspections: +8%'],
            effects: { scanQcMult: 1.08 }
        },
        3: {
            key: 'R3',
            name: 'Fast Print Head',
            descriptionLines: ['Inspect duration: -5% (rewards unchanged)'],
            effects: { scanTimeMult: 0.95 }
        },
        4: {
            key: 'R4',
            name: 'Reinforced Housing',
            descriptionLines: ['Pity gain per case open: +10%'],
            effects: { pityGainMult: 1.10 }
        }
    },
    L: {
        1: {
            key: 'L1',
            name: 'Double-Print Harness',
            descriptionLines: ['Successful inspections: 25% chance to gain +1 extra Paper Scrap (same tier)'],
            effects: { extraFragmentRolls: [{ on: 'scanSuccess', chance: 0.25, amount: 1, tier: 'same' }] }
        },
        2: {
            key: 'L2',
            name: 'Template Selector',
            descriptionLines: ['Target fee: -12% (still scales with QC Gain first)'],
            effects: { targetFeeMult: 0.88 }
        },
        3: {
            key: 'L3',
            name: 'Toner Recycler',
            descriptionLines: ['Duplicates: 10% chance to gain +1 extra Toner'],
            effects: { salvageBonusDustChance: 0.10, salvageBonusDustFlat: 1 }
        }
    },
    M: {
        1: {
            key: 'M1',
            name: 'Printhead Array',
            descriptionLines: ['Print missing piece Toner cost: -18%'],
            effects: { printCostMult: 0.82 }
        },
        2: {
            key: 'M2',
            name: 'High-Speed Spool',
            descriptionLines: ['Case opening: 1% chance to gain +1 extra template piece (same rolled rarity)'],
            effects: { bonusPieceChance: 0.01 }
        }
    },
    S: {
        1: {
            key: 'S1',
            name: 'Master Receipt Rig',
            descriptionLines: [
                'Ink from inspections: +250%',
                'Diagnostics XP: +100%',
                'Receipts gain: +100%',
                'Service Stamps: +1 per new shift',
                'Shift XP gain: +50%',
                'Merge requirement: -25% (4\u21923)',
                'Modules: +50% to all module stats',
                'Signal XP gain: +50%'
            ],
            effects: {
                scanQcMult: 3.5,
                researchXpMult: 2.0,
                runCurrencyMult: 2.0,
                calibrationPointBonus: 1,
                playerXpMult: 1.5,
                fusionCostOverride: 3,
                moduleStatMult: 1.5,
                signalXpMult: 1.5
            }
        }
    }
};

const blueprintSetNames = {
    C: { 1: 'Printer Manual', 2: 'Clean Contacts', 3: 'Lucky Feed Roll', 4: 'Dust-Free Bay', 5: 'Warm-Up Burst' },
    R: { 1: 'Priority Paper Stack', 2: 'Ink Ledger', 3: 'Fast Print Head', 4: 'Reinforced Housing' },
    L: { 1: 'Double-Print Harness', 2: 'Template Selector', 3: 'Toner Recycler' },
    M: { 1: 'Printhead Array', 2: 'High-Speed Spool' },
    S: { 1: 'Master Receipt Rig' }
};

function getEquippedBlueprintDef() {
    const state = getCanonicalState();
    ensureBlueprintBackendState(state);
    const slot1 = state && state.blueprints && state.blueprints.equipSlots ? (state.blueprints.equipSlots['1'] ?? state.blueprints.equipSlots[1]) : null;
    const equipped = slot1 || (state && state.blueprints ? state.blueprints.equipped : null);
    if (!equipped || typeof equipped !== 'object') {
        return null;
    }
    const rarity = typeof equipped.rarity === 'string' ? equipped.rarity : '';
    const setIndex = Math.max(0, Math.floor(Number(equipped.setIndex) || 0));
    const byRarity = rarity && BLUEPRINT_SETS[rarity] ? BLUEPRINT_SETS[rarity] : null;
    const def = byRarity && byRarity[setIndex] ? byRarity[setIndex] : null;
    return def || null;
}

function getActiveBlueprintEffects() {
    const defaults = {
        scanQcMult: 1,
        scanTimeMult: 1,
        researchXpMult: 1,
        fusionResearchXpMult: 1,
        runCurrencyMult: 1,
        playerXpMult: 1,
        highTierWeightMult: 1,
        pityGainMult: 1,
        targetFeeMult: 1,
        dustMult: 1,
        salvageBonusDustChance: 0,
        salvageBonusDustFlat: 0,
        printCostMult: 1,
        bonusPieceChance: 0,
        fusionCostOverride: null,
        moduleStatMult: 1,
        signalXpMult: 1,
        calibrationPointBonus: 0,
        extraFragmentRolls: [],
        coldStart: null
    };
    const def = getEquippedBlueprintDef();
    if (!def || !def.effects || typeof def.effects !== 'object') {
        return defaults;
    }
    const effects = def.effects;
    const merged = { ...defaults };
    Object.keys(merged).forEach((key) => {
        if (key === 'extraFragmentRolls' || key === 'coldStart') {
            return;
        }
        if (effects[key] !== undefined && effects[key] !== null) {
            merged[key] = effects[key];
        }
    });
    if (Array.isArray(effects.extraFragmentRolls)) {
        merged.extraFragmentRolls = effects.extraFragmentRolls;
    }
    if (effects.coldStart) {
        merged.coldStart = effects.coldStart;
    }
    return merged;
}

function isSetCompleted(rarityLetter, setIndex) {
    const state = getCanonicalState();
    const owned = state && state.blueprints && state.blueprints.ownedPieces ? state.blueprints.ownedPieces : {};
    const total = getTotalSlots(rarityLetter);
    for (let slot = 1; slot <= total; slot += 1) {
        const pieceId = makePieceId(rarityLetter, setIndex, slot);
        if (Math.max(0, Math.floor(Number(owned[pieceId]) || 0)) < 1) {
            return false;
        }
    }
    return true;
}

const BLUEPRINT_CATALOG = (() => {
    const catalog = [];
    ['C', 'R', 'L', 'M', 'S'].forEach((rarityLetter) => {
        const byRarity = BLUEPRINT_SETS[rarityLetter] || {};
        Object.keys(byRarity).forEach((idxRaw) => {
            const setIndex = Math.max(1, Math.floor(Number(idxRaw) || 0));
            const def = byRarity[setIndex];
            if (!def) {
                return;
            }
            const uiRarity = BLUEPRINT_LETTER_TO_RARITY[rarityLetter] || 'common';
            const size = getGridSizeByRarity(rarityLetter);
            const mappedName = blueprintSetNames
                && blueprintSetNames[rarityLetter]
                && blueprintSetNames[rarityLetter][setIndex]
                ? blueprintSetNames[rarityLetter][setIndex]
                : null;
            catalog.push({
                setId: makeSetKey(rarityLetter, setIndex),
                setKey: makeSetKey(rarityLetter, setIndex),
                setIndex,
                rarity: uiRarity,
                rarityLetter,
                displayName: mappedName || def.name,
                descriptionLines: Array.isArray(def.descriptionLines) ? def.descriptionLines.slice() : [],
                sizeN: size,
                sizeM: size
            });
        });
    });
    return catalog;
})();

const BLUEPRINT_CATALOG_BY_RARITY = BLUEPRINT_RARITIES.reduce((acc, rarity) => {
    acc[rarity] = BLUEPRINT_CATALOG.filter((set) => set.rarity === rarity);
    return acc;
}, {});

function getSetGridSize(rarityLetter) {
    return getGridSizeByRarity(rarityLetter);
}

function getPieceCount(pieceId) {
    const state = getCanonicalState();
    ensureBlueprintBackendState(state);
    const owned = state && state.blueprints && state.blueprints.ownedPieces ? state.blueprints.ownedPieces : {};
    return Math.max(0, Math.floor(Number(owned[String(pieceId)]) || 0));
}

function getBlueprintRarityUsableLevel(rarity) {
    if (rarity === 'scope') return 20;
    if (rarity === 'mythic') return 13;
    if (rarity === 'legendary') return 6;
    if (rarity === 'rare') return 3;
    return 1;
}

function computeBlueprintUnlockCounts(researchLevel) {
    const rl = Math.max(0, Math.floor(Number(researchLevel) || 0));
    return {
        common: rl >= 1 ? 5 : 0,
        rare: rl >= 3 ? 4 : 0,
        legendary: rl >= 6 ? 3 : 0,
        mythic: rl >= 13 ? 2 : 0,
        scope: rl >= 20 ? 1 : 0
    };
}

function isBlueprintSetUnlocked(setId, state = getCanonicalState()) {
    const set = BLUEPRINT_CATALOG.find((entry) => entry.setId === setId);
    if (!set) {
        return false;
    }
    const letter = BLUEPRINT_RARITY_TO_LETTER[set.rarity] || 'C';
    const rl = Math.max(0, Math.floor(Number(state && state.researchLevel) || 0));
    return isRarityUnlocked(letter, rl);
}

function isBlueprintPieceSealed(piece, state = getCanonicalState()) {
    if (!piece) {
        return true;
    }
    const rl = Math.max(0, Math.floor(Number(state && state.researchLevel) || 0));
    const rarity = String(piece.rarity || '').trim();
    const usable = rl >= getBlueprintRarityUsableLevel(rarity);
    const setUnlocked = isBlueprintSetUnlocked(piece.setId, state);
    return !(usable && setUnlocked);
}

function updateBlueprintUnlocksFromResearchLevel(state = getCanonicalState()) {
    if (!state) {
        return;
    }
    ensureBlueprintBackendState(state);
    const counts = computeBlueprintUnlockCounts(state.researchLevel);
    state.blueprintUnlocks = { ...counts };
    if (!state.blueprintCatalogVersion) {
        state.blueprintCatalogVersion = 1;
    }
    if (!state.blueprintInv || typeof state.blueprintInv !== 'object') {
        state.blueprintInv = {
            chests: { qcCache: 0, archiveCase: 0, encryptedCanister: 0 },
            pieces: {},
            dust: 0,
            decode: { mythic: 0, scope: 0 },
            pity: {
                qcCache: { mythic: 0, scope: 0 },
                archiveCase: { mythic: 0, scope: 0 },
                encryptedCanister: { mythic: 0, scope: 0 }
            }
        };
    }
    if (!state.blueprintInv.chests) {
        state.blueprintInv.chests = { qcCache: 0, archiveCase: 0, encryptedCanister: 0 };
    }
    if (!state.blueprintInv.pieces || typeof state.blueprintInv.pieces !== 'object') {
        state.blueprintInv.pieces = {};
    }
    if (!state.blueprintInv.pity || typeof state.blueprintInv.pity !== 'object') {
        state.blueprintInv.pity = {
            qcCache: { mythic: 0, scope: 0 },
            archiveCase: { mythic: 0, scope: 0 },
            encryptedCanister: { mythic: 0, scope: 0 }
        };
    } else {
        const ensure = (key) => {
            if (!state.blueprintInv.pity[key] || typeof state.blueprintInv.pity[key] !== 'object') {
                state.blueprintInv.pity[key] = { mythic: 0, scope: 0 };
            }
            state.blueprintInv.pity[key].mythic = Math.max(0, Number(state.blueprintInv.pity[key].mythic) || 0);
            state.blueprintInv.pity[key].scope = Math.max(0, Number(state.blueprintInv.pity[key].scope) || 0);
        };
        ensure('qcCache');
        ensure('archiveCase');
        ensure('encryptedCanister');
    }
    if (!state.blueprintSets || typeof state.blueprintSets !== 'object') {
        state.blueprintSets = {};
    }
    BLUEPRINT_CATALOG.forEach((set) => {
        const existing = state.blueprintSets[set.setId];
        if (!existing || typeof existing !== 'object') {
            state.blueprintSets[set.setId] = {
                rarity: set.rarity,
                sizeN: set.sizeN,
                sizeM: set.sizeM,
                placed: {},
                completed: false
            };
            return;
        }
        existing.rarity = set.rarity;
        existing.sizeN = set.sizeN;
        existing.sizeM = set.sizeM;
        if (!existing.placed || typeof existing.placed !== 'object') {
            existing.placed = {};
        }
    });
    Object.keys(state.blueprintInv.pieces).forEach((uid) => {
        const entry = state.blueprintInv.pieces[uid];
        if (!entry || typeof entry !== 'object') {
            return;
        }
        entry.sealed = isBlueprintPieceSealed(entry, state);
    });
    const backend = ensureBlueprintBackendState(state);
    if (backend) {
        // One-time-ish migration from legacy blueprint UI fields (dust/pity/target/pieces) into the new backend.
        const legacyDust = Math.max(0, Number(state.blueprintInv.dust) || 0);
        if ((typeof backend.dust !== 'number' || backend.dust <= 0) && legacyDust > 0) {
            backend.dust = legacyDust;
        }
        if (state.blueprintInv.chests && typeof state.blueprintInv.chests === 'object') {
            const legacyChests = state.blueprintInv.chests;
            const backendTotal = Math.max(0, Math.floor(Number(backend.chests.qcCache) || 0))
                + Math.max(0, Math.floor(Number(backend.chests.archiveCase) || 0))
                + Math.max(0, Math.floor(Number(backend.chests.encryptedCanister) || 0));
            const legacyTotal = Math.max(0, Math.floor(Number(legacyChests.qcCache) || 0))
                + Math.max(0, Math.floor(Number(legacyChests.archiveCase) || 0))
                + Math.max(0, Math.floor(Number(legacyChests.encryptedCanister) || 0));
            if (backendTotal <= 0 && legacyTotal > 0) {
                backend.chests.qcCache = Math.max(0, Math.floor(Number(legacyChests.qcCache) || 0));
                backend.chests.archiveCase = Math.max(0, Math.floor(Number(legacyChests.archiveCase) || 0));
                backend.chests.encryptedCanister = Math.max(0, Math.floor(Number(legacyChests.encryptedCanister) || 0));
            }
        }
        const legacyPity = state.blueprintInv.pity && typeof state.blueprintInv.pity === 'object' ? state.blueprintInv.pity : null;
        if (legacyPity) {
            Object.keys(backend.pity || {}).forEach((chest) => {
                const legacyEntry = legacyPity[chest] && typeof legacyPity[chest] === 'object' ? legacyPity[chest] : null;
                if (!legacyEntry) return;
                const hasLegacy = (Number(legacyEntry.mythic) || 0) > 0 || (Number(legacyEntry.scope) || 0) > 0;
                const hasBackend = (Number(backend.pity[chest]?.mythic) || 0) > 0 || (Number(backend.pity[chest]?.scope) || 0) > 0;
                if (!hasBackend && hasLegacy) {
                    backend.pity[chest] = {
                        mythic: Math.max(0, Number(legacyEntry.mythic) || 0),
                        scope: Math.max(0, Number(legacyEntry.scope) || 0)
                    };
                }
            });
        }
        const legacyTarget = state.blueprintTargetSetId ? String(state.blueprintTargetSetId) : null;
        if (legacyTarget && (!backend.targeting || !backend.targeting.targetSetKey)) {
            backend.targeting = backend.targeting && typeof backend.targeting === 'object'
                ? backend.targeting
                : { enabled: false, targetSetKey: null };
            backend.targeting.enabled = true;
            backend.targeting.targetSetKey = legacyTarget;
        }
        if (backend.ownedPieces && Object.keys(backend.ownedPieces).length === 0) {
            const pieces = state.blueprintInv.pieces && typeof state.blueprintInv.pieces === 'object' ? state.blueprintInv.pieces : {};
            Object.keys(pieces).forEach((uid) => {
                const piece = pieces[uid];
                if (!piece || typeof piece !== 'object') {
                    return;
                }
                const qty = Math.max(0, Math.floor(Number(piece.qty) || 0));
                if (!(qty > 0)) {
                    return;
                }
                const parsed = parseBlueprintSetKey(piece.setId);
                if (!parsed) {
                    return;
                }
                const size = getGridSizeByRarity(parsed.rarityLetter);
                const x = Math.max(0, Math.floor(Number(piece.x) || 0));
                const y = Math.max(0, Math.floor(Number(piece.y) || 0));
                const slotNumber = y * size + x + 1;
                const pieceId = makePieceId(parsed.rarityLetter, parsed.setIndex, slotNumber);
                backend.ownedPieces[pieceId] = Math.max(backend.ownedPieces[pieceId] ? Math.floor(Number(backend.ownedPieces[pieceId]) || 0) : 0, qty);
            });
        }
        if (!backend.completedSets || typeof backend.completedSets !== 'object') {
            backend.completedSets = {};
        }
        if (backend.ownedPieces && Object.keys(backend.ownedPieces).length > 0) {
            BLUEPRINT_CATALOG.forEach((set) => {
                const parsed = parseBlueprintSetKey(set.setId);
                if (!parsed) return;
                if (backend.completedSets[parsed.setKey]) return;
                const total = getTotalSlots(parsed.rarityLetter);
                let done = true;
                for (let slot = 1; slot <= total; slot += 1) {
                    const id = makePieceId(parsed.rarityLetter, parsed.setIndex, slot);
                    if (Math.max(0, Math.floor(Number(backend.ownedPieces[id]) || 0)) < 1) {
                        done = false;
                        break;
                    }
                }
                if (done) {
                    backend.completedSets[parsed.setKey] = true;
                    if (state.blueprintSets && state.blueprintSets[set.setId]) {
                        state.blueprintSets[set.setId].completed = true;
                    }
                }
            });
        }
        // Sync view state to backend.
        if (backend.chests && typeof backend.chests === 'object') {
            state.blueprintInv.chests.qcCache = Math.max(0, Math.floor(Number(backend.chests.qcCache) || 0));
            state.blueprintInv.chests.archiveCase = Math.max(0, Math.floor(Number(backend.chests.archiveCase) || 0));
            state.blueprintInv.chests.encryptedCanister = Math.max(0, Math.floor(Number(backend.chests.encryptedCanister) || 0));
        }
        state.blueprintInv.dust = Math.max(0, Math.floor(Number(backend.dust) || 0));
        if (backend.pity && typeof backend.pity === 'object') {
            state.blueprintInv.pity = backend.pity;
        }
        if (backend.targeting && typeof backend.targeting === 'object') {
            state.blueprintTargetSetId = backend.targeting.targetSetKey || null;
        }
    }
    const target = state.blueprintTargetSetId ? String(state.blueprintTargetSetId) : null;
    state.blueprintTargetSetId = target && BLUEPRINT_CATALOG.some((set) => set.setId === target) ? target : null;
}

function getBlueprintSetById(setId) {
    return BLUEPRINT_CATALOG.find((entry) => entry.setId === setId) || null;
}

function getBlueprintSetUnlockRequirementLevel(setId, state = getCanonicalState()) {
    const set = getBlueprintSetById(setId);
    if (!set) {
        return 1;
    }
    return getBlueprintRarityUsableLevel(set.rarity);
}

function getBlueprintSetProgress(setId, state = getCanonicalState()) {
    const set = getBlueprintSetById(setId);
    if (!set) {
        return { owned: 0, total: 0, placed: 0 };
    }
    const total = set.sizeN * set.sizeM;
    const pieces = state && state.blueprintInv && state.blueprintInv.pieces ? state.blueprintInv.pieces : {};
    let owned = 0;
    for (let x = 0; x < set.sizeN; x += 1) {
        for (let y = 0; y < set.sizeM; y += 1) {
            const uid = `${setId}:${x},${y}`;
            if (pieces[uid] && Number(pieces[uid].qty) > 0) {
                owned += 1;
            }
        }
    }
    const placedMap = state && state.blueprintSets && state.blueprintSets[setId] && state.blueprintSets[setId].placed
        ? state.blueprintSets[setId].placed
        : {};
    const placed = placedMap ? Object.keys(placedMap).length : 0;
    return { owned, total, placed };
}

function isBlueprintSetUsable(setId, state = getCanonicalState()) {
    const set = getBlueprintSetById(setId);
    if (!set) {
        return false;
    }
    const rl = Math.max(0, Math.floor(Number(state && state.researchLevel) || 0));
    return rl >= getBlueprintRarityUsableLevel(set.rarity) && isBlueprintSetUnlocked(setId, state);
}

function addBlueprintPieceToInventory({ setId, rarity, x, y }, state = getCanonicalState()) {
    updateBlueprintUnlocksFromResearchLevel(state);
    const uid = `${setId}:${x},${y}`;
    const pieces = state.blueprintInv.pieces;
    const existing = pieces[uid];
    const base = {
        setId,
        rarity,
        x,
        y,
        sealed: true,
        owned: true,
        qty: 0
    };
    const next = existing && typeof existing === 'object' ? { ...base, ...existing } : { ...base };
    next.qty = Math.max(0, Math.floor(Number(next.qty) || 0)) + 1;
    next.sealed = isBlueprintPieceSealed(next, state);
    pieces[uid] = next;
    scheduleSave();
    return { uid, isDuplicate: existing && Number(existing.qty) > 0 };
}

const BLUEPRINT_CHEST_COSTS = {
    qcCache: { tier: 't1', cost: 64 },
    archiveCase: { tier: 't3', cost: 64 },
    encryptedCanister: { tier: 't5', cost: 64 }
};

// Base odds are specified for QC Cache; we normalize by adjusting COMMON only.
const BLUEPRINT_QC_CACHE_ODDS_FIXED = {
    rare: 20,
    legendary: 3,
    mythic: 1,
    scope: 0.01
};
const BLUEPRINT_CASE_HIGH_TIER_MULT = 2.0; // Archive Case + Encrypted Canister both use this transform.

const BLUEPRINT_DUST_AWARD = {
    common: 1,
    rare: 5,
    legendary: 25,
    mythic: 200,
    scope: 2000
};

const BLUEPRINT_PRINT_DUST_COST = {
    common: 10,
    rare: 60,
    legendary: 350,
    mythic: 2500,
    scope: 25000
};

const BLUEPRINT_TARGET_BASE_FEE_BY_CASE = {
    qcCache: 200,
    archiveCase: 600,
    encryptedCanister: 2000
};
const BLUEPRINT_TARGET_BASE_FEE_BY_RARITY = {
    common: 1,
    rare: 2,
    legendary: 4,
    mythic: 8,
    scope: 20
};

const BLUEPRINT_PITY_THRESHOLDS = { mythic: 1500, scope: 5000 };
const BLUEPRINT_PITY_INCREMENTS = {
    qcCache: { mythic: 3, scope: 2 },
    archiveCase: { mythic: 2, scope: 1 },
    encryptedCanister: { mythic: 1, scope: 0.5 }
};

const DEBUG_BLUEPRINT_RNG = false;
function isBlueprintRngDebugEnabled() {
    return DEBUG_BLUEPRINT_RNG || (typeof window !== 'undefined' && window.DEBUG_BLUEPRINT_RNG === true);
}

function parseBlueprintSetKey(setKey) {
    const raw = String(setKey || '');
    const rarityLetter = raw.slice(0, 1);
    const setIndex = Math.max(0, Math.floor(Number(raw.slice(1)) || 0));
    const isValidRarity = rarityLetter === 'C' || rarityLetter === 'R' || rarityLetter === 'L' || rarityLetter === 'M' || rarityLetter === 'S';
    if (!isValidRarity || setIndex <= 0) {
        return null;
    }
    return { rarityLetter, setIndex, setKey: makeSetKey(rarityLetter, setIndex) };
}

function ensureBlueprintBackendState(state = getCanonicalState()) {
    if (!state.blueprints || typeof state.blueprints !== 'object') {
        state.blueprints = normalizeBlueprintBackend(null);
        return state.blueprints;
    }
    const bp = state.blueprints;
    if (!bp.chests || typeof bp.chests !== 'object') {
        bp.chests = { qcCache: 0, archiveCase: 0, encryptedCanister: 0 };
    }
    bp.chests.qcCache = Math.max(0, Math.floor(Number(bp.chests.qcCache) || 0));
    bp.chests.archiveCase = Math.max(0, Math.floor(Number(bp.chests.archiveCase) || 0));
    bp.chests.encryptedCanister = Math.max(0, Math.floor(Number(bp.chests.encryptedCanister) || 0));

    const seed = Math.floor(Number(bp.rngState) || 0);
    if (!(Number.isFinite(seed) && seed > 0)) {
        bp.rngState = Math.floor(Date.now() % BLUEPRINT_RNG_MOD) || 123456789;
    }

    if (!bp.ownedPieces || typeof bp.ownedPieces !== 'object') {
        bp.ownedPieces = {};
    } else {
        Object.keys(bp.ownedPieces).forEach((key) => {
            const qty = Math.max(0, Math.floor(Number(bp.ownedPieces[key]) || 0));
            if (qty > 0) {
                bp.ownedPieces[String(key)] = qty;
            } else {
                delete bp.ownedPieces[key];
            }
        });
    }

    if (typeof bp.dust !== 'number' || !Number.isFinite(bp.dust)) {
        bp.dust = 0;
    }
    bp.dust = Math.max(0, Math.floor(Number(bp.dust) || 0));

    if (!bp.completedSets || typeof bp.completedSets !== 'object') {
        bp.completedSets = {};
    }

    if (!bp.pity || typeof bp.pity !== 'object') {
        bp.pity = {
            qcCache: { mythic: 0, scope: 0 },
            archiveCase: { mythic: 0, scope: 0 },
            encryptedCanister: { mythic: 0, scope: 0 }
        };
    } else {
        const ensurePity = (key) => {
            if (!bp.pity[key] || typeof bp.pity[key] !== 'object') {
                bp.pity[key] = { mythic: 0, scope: 0 };
            }
            bp.pity[key].mythic = Math.max(0, Number(bp.pity[key].mythic) || 0);
            bp.pity[key].scope = Math.max(0, Number(bp.pity[key].scope) || 0);
        };
        ensurePity('qcCache');
        ensurePity('archiveCase');
        ensurePity('encryptedCanister');
    }

    if (!bp.targeting || typeof bp.targeting !== 'object') {
        bp.targeting = { enabled: false, targetSetKey: null };
    }
    bp.targeting.enabled = Boolean(bp.targeting.enabled);
    bp.targeting.targetSetKey = bp.targeting.targetSetKey === null || bp.targeting.targetSetKey === undefined
        ? null
        : String(bp.targeting.targetSetKey);

    if (bp.equipped && typeof bp.equipped === 'object') {
        const rarity = typeof bp.equipped.rarity === 'string' ? bp.equipped.rarity : '';
        const setIndex = Math.max(0, Math.floor(Number(bp.equipped.setIndex) || 0));
        const ok = rarity === 'C' || rarity === 'R' || rarity === 'L' || rarity === 'M' || rarity === 'S';
        bp.equipped = ok && setIndex > 0 ? { rarity, setIndex } : null;
    } else {
        bp.equipped = null;
    }

    if (!bp.equipSlots || typeof bp.equipSlots !== 'object') {
        bp.equipSlots = { 1: bp.equipped || null, 2: null, 3: null };
    }
    if (bp.equipSlots && typeof bp.equipSlots === 'object') {
        if (bp.equipSlots['1'] === undefined && bp.equipSlots[1] !== undefined) {
            bp.equipSlots['1'] = bp.equipSlots[1];
        }
        if (bp.equipSlots['2'] === undefined && bp.equipSlots[2] !== undefined) {
            bp.equipSlots['2'] = bp.equipSlots[2];
        }
        if (bp.equipSlots['3'] === undefined && bp.equipSlots[3] !== undefined) {
            bp.equipSlots['3'] = bp.equipSlots[3];
        }
        if (bp.equipSlots['1'] === undefined) bp.equipSlots['1'] = null;
        if (bp.equipSlots['2'] === undefined) bp.equipSlots['2'] = null;
        if (bp.equipSlots['3'] === undefined) bp.equipSlots['3'] = null;
    }

    const sanitizeSlotValue = (value) => {
        if (!value || typeof value !== 'object') return null;
        const rarity = typeof value.rarity === 'string' ? value.rarity : '';
        const setIndex = Math.max(0, Math.floor(Number(value.setIndex) || 0));
        const ok = rarity === 'C' || rarity === 'R' || rarity === 'L' || rarity === 'M' || rarity === 'S';
        return ok && setIndex > 0 ? { rarity, setIndex } : null;
    };

    const slot1 = sanitizeSlotValue(bp.equipSlots ? bp.equipSlots['1'] : null);
    if (!slot1 && bp.equipped) {
        bp.equipSlots['1'] = bp.equipped;
    } else if (bp.equipSlots) {
        bp.equipSlots['1'] = slot1;
    }
    if (bp.equipSlots) {
        bp.equipSlots['2'] = sanitizeSlotValue(bp.equipSlots['2']);
        bp.equipSlots['3'] = sanitizeSlotValue(bp.equipSlots['3']);
    }

    bp.equipped = bp.equipSlots && bp.equipSlots['1'] ? bp.equipSlots['1'] : null;

    return bp;
}

function markBlueprintSetCompletion(setKey, state = getCanonicalState()) {
    const parsed = parseBlueprintSetKey(setKey);
    if (!parsed) {
        return false;
    }
    const bp = ensureBlueprintBackendState(state);
    if (!bp.completedSets || typeof bp.completedSets !== 'object') {
        bp.completedSets = {};
    }
    const done = isSetCompleted(parsed.rarityLetter, parsed.setIndex);
    if (done) {
        bp.completedSets[parsed.setKey] = true;
    }
    if (state.blueprintSets && state.blueprintSets[parsed.setKey]) {
        state.blueprintSets[parsed.setKey].completed = Boolean(done);
    }
    return done;
}

function awardBlueprintPieceOwned(setId, x, y, state = getCanonicalState(), rand01Provider = null) {
    const parsed = parseBlueprintSetKey(setId);
    if (!parsed) {
        return { pieceId: null, isDuplicate: false, prevCount: 0, newCount: 0, duplicateDustAwarded: 0 };
    }
    const size = getGridSizeByRarity(parsed.rarityLetter);
    const safeX = Math.max(0, Math.floor(Number(x) || 0));
    const safeY = Math.max(0, Math.floor(Number(y) || 0));
    const slotNumber = safeY * size + safeX + 1;
    const pieceId = makePieceId(parsed.rarityLetter, parsed.setIndex, slotNumber);
    const bp = ensureBlueprintBackendState(state);
    if (!bp.ownedPieces || typeof bp.ownedPieces !== 'object') {
        bp.ownedPieces = {};
    }
    const prev = Math.max(0, Math.floor(Number(bp.ownedPieces[pieceId]) || 0));
    const next = prev + 1;
    bp.ownedPieces[pieceId] = next;
    markBlueprintSetCompletion(parsed.setKey, state);

    let duplicateDustAwarded = 0;
    if (prev >= 1) {
        const rarityKey = BLUEPRINT_LETTER_TO_RARITY[parsed.rarityLetter] || null;
        const baseDust = rarityKey ? Math.max(0, Math.floor(Number(BLUEPRINT_DUST_AWARD[rarityKey]) || 0)) : 0;
        const active = getActiveBlueprintEffects();
        const dustMult = Number(active.dustMult) || 1;
        const scaled = baseDust * dustMult;
        duplicateDustAwarded = Math.max(0, Math.floor(scaled + 1e-9));

        const bonusChance = Number(active.salvageBonusDustChance) || 0;
        const bonusFlat = Math.max(0, Math.floor(Number(active.salvageBonusDustFlat) || 0));
        const rng01 = typeof rand01Provider === 'function' ? rand01Provider : () => blueprintRand01(state);
        if (bonusFlat > 0 && bonusChance > 0 && rng01() < bonusChance) {
            duplicateDustAwarded += bonusFlat;
        }

        if (duplicateDustAwarded > 0) {
            bp.dust = Math.max(0, Math.floor(Number(bp.dust) || 0) + duplicateDustAwarded);
            if (state.blueprintInv && typeof state.blueprintInv === 'object') {
                state.blueprintInv.dust = Math.max(0, Math.floor(Number(bp.dust) || 0));
            }
        }
    }

    return { pieceId, isDuplicate: prev >= 1, prevCount: prev, newCount: next, duplicateDustAwarded };
}

function toggleEquippedBlueprintSet(setId) {
    const state = getCanonicalState();
    ensureBlueprintBackendState(state);
    const parsed = parseBlueprintSetKey(setId);
    if (!parsed) {
        return false;
    }
    if (!isRarityUnlocked(parsed.rarityLetter, state.researchLevel)) {
        return false;
    }
    if (!isSetCompleted(parsed.rarityLetter, parsed.setIndex)) {
        return false;
    }
    const current = state.blueprints && state.blueprints.equipped ? state.blueprints.equipped : null;
    const isSame = current
        && current.rarity === parsed.rarityLetter
        && Math.max(0, Math.floor(Number(current.setIndex) || 0)) === parsed.setIndex;
    const next = isSame ? null : { rarity: parsed.rarityLetter, setIndex: parsed.setIndex };
    state.blueprints.equipped = next;
    if (state.blueprints.equipSlots && typeof state.blueprints.equipSlots === 'object') {
        state.blueprints.equipSlots['1'] = next;
    }
    scheduleSave();
    return true;
}

const BLUEPRINT_RNG_MOD = 2147483647;
const BLUEPRINT_RNG_MULT = 48271;

function getBlueprintRngState(state = getCanonicalState()) {
    const safeState = state || getCanonicalState();
    if (!safeState.blueprints || typeof safeState.blueprints !== 'object') {
        safeState.blueprints = normalizeBlueprintBackend(null);
    }
    const backend = safeState.blueprints;
    const raw = Math.floor(Number(backend.rngState) || 0);
    if (Number.isFinite(raw) && raw > 0) {
        return raw;
    }
    const seeded = Math.floor(Date.now() % BLUEPRINT_RNG_MOD) || 123456789;
    backend.rngState = seeded > 0 ? seeded : 123456789;
    return backend.rngState;
}

function blueprintRand01(state = getCanonicalState()) {
    const safeState = state || getCanonicalState();
    const prev = getBlueprintRngState(safeState);
    const backend = safeState.blueprints;
    const next = (prev * BLUEPRINT_RNG_MULT) % BLUEPRINT_RNG_MOD;
    backend.rngState = next;
    return next / BLUEPRINT_RNG_MOD;
}

function blueprintRandInt(state, maxExclusive) {
    const max = Math.max(1, Math.floor(Number(maxExclusive) || 1));
    return Math.floor(blueprintRand01(state) * max);
}

function getCaseOdds(caseType) {
    const fixed = BLUEPRINT_QC_CACHE_ODDS_FIXED;
    const remainder = 100 - ((Number(fixed.rare) || 0) + (Number(fixed.legendary) || 0) + (Number(fixed.mythic) || 0) + (Number(fixed.scope) || 0));
    const qcCache = {
        common: remainder,
        rare: Number(fixed.rare) || 0,
        legendary: Number(fixed.legendary) || 0,
        mythic: Number(fixed.mythic) || 0,
        scope: Number(fixed.scope) || 0
    };
    if (caseType === 'qcCache') {
        return qcCache;
    }
    const mult = BLUEPRINT_CASE_HIGH_TIER_MULT;
    const weights = {
        common: qcCache.common,
        rare: qcCache.rare * mult,
        legendary: qcCache.legendary * mult,
        mythic: qcCache.mythic * mult,
        scope: qcCache.scope * mult
    };
    const total = Object.values(weights).reduce((sum, w) => sum + w, 0);
    if (!(total > 0)) {
        return qcCache;
    }
    const scale = 100 / total;
    return {
        common: weights.common * scale,
        rare: weights.rare * scale,
        legendary: weights.legendary * scale,
        mythic: weights.mythic * scale,
        scope: weights.scope * scale
    };
}

function formatBlueprintOddsPercent(value) {
    const num = Number(value) || 0;
    if (!Number.isFinite(num)) {
        return '0%';
    }
    return `${num.toFixed(2)}%`;
}

function getCaseOddsDisplayLines(caseType) {
    const odds = getCaseOdds(caseType);
    return [
        `Common: ${formatBlueprintOddsPercent(odds.common)}`,
        `Rare: ${formatBlueprintOddsPercent(odds.rare)}`,
        `Legendary: ${formatBlueprintOddsPercent(odds.legendary)}`,
        `Mythic: ${formatBlueprintOddsPercent(odds.mythic)}`,
        `Scope: ${formatBlueprintOddsPercent(odds.scope)}`
    ];
}

const BLUEPRINT_DROP_UNLOCK_RL = {
    C: 1,
    R: 5,
    L: 12,
    M: 25,
    S: 40
};

function isBlueprintDropRarityUnlocked(rarityLetter, researchLevel) {
    const rl = Math.max(0, Math.floor(Number(researchLevel) || 0));
    const key = String(rarityLetter || '').toUpperCase();
    const req = BLUEPRINT_DROP_UNLOCK_RL[key];
    return Number.isFinite(req) ? rl >= req : false;
}

function getQcGainLevel(state = getCanonicalState()) {
    return Math.max(0, Math.min(10, Math.floor(Number(state.scanUpgrades && state.scanUpgrades.qcYieldLvl) || 0)));
}

function getBlueprintTargetFee(caseType, rarity, state = getCanonicalState()) {
    const baseCase = Number(BLUEPRINT_TARGET_BASE_FEE_BY_CASE[caseType]) || 0;
    const baseRarity = Number(BLUEPRINT_TARGET_BASE_FEE_BY_RARITY[rarity]) || 0;
    const qcGainScale = 1 + (getQcGainLevel(state) * 0.5);
    const bp = getActiveBlueprintEffects();
    const mult = Number(bp.targetFeeMult) || 1;
    const fee = baseCase * baseRarity * qcGainScale * mult;
    return Math.ceil(Math.max(0, fee));
}

function getEligibleBlueprintSetsForRarity(rarity, state = getCanonicalState()) {
    const letter = BLUEPRINT_RARITY_TO_LETTER[rarity] || 'C';
    if (!isBlueprintDropRarityUnlocked(letter, state.researchLevel)) {
        return [];
    }
    return BLUEPRINT_CATALOG_BY_RARITY[rarity] || [];
}

function simulateBlueprintCaseOpens(caseType, count = 10000) {
    if (!isBlueprintRngDebugEnabled()) {
        return null;
    }
    const state = getCanonicalState();
    ensureBlueprintBackendState(state);
    const backend = state.blueprints;
    const seedRaw = Math.floor(Number(backend && backend.rngState) || 0);
    const seedStart = Number.isFinite(seedRaw) && seedRaw > 0 ? seedRaw : 1;
    const rng = { seed: seedStart };
    const rand01 = () => {
        rng.seed = (rng.seed * BLUEPRINT_RNG_MULT) % BLUEPRINT_RNG_MOD;
        return rng.seed / BLUEPRINT_RNG_MOD;
    };

    const pitySrc = backend && backend.pity && backend.pity[caseType] ? backend.pity[caseType] : { mythic: 0, scope: 0 };
    const pity = {
        mythic: Math.max(0, Number(pitySrc.mythic) || 0),
        scope: Math.max(0, Number(pitySrc.scope) || 0)
    };
    const counts = { common: 0, rare: 0, legendary: 0, mythic: 0, scope: 0 };
    const equipped = getEquippedBlueprintDef();
    const caseLuck = equipped && equipped.effects ? equipped.effects.caseLuck : null;
    const bp = getActiveBlueprintEffects();
    const pityMult = Number(bp.pityGainMult) || 1;
    const inc = BLUEPRINT_PITY_INCREMENTS[caseType] || BLUEPRINT_PITY_INCREMENTS.qcCache;
    const odds = getCaseOdds(caseType);
    const entries = ['common', 'rare', 'legendary', 'mythic', 'scope'];

    for (let i = 0; i < Math.max(0, Math.floor(Number(count) || 0)); i += 1) {
        let rarity = null;
        if ((Number(pity.scope) || 0) >= BLUEPRINT_PITY_THRESHOLDS.scope) {
            rarity = 'scope';
            pity.scope = 0;
        } else if ((Number(pity.mythic) || 0) >= BLUEPRINT_PITY_THRESHOLDS.mythic) {
            rarity = 'mythic';
            pity.mythic = 0;
        } else {
            const roll = rand01() * 100;
            let acc = 0;
            rarity = 'common';
            for (let j = 0; j < entries.length; j += 1) {
                const key = entries[j];
                acc += Number(odds[key]) || 0;
                if (roll <= acc) {
                    rarity = key;
                    break;
                }
            }
        }

        if (caseLuck && caseLuck.excludeScope && rarity !== 'scope') {
            const chance = caseType === 'qcCache'
                ? Number(caseLuck.qcCacheUpgradeChance) || 0
                : caseType === 'archiveCase'
                    ? Number(caseLuck.archiveCaseUpgradeChance) || 0
                    : 0;
            if (chance > 0 && rand01() < chance) {
                if (rarity === 'common') rarity = 'rare';
                else if (rarity === 'rare') rarity = 'legendary';
                else if (rarity === 'legendary') rarity = 'mythic';
            }
        }

        counts[rarity] = (counts[rarity] || 0) + 1;

        pity.mythic = (Number(pity.mythic) || 0) + (Number(inc.mythic) || 0) * pityMult;
        pity.scope = (Number(pity.scope) || 0) + (Number(inc.scope) || 0) * pityMult;
    }

    // eslint-disable-next-line no-console
    console.log(`[Blueprint RNG] ${caseType} x${formatInt(count)} seed=${seedStart}`);
    // eslint-disable-next-line no-console
    console.table(counts);
    return { counts, seedStart };
}

if (typeof window !== 'undefined') {
    window.simulateBlueprintCaseOpens = simulateBlueprintCaseOpens;
    window.getCaseOddsDisplayLines = getCaseOddsDisplayLines;
}

function pickBlueprintSetForDrop(sets, targetSetKey, state) {
    if (!Array.isArray(sets) || sets.length === 0) {
        return null;
    }
    const target = targetSetKey ? String(targetSetKey) : null;
    if (!target) {
        return sets[blueprintRandInt(state, sets.length)];
    }
    const targetIdx = sets.findIndex((set) => set && set.setKey === target);
    if (targetIdx < 0) {
        return sets[blueprintRandInt(state, sets.length)];
    }
    const totalWeight = 5 + (sets.length - 1) * 1;
    let roll = blueprintRand01(state) * totalWeight;
    for (let i = 0; i < sets.length; i += 1) {
        const weight = i === targetIdx ? 5 : 1;
        roll -= weight;
        if (roll <= 0) {
            return sets[i];
        }
    }
    return sets[targetIdx];
}

function formatPityValue(value) {
    const num = Number(value) || 0;
    if (!Number.isFinite(num)) {
        return '0';
    }
    return Number.isInteger(num) ? formatInt(num) : num.toFixed(1);
}

function openBlueprintChest(chestType) {
    const state = getCanonicalState();
    updateBlueprintUnlocksFromResearchLevel(state);
    ensureBlueprintBackendState(state);
    ensureScannerCraftState(state);
    const backend = state.blueprints;
    const chests = backend && backend.chests ? backend.chests : null;
    if (!chests || chests[chestType] === undefined) {
        return null;
    }
    const available = Math.max(0, Math.floor(Number(chests[chestType]) || 0));
    if (available <= 0) {
        return null;
    }

    // Use deterministic RNG for ALL case outcomes (rarity roll, set pick, slot pick, bonus piece).
    const rng = { seed: getBlueprintRngState(state) };
    const rand01 = () => {
        rng.seed = (rng.seed * BLUEPRINT_RNG_MULT) % BLUEPRINT_RNG_MOD;
        return rng.seed / BLUEPRINT_RNG_MOD;
    };
    const randInt = (maxExclusive) => {
        const max = Math.max(1, Math.floor(Number(maxExclusive) || 1));
        return Math.floor(rand01() * max);
    };

    const pitySrc = backend && backend.pity && backend.pity[chestType] ? backend.pity[chestType] : { mythic: 0, scope: 0 };
    const pity = {
        mythic: Math.max(0, Number(pitySrc.mythic) || 0),
        scope: Math.max(0, Number(pitySrc.scope) || 0)
    };
    let rarity = null;
    let forced = false;
    if ((Number(pity.scope) || 0) >= BLUEPRINT_PITY_THRESHOLDS.scope) {
        rarity = 'scope';
        forced = true;
        pity.scope = 0;
    } else if ((Number(pity.mythic) || 0) >= BLUEPRINT_PITY_THRESHOLDS.mythic) {
        rarity = 'mythic';
        forced = true;
        pity.mythic = 0;
    } else {
        const odds = getCaseOdds(chestType);
        const entries = ['common', 'rare', 'legendary', 'mythic', 'scope'];
        const roll = rand01() * 100;
        let acc = 0;
        rarity = 'common';
        for (let i = 0; i < entries.length; i += 1) {
            const key = entries[i];
            acc += Number(odds[key]) || 0;
            if (roll <= acc) {
                rarity = key;
                break;
            }
        }
    }

    // C3 "extra luck" (exclude Scope, no Encrypted Canister).
    {
        const equipped = getEquippedBlueprintDef();
        const caseLuck = equipped && equipped.effects ? equipped.effects.caseLuck : null;
        if (caseLuck && caseLuck.excludeScope && rarity !== 'scope') {
            const chance = chestType === 'qcCache'
                ? Number(caseLuck.qcCacheUpgradeChance) || 0
                : chestType === 'archiveCase'
                    ? Number(caseLuck.archiveCaseUpgradeChance) || 0
                    : 0;
            if (chance > 0 && rand01() < chance) {
                if (rarity === 'common') rarity = 'rare';
                else if (rarity === 'rare') rarity = 'legendary';
                else if (rarity === 'legendary') rarity = 'mythic';
            }
        }
    }

    // Ensure there is at least one unlocked set for the rolled rarity; fallback to lowest unlocked rarity.
    const rarityOrder = ['common', 'rare', 'legendary', 'mythic', 'scope'];
    let eligibleSets = getEligibleBlueprintSetsForRarity(rarity, state);
    if (!eligibleSets.length) {
        for (let i = 0; i < rarityOrder.length; i += 1) {
            const candidate = rarityOrder[i];
            const pool = getEligibleBlueprintSetsForRarity(candidate, state);
            if (pool.length) {
                rarity = candidate;
                eligibleSets = pool;
                break;
            }
        }
    }
    if (!eligibleSets.length) {
        pushUiToast(REBRAND.blueprints.noUnlocked);
        return null;
    }

    const targetingState = backend && backend.targeting ? backend.targeting : { enabled: false, targetSetKey: null };
    const targetKey = targetingState && targetingState.enabled ? String(targetingState.targetSetKey || '') : '';
    const targetSet = targetKey ? BLUEPRINT_CATALOG.find((set) => set && set.setKey === targetKey) : null;
    let targetingUsed = false;
    let targetingFee = 0;
    let targetKeyForWeights = null;
    if (targetSet && targetSet.rarity === rarity) {
        targetingFee = getBlueprintTargetFee(chestType, rarity, state);
        if (targetingFee > 0 && Math.max(0, Math.floor(Number(state.qcCredits) || 0)) < targetingFee) {
            pushUiToast(REBRAND.errors.targetFee);
            return null;
        }
        targetKeyForWeights = targetSet.setKey;
    }

    const pickSet = (sets, targetKeyValue) => {
        if (!targetKeyValue) {
            return sets[randInt(sets.length)];
        }
        const targetIdx = sets.findIndex((set) => set && set.setKey === targetKeyValue);
        if (targetIdx < 0) {
            return sets[randInt(sets.length)];
        }
        const totalWeight = 5 + (sets.length - 1);
        let roll = rand01() * totalWeight;
        for (let i = 0; i < sets.length; i += 1) {
            const weight = i === targetIdx ? 5 : 1;
            roll -= weight;
            if (roll <= 0) {
                return sets[i];
            }
        }
        return sets[targetIdx];
    };

    const chosenSet = pickSet(eligibleSets, targetKeyForWeights);
    if (!chosenSet) {
        return null;
    }
    const size = chosenSet.sizeN;
    const totalSlots = Math.max(1, size * size);
    const slotNumber = randInt(totalSlots) + 1;
    const x = (slotNumber - 1) % size;
    const y = Math.floor((slotNumber - 1) / size);

    if (targetingFee > 0) {
        state.qcCredits = Math.max(0, Math.floor(Number(state.qcCredits) || 0) - targetingFee);
        targetingUsed = true;
    }

    const ownership = awardBlueprintPieceOwned(chosenSet.setId, x, y, state, rand01);
    const result = addBlueprintPieceToInventory({ setId: chosenSet.setId, rarity, x, y }, state);
    const pieceEntry = state.blueprintInv.pieces[result.uid];
    markBlueprintSetCompletion(chosenSet.setId, state);

    // M2 bonus piece: same rarity, same weighted set selection, no extra targeting fee.
    let bonusPiece = null;
    {
        const bp = getActiveBlueprintEffects();
        const bonusChance = Number(bp.bonusPieceChance) || 0;
        if (bonusChance > 0 && rand01() < bonusChance) {
            const bonusSet = pickSet(eligibleSets, targetKeyForWeights) || chosenSet;
            const bonusSize = bonusSet.sizeN;
            const bonusSlots = Math.max(1, bonusSize * bonusSize);
            const bonusSlotNumber = randInt(bonusSlots) + 1;
            const bonusX = (bonusSlotNumber - 1) % bonusSize;
            const bonusY = Math.floor((bonusSlotNumber - 1) / bonusSize);
            const bonusOwnership = awardBlueprintPieceOwned(bonusSet.setId, bonusX, bonusY, state, rand01);
            const bonusInv = addBlueprintPieceToInventory({ setId: bonusSet.setId, rarity, x: bonusX, y: bonusY }, state);
            markBlueprintSetCompletion(bonusSet.setId, state);
            bonusPiece = {
                setId: bonusSet.setId,
                setName: bonusSet.displayName,
                x: bonusX,
                y: bonusY,
                sealed: state.blueprintInv.pieces[bonusInv.uid] ? Boolean(state.blueprintInv.pieces[bonusInv.uid].sealed) : true,
                duplicate: Boolean(bonusOwnership.isDuplicate),
                duplicateDustAwarded: Math.max(0, Math.floor(Number(bonusOwnership.duplicateDustAwarded) || 0)),
                pieceId: bonusOwnership.pieceId
            };
        }
    }

    // Scanner Craft schem fragments: extra loot line after piece(s) are awarded.
    let schemDrops = null;
    {
        const craft = state.scannerCraft;
        const fragCountRoll = rand01();
        const fragCount = chestType === 'qcCache'
            ? (fragCountRoll < 0.70 ? 0 : fragCountRoll < 0.95 ? 1 : 2)
            : chestType === 'archiveCase'
                ? (fragCountRoll < 0.50 ? 0 : fragCountRoll < 0.85 ? 1 : 2)
                : (fragCountRoll < 0.25 ? 0 : fragCountRoll < 0.70 ? 1 : 2);
        if (craft && craft.schemFrags && fragCount > 0) {
            const focusMap = {
                C1: 'aperture',
                C2: 'aperture',
                R2: 'resolver',
                R3: 'resolver',
                L1: 'drive',
                L3: 'drive',
                M1: 'stabilizer',
                S1: 'cooling'
            };
            const focusKey = targetKeyForWeights && focusMap[targetKeyForWeights] ? focusMap[targetKeyForWeights] : null;
            const baseWeights = { aperture: 20, drive: 25, resolver: 25, stabilizer: 20, cooling: 10 };
            const weights = { ...baseWeights };
            if (focusKey && Object.prototype.hasOwnProperty.call(weights, focusKey)) {
                weights[focusKey] *= 1.5;
            }
            const entries = Object.entries(weights).filter(([, w]) => Number(w) > 0);
            const total = entries.reduce((sum, [, w]) => sum + Number(w), 0);
            const pickType = () => {
                let roll = rand01() * total;
                for (let i = 0; i < entries.length; i += 1) {
                    roll -= Number(entries[i][1]);
                    if (roll <= 0) {
                        return entries[i][0];
                    }
                }
                return entries.length ? entries[entries.length - 1][0] : 'drive';
            };
            const counts = { aperture: 0, drive: 0, resolver: 0, stabilizer: 0, cooling: 0 };
            for (let i = 0; i < fragCount; i += 1) {
                const picked = pickType();
                if (Object.prototype.hasOwnProperty.call(craft.schemFrags, picked)) {
                    craft.schemFrags[picked] = Math.max(0, Math.floor(Number(craft.schemFrags[picked]) || 0)) + 1;
                    counts[picked] = (counts[picked] || 0) + 1;
                }
            }
            const totalAwarded = Object.values(counts).reduce((sum, v) => sum + (Number(v) || 0), 0);
            if (totalAwarded > 0) {
                schemDrops = { total: totalAwarded, counts };
                const nonZero = Object.entries(counts).filter(([, v]) => (Number(v) || 0) > 0);
                if (nonZero.length === 1) {
                    const only = nonZero[0][0];
                    const n = nonZero[0][1];
                    const name = SCANNER_CRAFT_LABELS && SCANNER_CRAFT_LABELS.schematics && SCANNER_CRAFT_LABELS.schematics[only]
                        ? SCANNER_CRAFT_LABELS.schematics[only]
                        : `${only.charAt(0).toUpperCase()}${only.slice(1)} Schematic`;
                    pushUiToast(`+${formatInt(n)} ${name} Fragment${n === 1 ? '' : 's'}`);
                } else {
                    const shortNames = { aperture: 'Aperture', drive: 'Drive', resolver: 'Resolver', stabilizer: 'Stabilizer', cooling: 'Cooling' };
                    const parts = nonZero.map(([k, v]) => `${shortNames[k] || k} x${formatInt(v)}`).join(', ');
                    pushUiToast(`+${formatInt(totalAwarded)} Schematic Fragments (${parts})`);
                }
            }
        }
    }

    // Consume chest now that the open has succeeded.
    chests[chestType] = available - 1;
    state.blueprintInv.chests[chestType] = chests[chestType];

    // Pity gains apply every open (after awarding). If forced, the meter was reset above, then gains are added here.
    {
        const bp = getActiveBlueprintEffects();
        const inc = BLUEPRINT_PITY_INCREMENTS[chestType] || BLUEPRINT_PITY_INCREMENTS.qcCache;
        const pityMult = Number(bp.pityGainMult) || 1;
        pity.mythic = (Number(pity.mythic) || 0) + (Number(inc.mythic) || 0) * pityMult;
        pity.scope = (Number(pity.scope) || 0) + (Number(inc.scope) || 0) * pityMult;
        if (backend.pity && backend.pity[chestType]) {
            backend.pity[chestType].mythic = Math.max(0, Number(pity.mythic) || 0);
            backend.pity[chestType].scope = Math.max(0, Number(pity.scope) || 0);
        }
        state.blueprintInv.pity = backend.pity;
    }

    // Commit deterministic RNG progress for this open.
    backend.rngState = rng.seed;

    scheduleSave();
    if (isBlueprintRngDebugEnabled()) {
        // eslint-disable-next-line no-console
        console.log('[CASE OPEN]', chestType, { rarity, pieceId: ownership.pieceId, setId: chosenSet.setId, slotNumber, rngState: backend.rngState });
    }
    return {
        chestType,
        rarity,
        setId: chosenSet.setId,
        setName: chosenSet.displayName,
        x,
        y,
        slotNumber,
        pieceId: ownership.pieceId,
        sealed: pieceEntry ? Boolean(pieceEntry.sealed) : true,
        duplicate: Boolean(ownership.isDuplicate),
        isDuplicate: Boolean(ownership.isDuplicate),
        duplicateDustAwarded: Math.max(0, Math.floor(Number(ownership.duplicateDustAwarded) || 0)),
        pityForced: forced,
        targetingUsed,
        targetingFee,
        bonusPiece,
        schemDrops
    };
}

function formatBlueprintRarityLabel(rarity) {
    const key = String(rarity || '').toLowerCase();
    if (key === 'scope') return REBRAND.rarityLabels.scope;
    if (key === 'mythic') return REBRAND.rarityLabels.mythic;
    if (key === 'legendary') return REBRAND.rarityLabels.legendary;
    if (key === 'rare') return REBRAND.rarityLabels.rare;
    return REBRAND.rarityLabels.common;
}

function getBlueprintPieceRarity(pieceId) {
    const raw = String(pieceId || '');
    const letter = raw.slice(0, 1).toUpperCase();
    return BLUEPRINT_LETTER_TO_RARITY[letter] || null;
}

function parseBlueprintPieceId(pieceId) {
    const raw = String(pieceId || '');
    const match = raw.match(/^([CRLMS])(\d+)-(\d+)$/i);
    if (!match) {
        return null;
    }
    const rarityLetter = match[1].toUpperCase();
    const setIndex = Math.max(1, Math.floor(Number(match[2]) || 1));
    const slotNumber = Math.max(1, Math.floor(Number(match[3]) || 1));
    return { rarityLetter, setIndex, slotNumber, setKey: makeSetKey(rarityLetter, setIndex) };
}

function canSalvage(pieceId) {
    const state = getCanonicalState();
    ensureBlueprintBackendState(state);
    const owned = state.blueprints.ownedPieces || {};
    const qty = Math.max(0, Math.floor(Number(owned[String(pieceId)]) || 0));
    return qty > 0;
}

function salvageOne(pieceId) {
    const state = getCanonicalState();
    ensureBlueprintBackendState(state);
    const key = String(pieceId || '');
    const owned = state.blueprints.ownedPieces || {};
    const qty = Math.max(0, Math.floor(Number(owned[key]) || 0));
    if (qty <= 0) {
        return { ok: false, dustGained: 0 };
    }
    const rarity = getBlueprintPieceRarity(key);
    const baseDust = rarity ? (BLUEPRINT_DUST_AWARD[rarity] || 0) : 0;
    const bp = getActiveBlueprintEffects();
    const dustMult = Number(bp.dustMult) || 1;
    const baseCount = Math.max(0, Math.floor(Number(baseDust) || 0));
    const extraFloat = baseCount * (dustMult - 1);
    const guaranteedExtra = Math.floor(extraFloat);
    const remainder = extraFloat - guaranteedExtra;
    let dustAward = baseCount + guaranteedExtra + (remainder > 0 && blueprintRand01(state) < remainder ? 1 : 0);
    const bonusChance = Number(bp.salvageBonusDustChance) || 0;
    const bonusFlat = Math.max(0, Math.floor(Number(bp.salvageBonusDustFlat) || 0));
    if (bonusFlat > 0 && bonusChance > 0 && blueprintRand01(state) < bonusChance) {
        dustAward += bonusFlat;
    }
    owned[key] = qty - 1;
    if (owned[key] <= 0) {
        delete owned[key];
    }
    const parsed = parseBlueprintPieceId(key);
    if (parsed && state.blueprintInv && state.blueprintInv.pieces && typeof state.blueprintInv.pieces === 'object') {
        const size = getGridSizeByRarity(parsed.rarityLetter);
        const total = size * size;
        if (parsed.slotNumber >= 1 && parsed.slotNumber <= total) {
            const x = (parsed.slotNumber - 1) % size;
            const y = Math.floor((parsed.slotNumber - 1) / size);
            const uid = `${parsed.setKey}:${x},${y}`;
            const invPiece = state.blueprintInv.pieces[uid];
            if (invPiece && typeof invPiece === 'object') {
                const invQty = Math.max(0, Math.floor(Number(invPiece.qty) || 0));
                if (invQty > 1) {
                    invPiece.qty = invQty - 1;
                } else if (invQty === 1) {
                    invPiece.qty = 0;
                }
                state.blueprintInv.pieces[uid] = invPiece;
            }
        }
    }
    state.blueprints.dust = Math.max(0, Math.floor(Number(state.blueprints.dust) || 0) + Math.max(0, Math.floor(Number(dustAward) || 0)));
    state.blueprintInv.dust = Math.max(0, Math.floor(Number(state.blueprints.dust) || 0));
    scheduleSave();
    return { ok: true, dustGained: Math.max(0, Math.floor(Number(dustAward) || 0)) };
}

function printMissingPiece(rarityLetter, setIndex, slotNumber) {
    const state = getCanonicalState();
    ensureBlueprintBackendState(state);
    const letter = String(rarityLetter || '').toUpperCase();
    const idx = Math.max(1, Math.floor(Number(setIndex) || 1));
    const slot = Math.max(1, Math.floor(Number(slotNumber) || 1));
    const size = getGridSizeByRarity(letter);
    const total = size * size;
    if (!(slot >= 1 && slot <= total)) {
        return { ok: false, reason: 'bounds', pieceId: null };
    }
    const rarity = BLUEPRINT_LETTER_TO_RARITY[letter] || null;
    if (!rarity) {
        return { ok: false, reason: 'rarity', pieceId: null };
    }
    const pieceId = makePieceId(letter, idx, slot);
    const owned = state.blueprints.ownedPieces || {};
    const qty = Math.max(0, Math.floor(Number(owned[pieceId]) || 0));
    if (qty < 0) {
        return { ok: false, reason: 'state', pieceId };
    }
    const bp = getActiveBlueprintEffects();
    const baseCost = BLUEPRINT_PRINT_DUST_COST[rarity] || 0;
    const cost = Math.ceil(Math.max(0, Number(baseCost) || 0) * (Number(bp.printCostMult) || 1));
    const dust = Math.max(0, Math.floor(Number(state.blueprints.dust) || 0));
    if (dust < cost) {
        return { ok: false, reason: 'dust', pieceId, cost };
    }
    state.blueprints.dust = dust - cost;
    state.blueprintInv.dust = Math.max(0, Math.floor(Number(state.blueprints.dust) || 0));
    owned[pieceId] = qty + 1;

    const setId = makeSetKey(letter, idx);
    const x = (slot - 1) % size;
    const y = Math.floor((slot - 1) / size);
    addBlueprintPieceToInventory({ setId, rarity, x, y }, state);
    markBlueprintSetCompletion(setId, state);
    scheduleSave();
    return { ok: true, pieceId, cost };
}

function renderBlueprintsOverlay() {
    if (!blueprintsContentEl) {
        return;
    }
    ensureBlueprintEquipUi();
    const state = getCanonicalState();
    updateBlueprintUnlocksFromResearchLevel(state);
    const unlockedTiers = getUnlockedFragmentTiers(state.researchLevel);
    const fragments = state.fragments || {};
    const chestCounts = state.blueprintInv && state.blueprintInv.chests ? state.blueprintInv.chests : { qcCache: 0, archiveCase: 0, encryptedCanister: 0 };
    const rarity = BLUEPRINT_RARITIES.includes(blueprintsActiveRarity) ? blueprintsActiveRarity : 'common';
    blueprintsActiveRarity = rarity;

    const setsForRarity = BLUEPRINT_CATALOG_BY_RARITY[rarity] || [];
    if (!blueprintsSelectedSetId || !setsForRarity.some((set) => set.setId === blueprintsSelectedSetId)) {
        blueprintsSelectedSetId = setsForRarity.length ? setsForRarity[0].setId : null;
    }
    const selectedSet = blueprintsSelectedSetId ? getBlueprintSetById(blueprintsSelectedSetId) : null;
    const selectedSetState = selectedSet ? state.blueprintSets[selectedSet.setId] : null;
    const setUsable = selectedSet ? isBlueprintSetUsable(selectedSet.setId, state) : false;

    const dustAmount = state.blueprintInv ? Math.max(0, Math.floor(Number(state.blueprintInv.dust) || 0)) : 0;

    const craftBox = (type, title, tier, cost, gateOk) => {
        const available = Math.max(0, Math.floor(Number(fragments[tier]) || 0));
        const canAfford = available >= cost;
        const disabled = !(canAfford && gateOk);
        const have = Math.max(0, Math.floor(Number(chestCounts[type]) || 0));
        return `
            <div class="blueprints-craft-box">
                <div class="blueprints-row">
                    <div class="blueprints-craft-name">${title}</div>
                    <div class="blueprints-craft-cost">x${formatInt(have)}</div>
                </div>
                <div class="blueprints-craft-cost">${formatInt(cost)}x ${tier.toUpperCase()}</div>
                <button type="button" class="buy-button" data-blueprint-action="craft-chest" data-chest="${type}" ${disabled ? 'disabled aria-disabled="true"' : ''}>Craft</button>
            </div>
        `;
    };

    const canArchiveTier = true;
    const canEncryptedTier = Boolean(unlockedTiers.t5);

    const tabs = BLUEPRINT_RARITIES.map((key) => {
        const cls = key === rarity ? 'blueprints-tab is-active' : 'blueprints-tab';
        return `<button type="button" class="${cls}" data-blueprint-action="set-rarity" data-rarity="${key}">${formatBlueprintRarityLabel(key)}</button>`;
    }).join('');

    const query = String(blueprintsSearchQuery || '').trim().toLowerCase();
    const filteredSets = setsForRarity.filter((set) => !query || set.displayName.toLowerCase().includes(query));

    const setListMarkup = filteredSets.map((set) => {
        const progress = getBlueprintSetProgress(set.setId, state);
        const unlocked = isBlueprintSetUnlocked(set.setId, state);
        const usableRl = getBlueprintRarityUsableLevel(set.rarity);
        const unlockRl = getBlueprintSetUnlockRequirementLevel(set.setId, state);
        const completed = Boolean(markBlueprintSetCompletion(set.setId, state));
        const locked = !(unlocked && state.researchLevel >= usableRl);
        const lockLabel = locked ? `LOCKED RL ${formatInt(Math.max(usableRl, unlockRl))}` : (completed ? 'COMPLETED' : '');
        const btnCls = set.setId === blueprintsSelectedSetId ? 'blueprints-set-btn is-active' : 'blueprints-set-btn';
        return `
            <button type="button" class="${btnCls}" data-blueprint-action="select-set" data-set-id="${set.setId}">
                <div>${set.displayName}</div>
                <div class="blueprints-set-meta">
                    <span>${formatInt(progress.owned)} / ${formatInt(progress.total)}</span>
                    <span class="${locked ? 'blueprints-lock' : ''}">${lockLabel}</span>
                </div>
            </button>
        `;
    }).join('');

    let gridMarkup = '<div class="blueprints-card"><div class="details-placeholder"><p class="placeholder-title">Select a set to view.</p></div></div>';
    let piecesMarkup = '';

    if (selectedSet && selectedSetState) {
        const cols = selectedSet.sizeN;
        const rows = selectedSet.sizeM;
        const placed = selectedSetState.placed || {};
        const cells = [];
        for (let y = 0; y < rows; y += 1) {
            for (let x = 0; x < cols; x += 1) {
                const key = `${x},${y}`;
                const filled = Boolean(placed[key]);
                const cls = filled ? 'blueprints-cell is-filled' : 'blueprints-cell';
                const title = filled ? `${selectedSet.displayName} (${x + 1},${y + 1})` : `Needs: ${selectedSet.displayName} piece (${x + 1},${y + 1})`;
                cells.push(`<div class="${cls}" data-blueprint-cell="true" data-x="${x}" data-y="${y}" title="${title}">${filled ? '✓' : ''}</div>`);
            }
        }
        const completed = Boolean(markBlueprintSetCompletion(selectedSet.setId, state));
        const bp = getActiveBlueprintEffects();
        const printBase = BLUEPRINT_PRINT_DUST_COST[selectedSet.rarity] || 0;
        const printCost = Math.ceil(Math.max(0, Number(printBase) || 0) * (Number(bp.printCostMult) || 1));
        const canPrint = setUsable && dustAmount >= printCost;
        const parsed = parseBlueprintSetKey(selectedSet.setId);
        const slot1 = getEquippedSlot1Value(state);
        const isEquipped = Boolean(parsed && slot1 && slot1.rarity === parsed.rarityLetter && slot1.setIndex === parsed.setIndex);
        const statusLabel = !setUsable ? 'SEALED' : isEquipped ? 'EQUIPPED' : (completed ? 'COMPLETED' : '');
        const effectLines = Array.isArray(selectedSet.descriptionLines) && selectedSet.descriptionLines.length
            ? selectedSet.descriptionLines.map((line) => `<div class="card-line">${escapeHtml(line)}</div>`).join('')
            : '';
        const missing = getBlueprintMissingCoords(selectedSet.setId, state);
        const printHint = missing.length ? `Print Missing (${formatInt(printCost)} ${REBRAND.currencies.toner})` : 'All pieces owned';
        const printDisabled = !(missing.length && canPrint);
        const printPicker = blueprintPrintMode && setUsable && missing.length
            ? `<div class="blueprints-card blueprints-mt-12">
                    <p class="eyebrow small">Pick Missing</p>
                    <div class="blueprints-pieces">
                        ${missing.slice(0, 80).map((entry) => `<button type="button" class="buy-button" data-blueprint-action="print-missing" data-x="${entry.x}" data-y="${entry.y}">(${entry.x + 1},${entry.y + 1})</button>`).join('')}
                    </div>
               </div>`
            : '';
        gridMarkup = `
            <div class="blueprints-card">
                <div class="blueprints-header">
                    <div class="blueprints-title">${selectedSet.displayName}</div>
                    <div class="blueprints-set-meta">
                        <span>${statusLabel}</span>
                    </div>
                </div>
                <div id="blueprints-grid" class="blueprints-grid" data-cols="${cols}">
                    ${cells.join('')}
                </div>
                <div class="blueprints-row blueprints-mt-12">
                    <button type="button" class="buy-button" data-blueprint-action="autoplace" ${setUsable ? '' : 'disabled aria-disabled="true"'}>Autoplace</button>
                    <button type="button" class="buy-button" data-blueprint-action="toggle-print" ${printDisabled ? 'disabled aria-disabled="true"' : ''}>${printHint}</button>
                </div>
                ${effectLines ? `
                    <div class="blueprints-card blueprints-mt-12">
                        <p class="eyebrow small">Effects</p>
                        ${effectLines}
                    </div>
                ` : ''}
                ${printPicker}
            </div>
        `;

        const parsedSet = parseBlueprintSetKey(selectedSet.setId);
        const rarityLetter = parsedSet ? parsedSet.rarityLetter : null;
        const setIndex = parsedSet ? parsedSet.setIndex : 0;
        const size = rarityLetter ? getSetGridSize(rarityLetter) : 0;
        const totalSlots = size > 0 ? size * size : 0;
        const ownedRows = [];
        let totalOwnedForSet = 0;
        if (rarityLetter && setIndex > 0 && totalSlots > 0) {
            for (let slot = 1; slot <= totalSlots; slot += 1) {
                const pieceId = makePieceId(rarityLetter, setIndex, slot);
                const count = getPieceCount(pieceId);
                totalOwnedForSet += count;
                const ownedClass = count >= 1 ? 'is-owned' : 'is-missing';
                ownedRows.push(`
                    <div class="bp-piece-owned-row">
                        <div class="bp-piece-owned ${ownedClass}">${pieceId}</div>
                        <div class="bp-piece-owned-count">x${formatInt(count)}</div>
                    </div>
                `);
            }
        }

        const ownedListMarkup = ownedRows.length
            ? `
                ${totalOwnedForSet === 0 ? '<div class="bp-piece-owned-empty-hint">No template pieces yet.</div>' : ''}
                <div class="bp-piece-owned-list" role="region" aria-label="Pieces owned">
                    <div class="bp-piece-owned-scroll">
                        ${ownedRows.join('')}
                    </div>
                </div>
            `
            : '<div class="bp-piece-owned-empty-hint">Select a set to view.</div>';

        const piecesCardClass = totalOwnedForSet === 0 ? 'blueprints-card blueprints-pieces-card is-empty' : 'blueprints-card blueprints-pieces-card';
        piecesMarkup = `
            <div class="${piecesCardClass}" style="margin-top: 12px;">
                <p class="eyebrow small">Pieces</p>
                ${ownedListMarkup}
            </div>
        `;
    }

    blueprintsContentEl.innerHTML = `
        <div class="blueprints-header">
            <h2 class="blueprints-title">${REBRAND.blueprints.title}</h2>
            <div class="blueprints-craft-cost">${REBRAND.currencies.toner} ${formatInt(dustAmount)}</div>
        </div>
        <div class="blueprints-craft-row">
            ${craftBox('qcCache', REBRAND.blueprints.caseNames.qcCache, 't1', 64, true)}
            ${craftBox('archiveCase', REBRAND.blueprints.caseNames.archiveCase, 't3', 64, canArchiveTier)}
            ${craftBox('encryptedCanister', REBRAND.blueprints.caseNames.encryptedCanister, 't5', 64, canEncryptedTier)}
        </div>
        <div class="blueprints-tabs" role="tablist" aria-label="Template rarities">${tabs}</div>
        <div class="blueprints-grid-layout blueprints-mt-14">
            <div>
                <input id="blueprints-search" class="blueprints-search" type="text" placeholder="Search sets..." value="${escapeHtml(blueprintsSearchQuery || '')}" />
                <div class="blueprints-set-list" id="blueprints-set-list">${setListMarkup || ''}</div>
                ${piecesMarkup}
            </div>
            <div>
                ${gridMarkup}
            </div>
        </div>
    `;

    const gridEl = blueprintsContentEl.querySelector('#blueprints-grid');
    if (gridEl) {
        const cols = Math.max(1, Math.floor(Number(gridEl.dataset.cols) || 1));
        gridEl.style.gridTemplateColumns = `repeat(${cols}, 38px)`;
    }

    renderBlueprintEquipSlotsDock();
}

function mountBlueprintInventoryOverlay() {
    if (!blueprintInventoryContentEl || blueprintInventoryMounted) {
        return;
    }

    const root = document.createElement('div');
    root.className = 'blueprint-inv-root';

    const header = document.createElement('div');
    header.className = 'blueprint-inv-header';
    const title = document.createElement('div');
    title.className = 'blueprint-inv-title';
    title.textContent = 'INVENTORY';
    const dustChip = document.createElement('div');
    dustChip.className = 'blueprint-inv-chip';
    dustChip.innerHTML = `<span class="blueprint-inv-chip-label">TONER DUST</span><span class="blueprint-inv-chip-value" id="blueprint-inv-dust">0</span>`;
    header.appendChild(title);
    header.appendChild(dustChip);

    const layout = document.createElement('div');
    layout.className = 'blueprint-inv-layout';

    const left = document.createElement('div');
    left.className = 'blueprint-inv-left';
    left.innerHTML = `
        <div class="blueprint-inv-section-title">CHESTS</div>
        <div class="blueprint-inv-chest-list" id="blueprint-inv-chest-list"></div>
    `;

    const right = document.createElement('div');
    right.className = 'blueprint-inv-right';
    right.innerHTML = `
        <div class="blueprint-inv-card blueprint-inv-details">
            <div class="blueprint-inv-details-head">
                <div class="blueprint-inv-details-title" id="blueprint-inv-chest-title">${REBRAND.blueprints.caseNames.qcCache}</div>
                <div class="blueprint-inv-details-flavor" id="blueprint-inv-chest-flavor">A lightweight cache tuned for early signals.</div>
            </div>

            <div class="blueprint-inv-target">
                <div class="blueprint-inv-target-row">
                    <div class="blueprint-inv-target-label">TARGET</div>
                    <div class="blueprint-inv-target-pill">
                        <select id="blueprint-target-select" class="blueprint-inv-target-select" aria-label="Target blueprint set"></select>
                        <button type="button" class="blueprint-inv-target-trigger" id="blueprint-target-trigger" data-blueprint-action="toggle-target-dropdown" aria-haspopup="listbox" aria-expanded="false">
                            <span class="blueprint-inv-target-trigger-text" id="blueprint-target-trigger-text">Target: None</span>
                        </button>
                    </div>
                </div>
                <div class="blueprint-inv-target-fee" id="blueprint-inv-target-fee">Target fee: —</div>
            </div>

            <div class="blueprint-inv-pity">
                <div class="blueprint-inv-pity-row">
                    <div class="blueprint-inv-pity-label">MYTHIC</div>
                    <div class="blueprint-inv-pity-bar"><div class="blueprint-inv-pity-fill" id="blueprint-inv-mythic-fill"></div></div>
                    <div class="blueprint-inv-pity-value" id="blueprint-inv-mythic-text">0 / 1500</div>
                </div>
                <div class="blueprint-inv-pity-row">
                    <div class="blueprint-inv-pity-label">SCOPE</div>
                    <div class="blueprint-inv-pity-bar"><div class="blueprint-inv-pity-fill blueprint-inv-pity-fill-scope" id="blueprint-inv-scope-fill"></div></div>
                    <div class="blueprint-inv-pity-value" id="blueprint-inv-scope-text">0 / 5000</div>
                </div>
            </div>

            <button type="button" class="buy-button blueprint-inv-open" id="blueprint-inv-open" data-blueprint-action="open-chest" data-chest="qcCache">OPEN</button>
        </div>
    `;

    const revealLayer = document.createElement('div');
    revealLayer.className = 'blueprint-inv-reveal-layer';
    revealLayer.setAttribute('aria-hidden', 'true');
    revealLayer.innerHTML = `
        <div class="blueprint-inv-reveal-card" role="dialog" aria-modal="true" aria-label="Template Reveal">
            <div class="blueprint-inv-reveal-top">
                <div class="blueprint-inv-reveal-badge" id="blueprint-inv-reveal-badge">REVEAL</div>
                <div class="blueprint-inv-reveal-sealed" id="blueprint-inv-reveal-sealed"></div>
            </div>
            <div class="blueprint-inv-reveal-main" id="blueprint-inv-reveal-main">${REBRAND.blueprints.revealOpening}</div>
            <button type="button" class="buy-button blueprint-inv-reveal-ok" data-blueprint-action="close-reveal">OK</button>
        </div>
    `;

    layout.appendChild(left);
    layout.appendChild(right);
    root.appendChild(header);
    root.appendChild(layout);
    if (blueprintInventoryWindow) {
        blueprintInventoryWindow.appendChild(revealLayer);
    } else {
        root.appendChild(revealLayer);
    }

    blueprintInventoryContentEl.innerHTML = '';
    blueprintInventoryContentEl.appendChild(root);

    let dropdownLayer = null;
    if (blueprintInventoryWindow) {
        dropdownLayer = blueprintInventoryWindow.querySelector('#invDropdownLayer');
        if (!dropdownLayer) {
            dropdownLayer = document.createElement('div');
            dropdownLayer.id = 'invDropdownLayer';
            dropdownLayer.className = 'blueprint-inv-dropdown-layer';
            blueprintInventoryWindow.appendChild(dropdownLayer);
        }
    }

    const dropdown = document.createElement('div');
    dropdown.className = 'blueprint-inv-target-dropdown';
    dropdown.id = 'blueprint-target-dropdown';
    dropdown.setAttribute('role', 'listbox');
    dropdown.setAttribute('tabindex', '-1');
    dropdown.setAttribute('aria-hidden', 'true');
    if (dropdownLayer) {
        dropdownLayer.appendChild(dropdown);
    } else if (blueprintInventoryWindow) {
        blueprintInventoryWindow.appendChild(dropdown);
    }

    const chestList = root.querySelector('#blueprint-inv-chest-list');
    const chestDefs = [
        { type: 'qcCache', name: REBRAND.blueprints.caseNames.qcCache, flavor: 'A fresh bundle of receipt paper.' },
        { type: 'archiveCase', name: REBRAND.blueprints.caseNames.archiveCase, flavor: 'A crate packed with premium ink stock.' },
        { type: 'encryptedCanister', name: REBRAND.blueprints.caseNames.encryptedCanister, flavor: 'A sealed service canister with rare finds.' }
    ];
    const chestEls = {};
    if (chestList) {
        const frag = document.createDocumentFragment();
        chestDefs.forEach((def) => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'blueprint-inv-chest';
            btn.dataset.blueprintAction = 'select-chest';
            btn.dataset.chest = def.type;
            btn.innerHTML = `
                <div class="blueprint-inv-chest-top">
                    <div class="blueprint-inv-chest-name">${def.name}</div>
                    <div class="blueprint-inv-chest-count" data-chest-count>×0</div>
                </div>
                <div class="blueprint-inv-chest-pity">
                    <div class="blueprint-inv-chest-pity-row">
                        <div class="blueprint-inv-chest-pity-label">MYTHIC</div>
                        <div class="blueprint-inv-chest-pity-bar"><div class="blueprint-inv-chest-pity-fill" data-mythic-fill></div></div>
                        <div class="blueprint-inv-chest-pity-value" data-mythic-text>0/1500</div>
                    </div>
                    <div class="blueprint-inv-chest-pity-row">
                        <div class="blueprint-inv-chest-pity-label">SCOPE</div>
                        <div class="blueprint-inv-chest-pity-bar"><div class="blueprint-inv-chest-pity-fill blueprint-inv-chest-pity-fill-scope" data-scope-fill></div></div>
                        <div class="blueprint-inv-chest-pity-value" data-scope-text>0/5000</div>
                    </div>
                </div>
            `;
            chestEls[def.type] = {
                btn,
                count: btn.querySelector('[data-chest-count]'),
                mythicFill: btn.querySelector('[data-mythic-fill]'),
                mythicText: btn.querySelector('[data-mythic-text]'),
                scopeFill: btn.querySelector('[data-scope-fill]'),
                scopeText: btn.querySelector('[data-scope-text]')
            };
            frag.appendChild(btn);
        });
        chestList.appendChild(frag);
    }

    blueprintInventoryEls = {
        root,
        dust: root.querySelector('#blueprint-inv-dust'),
        chestTitle: root.querySelector('#blueprint-inv-chest-title'),
        chestFlavor: root.querySelector('#blueprint-inv-chest-flavor'),
        targetSelect: root.querySelector('#blueprint-target-select'),
        targetTrigger: root.querySelector('#blueprint-target-trigger'),
        targetTriggerText: root.querySelector('#blueprint-target-trigger-text'),
        dropdownLayer,
        targetDropdown: dropdown,
        targetFee: root.querySelector('#blueprint-inv-target-fee'),
        mythicFill: root.querySelector('#blueprint-inv-mythic-fill'),
        mythicText: root.querySelector('#blueprint-inv-mythic-text'),
        scopeFill: root.querySelector('#blueprint-inv-scope-fill'),
        scopeText: root.querySelector('#blueprint-inv-scope-text'),
        openBtn: root.querySelector('#blueprint-inv-open'),
        revealLayer,
        revealBadge: root.querySelector('#blueprint-inv-reveal-badge'),
        revealSealed: root.querySelector('#blueprint-inv-reveal-sealed'),
        revealMain: root.querySelector('#blueprint-inv-reveal-main'),
        chestDefs,
        chestEls
    };

    blueprintInventoryMounted = true;
    lastBlueprintInventoryOptionsKey = '';
}

function updateBlueprintInventoryOverlayUi() {
    if (!blueprintInventoryEls) {
        return;
    }

    const state = getCanonicalState();
    updateBlueprintUnlocksFromResearchLevel(state);
    const inv = state.blueprintInv;
    const chests = inv && inv.chests ? inv.chests : { qcCache: 0, archiveCase: 0, encryptedCanister: 0 };
    const dustAmount = inv ? Math.max(0, Math.floor(Number(inv.dust) || 0)) : 0;
    const target = state.blueprintTargetSetId || '';
    const pity = inv && inv.pity ? inv.pity : null;

    if (blueprintInventoryEls.dust) {
        blueprintInventoryEls.dust.textContent = formatInt(dustAmount);
    }

    const selectedChest = (blueprintInventorySelectedChest === 'archiveCase' || blueprintInventorySelectedChest === 'encryptedCanister')
        ? blueprintInventorySelectedChest
        : 'qcCache';
    const selectedDef = blueprintInventoryEls.chestDefs.find((def) => def.type === selectedChest) || blueprintInventoryEls.chestDefs[0];

    const unlockedSets = BLUEPRINT_CATALOG.filter((set) => isBlueprintSetUsable(set.setId, state));
    const optionsKey = `${target}|${unlockedSets.map((s) => s.setId).join(',')}`;
    if (blueprintInventoryEls.targetSelect) {
        if (optionsKey !== lastBlueprintInventoryOptionsKey) {
            const frag = document.createDocumentFragment();
            const optNone = document.createElement('option');
            optNone.value = '';
            optNone.textContent = 'Target: None';
            frag.appendChild(optNone);
            unlockedSets.forEach((set) => {
                const opt = document.createElement('option');
                opt.value = set.setId;
                opt.textContent = set.displayName;
                frag.appendChild(opt);
            });
            blueprintInventoryEls.targetSelect.innerHTML = '';
            blueprintInventoryEls.targetSelect.appendChild(frag);
            lastBlueprintInventoryOptionsKey = optionsKey;
        }
        blueprintInventoryEls.targetSelect.value = target;
    }

    Object.keys(blueprintInventoryEls.chestEls).forEach((type) => {
        const el = blueprintInventoryEls.chestEls[type];
        if (!el) {
            return;
        }
        el.btn.classList.toggle('is-active', type === selectedChest);
        const count = Math.max(0, Math.floor(Number(chests[type]) || 0));
        if (el.count) el.count.textContent = `×${formatInt(count)}`;
        const p = pity && pity[type] ? pity[type] : { mythic: 0, scope: 0 };
        const mRatio = Math.max(0, Math.min(1, (Number(p.mythic) || 0) / BLUEPRINT_PITY_THRESHOLDS.mythic));
        const sRatio = Math.max(0, Math.min(1, (Number(p.scope) || 0) / BLUEPRINT_PITY_THRESHOLDS.scope));
        if (el.mythicFill) el.mythicFill.style.width = `${(mRatio * 100).toFixed(2)}%`;
        if (el.scopeFill) el.scopeFill.style.width = `${(sRatio * 100).toFixed(2)}%`;
        if (el.mythicText) el.mythicText.textContent = `${formatPityValue(p.mythic)} / ${formatInt(BLUEPRINT_PITY_THRESHOLDS.mythic)}`;
        if (el.scopeText) el.scopeText.textContent = `${formatPityValue(p.scope)} / ${formatInt(BLUEPRINT_PITY_THRESHOLDS.scope)}`;
    });

    const selectedPity = pity && pity[selectedChest] ? pity[selectedChest] : { mythic: 0, scope: 0 };
    const mythicRatio = Math.max(0, Math.min(1, (Number(selectedPity.mythic) || 0) / BLUEPRINT_PITY_THRESHOLDS.mythic));
    const scopeRatio = Math.max(0, Math.min(1, (Number(selectedPity.scope) || 0) / BLUEPRINT_PITY_THRESHOLDS.scope));

    if (blueprintInventoryEls.chestTitle) blueprintInventoryEls.chestTitle.textContent = selectedDef ? selectedDef.name : REBRAND.blueprints.caseNames.qcCache;
    if (blueprintInventoryEls.chestFlavor) blueprintInventoryEls.chestFlavor.textContent = selectedDef ? selectedDef.flavor : '';

    const targetSet = target ? getBlueprintSetById(target) : null;
    const fee = targetSet ? getBlueprintTargetFee(selectedChest, targetSet.rarity, state) : 0;
    const qc = Math.max(0, Math.floor(Number(state.qcCredits) || 0));
    const feeOk = !fee || qc >= fee;
    if (blueprintInventoryEls.targetFee) {
        blueprintInventoryEls.targetFee.textContent = targetSet
            ? `Target fee: ${formatInt(fee)} QC${feeOk ? '' : ' (insufficient QC)'}`
            : 'Target fee: —';
        blueprintInventoryEls.targetFee.classList.toggle('is-insufficient', Boolean(targetSet && !feeOk));
    }
    if (blueprintInventoryEls.targetTriggerText) {
        blueprintInventoryEls.targetTriggerText.textContent = targetSet ? `Target: ${targetSet.displayName}` : 'Target: None';
    }

    if (blueprintInventoryEls.mythicText) blueprintInventoryEls.mythicText.textContent = `${formatPityValue(selectedPity.mythic)} / ${formatInt(BLUEPRINT_PITY_THRESHOLDS.mythic)}`;
    if (blueprintInventoryEls.scopeText) blueprintInventoryEls.scopeText.textContent = `${formatPityValue(selectedPity.scope)} / ${formatInt(BLUEPRINT_PITY_THRESHOLDS.scope)}`;
    if (blueprintInventoryEls.mythicFill) blueprintInventoryEls.mythicFill.style.width = `${(mythicRatio * 100).toFixed(2)}%`;
    if (blueprintInventoryEls.scopeFill) blueprintInventoryEls.scopeFill.style.width = `${(scopeRatio * 100).toFixed(2)}%`;

    const selectedCount = Math.max(0, Math.floor(Number(chests[selectedChest]) || 0));
    if (blueprintInventoryEls.openBtn) {
        blueprintInventoryEls.openBtn.dataset.chest = selectedChest;
        blueprintInventoryEls.openBtn.disabled = selectedCount <= 0 || blueprintOpeningState.isOpening || isChestRevealAnimating;
        blueprintInventoryEls.openBtn.setAttribute('aria-disabled', blueprintInventoryEls.openBtn.disabled ? 'true' : 'false');
        blueprintInventoryEls.openBtn.textContent = selectedCount > 0 ? `OPEN (×${formatInt(selectedCount)})` : 'OPEN';
    }

    if (blueprintInventoryEls.revealLayer) {
        blueprintInventoryEls.revealLayer.classList.remove('is-visible', 'is-opening');
        blueprintInventoryEls.revealLayer.setAttribute('aria-hidden', 'true');
    }
}

function renderBlueprintInventoryOverlay() {
    if (!blueprintInventoryContentEl) {
        return;
    }
    mountBlueprintInventoryOverlay();
    if (blueprintInventoryEls) {
        updateBlueprintInventoryOverlayUi();
        return;
    }
    const state = getCanonicalState();
    updateBlueprintUnlocksFromResearchLevel(state);
    const inv = state.blueprintInv;
    const chests = inv && inv.chests ? inv.chests : { qcCache: 0, archiveCase: 0, encryptedCanister: 0 };
    const dustAmount = inv ? Math.max(0, Math.floor(Number(inv.dust) || 0)) : 0;
    const target = state.blueprintTargetSetId || '';
    const unlockedOptions = BLUEPRINT_CATALOG
        .filter((set) => isBlueprintSetUsable(set.setId, state))
        .map((set) => `<option value="${set.setId}" ${set.setId === target ? 'selected' : ''}>${set.displayName}</option>`);
    const options = [`<option value="">Target: None</option>`].concat(unlockedOptions).join('');
    const targetSet = target ? getBlueprintSetById(target) : null;
    const fee = targetSet ? getBlueprintTargetFee(blueprintInventorySelectedChest || 'qcCache', targetSet.rarity, state) : 0;
    const qc = Math.max(0, Math.floor(Number(state.qcCredits) || 0));
    const feeOk = !fee || qc >= fee;

    const pity = inv && inv.pity ? inv.pity : null;
    const chestPity = (type) => {
        const entry = pity && pity[type] ? pity[type] : { mythic: 0, scope: 0 };
        return `
            <div class="blueprints-craft-cost">Mythic pity: ${formatPityValue(entry.mythic)} / ${formatInt(BLUEPRINT_PITY_THRESHOLDS.mythic)}</div>
            <div class="blueprints-craft-cost">Scope pity: ${formatPityValue(entry.scope)} / ${formatInt(BLUEPRINT_PITY_THRESHOLDS.scope)}</div>
        `;
    };

    const reveal = blueprintOpeningState.reveal;
    const revealMarkup = reveal
        ? `
            <div class="blueprints-reveal">
                <div class="blueprints-row">
                    <div class="blueprints-craft-name">REVEAL</div>
                    <div class="blueprints-craft-cost">${formatBlueprintRarityLabel(reveal.rarity)}${reveal.sealed ? ' — SEALED' : ''}</div>
                </div>
                <div class="blueprints-craft-cost">${reveal.setName} (${reveal.x + 1},${reveal.y + 1})${reveal.duplicate ? ' (DUPLICATE)' : ''}</div>
                <button type="button" class="buy-button" data-blueprint-action="close-reveal">OK</button>
            </div>
        `
        : '';

    const openingMarkup = blueprintOpeningState.isOpening
        ? `<div class="blueprints-reveal"><div class="blueprints-craft-name">${REBRAND.blueprints.revealOpening}</div></div>`
        : '';

    blueprintInventoryContentEl.innerHTML = `
        <div class="blueprints-header">
            <h2 class="blueprints-title">${REBRAND.blueprints.inventoryTitle}</h2>
            <div class="blueprints-craft-cost">${REBRAND.currencies.toner} ${formatInt(dustAmount)}</div>
        </div>
        <div class="blueprints-card">
            <div class="blueprints-row">
                <label class="blueprints-craft-cost" for="blueprint-target-select">Target</label>
                <select id="blueprint-target-select" class="blueprints-search">${options}</select>
            </div>
            <div class="blueprints-craft-cost">${targetSet ? `Target fee: ${formatInt(fee)} QC${feeOk ? '' : ' (insufficient QC)'}` : 'Target fee: —'}</div>
        </div>
        <div class="blueprints-craft-row blueprints-mt-14">
            <div class="blueprints-craft-box">
                <div class="blueprints-row">
                    <div class="blueprints-craft-name">${REBRAND.blueprints.caseNames.qcCache}</div>
                    <div class="blueprints-craft-cost">x${formatInt(chests.qcCache)}</div>
                </div>
                ${chestPity('qcCache')}
                <button type="button" class="buy-button" data-blueprint-action="open-chest" data-chest="qcCache" ${chests.qcCache > 0 && !blueprintOpeningState.isOpening ? '' : 'disabled aria-disabled="true"'}>Open</button>
            </div>
            <div class="blueprints-craft-box">
                <div class="blueprints-row">
                    <div class="blueprints-craft-name">${REBRAND.blueprints.caseNames.archiveCase}</div>
                    <div class="blueprints-craft-cost">x${formatInt(chests.archiveCase)}</div>
                </div>
                ${chestPity('archiveCase')}
                <button type="button" class="buy-button" data-blueprint-action="open-chest" data-chest="archiveCase" ${chests.archiveCase > 0 && !blueprintOpeningState.isOpening ? '' : 'disabled aria-disabled="true"'}>Open</button>
            </div>
            <div class="blueprints-craft-box">
                <div class="blueprints-row">
                    <div class="blueprints-craft-name">${REBRAND.blueprints.caseNames.encryptedCanister}</div>
                    <div class="blueprints-craft-cost">x${formatInt(chests.encryptedCanister)}</div>
                </div>
                ${chestPity('encryptedCanister')}
                <button type="button" class="buy-button" data-blueprint-action="open-chest" data-chest="encryptedCanister" ${chests.encryptedCanister > 0 && !blueprintOpeningState.isOpening ? '' : 'disabled aria-disabled="true"'}>Open</button>
            </div>
        </div>
        <div class="blueprints-mt-14">
            ${openingMarkup}
            ${revealMarkup}
        </div>
    `;
}

function escapeHtml(value) {
    return String(value || '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/\"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

function getResearchXpToNext(level) {
    const safeLevel = Math.max(1, Math.floor(Number(level) || 1));
    return 100 * (safeLevel * safeLevel);
}

function ensureResearchState() {
    const state = getCanonicalState();
    ensureScannerCraftState(state);
    if (!state.fragments || typeof state.fragments !== 'object') {
        state.fragments = normalizeFragments(null);
    } else {
        state.fragments = normalizeFragments(state.fragments);
    }
    if (!state.scanUpgrades || typeof state.scanUpgrades !== 'object') {
        state.scanUpgrades = normalizeScanUpgrades(null);
    } else {
        state.scanUpgrades = normalizeScanUpgrades(state.scanUpgrades);
    }
    state.researchXp = Math.max(0, Number(state.researchXp) || 0);
    state.researchLevel = Math.max(1, Math.floor(Number(state.researchLevel) || 1));
    state.qcCredits = Math.max(0, Number(state.qcCredits) || 0);
    return state;
}

function applyResearchLevelUps(state) {
    const safeState = state || ensureResearchState();
    let leveled = false;
    while (true) {
        const needed = getResearchXpToNext(safeState.researchLevel);
        if (safeState.researchXp < needed) {
            break;
        }
        safeState.researchXp -= needed;
        safeState.researchLevel += 1;
        leveled = true;
    }
    if (leveled) {
        updateBlueprintUnlocksFromResearchLevel();
        updateScannerUnlocksFromProgress();
        scheduleSave();
    }
}

function getFragmentTierLabel(tier) {
    const idx = FRAGMENT_TIER_ORDER.indexOf(tier);
    return idx >= 0 ? `T${idx + 1}` : tier;
}

function getNextFragmentTier(tier) {
    const idx = FRAGMENT_TIER_ORDER.indexOf(tier);
    if (idx < 0 || idx >= FRAGMENT_TIER_ORDER.length - 1) {
        return null;
    }
    return FRAGMENT_TIER_ORDER[idx + 1];
}

function fuseFragments(fromTier, count = 1) {
    const state = ensureResearchState();
    const nextTier = getNextFragmentTier(fromTier);
    if (!nextTier) {
        return false;
    }
    const available = Math.max(0, Math.floor(Number(state.fragments[fromTier]) || 0));
    const bp = getActiveBlueprintEffects();
    const requirement = bp && Number.isFinite(bp.fusionCostOverride) ? Math.max(1, Math.floor(Number(bp.fusionCostOverride) || 4)) : 4;
    const costPer = requirement > 0 ? requirement : 4;
    const maxFuses = Math.floor(available / costPer);
    const fuses = Math.max(0, Math.min(maxFuses, Math.floor(Number(count) || 0)));
    if (fuses <= 0) {
        return false;
    }
    state.fragments[fromTier] = available - fuses * costPer;
    state.fragments[nextTier] = Math.max(0, Math.floor(Number(state.fragments[nextTier]) || 0)) + fuses;
    applyFusionByproducts(fromTier, fuses);
    const baseAward = (FRAGMENT_TIER_VALUES[nextTier] || 0) * fuses;
    const multA = Number(bp.researchXpMult) || 1;
    const multB = Number(bp.fusionResearchXpMult) || 1;
    state.researchXp += baseAward * multA * multB;
    applyResearchLevelUps(state);
    scheduleSave();
    updateResearchPanel();
    return true;
}

function fuseMaxFragments(fromTier) {
    const state = ensureResearchState();
    const available = Math.max(0, Math.floor(Number(state.fragments[fromTier]) || 0));
    const bp = getActiveBlueprintEffects();
    const requirement = bp && Number.isFinite(bp.fusionCostOverride) ? Math.max(1, Math.floor(Number(bp.fusionCostOverride) || 4)) : 4;
    const costPer = requirement > 0 ? requirement : 4;
    const maxFuses = Math.floor(available / costPer);
    return fuseFragments(fromTier, maxFuses);
}

function getScanUpgradeCost(upgradeKey, nextLevel) {
    const level = Math.max(1, Math.min(10, Math.floor(Number(nextLevel) || 1)));
    switch (upgradeKey) {
        case 'speedLvl':
            return 50 * Math.pow(2, level);
        case 'tierOddsLvl':
            return 75 * Math.pow(2, level);
        case 'multiFragLvl':
            return 90 * Math.pow(2, level);
        case 'rareTypeChanceLvl':
            return 120 * Math.pow(2, level);
        case 'qcYieldLvl':
            // Fixed cost table (Lv1..Lv10), exactly 3x cheaper than the original curve.
            // NOTE: Keep this in sync with UI and purchase validation via this function.
            return [
                666,
                2000,
                6000,
                18000,
                54000,
                162000,
                486000,
                1458000,
                4374000,
                13122000
            ][level - 1];
        case 'successZoneLvl':
            return 80 * Math.pow(2, level);
        default:
            return 100 * Math.pow(2, level);
    }
}

function getScanUpgradeEffectText(state, upgradeKey) {
    const upgrades = state.scanUpgrades;
    const level = upgrades ? Math.max(0, Math.floor(Number(upgrades[upgradeKey]) || 0)) : 0;
    switch (upgradeKey) {
        case 'speedLvl': {
            const mult = Math.max(0.35, Math.pow(0.92, level));
            return `Duration x${mult.toFixed(3)}`;
        }
        case 'tierOddsLvl':
            return `Tier Bias +${(Math.min(0.06, 0.006 * level) * 100).toFixed(1)}%`;
        case 'multiFragLvl': {
            const chance = Math.min(0.45, 0.05 * level);
            return `Extra Scrap ${(chance * 100).toFixed(0)}%`;
        }
        case 'rareTypeChanceLvl': {
            const chance = Math.min(0.30, 0.05 + 0.02 * level);
            return `Special ${(chance * 100).toFixed(0)}%`;
        }
        case 'qcYieldLvl': {
            const mult = getQcYieldMultiplier(level);
            const nowGain = Math.round(BASE_QC_GAIN * mult);
            const nextGain = Math.round(BASE_QC_GAIN * getQcYieldMultiplier(Math.min(10, level + 1)));
            return level >= 10 ? `Ink/inspect ${formatInt(nowGain)}` : `Ink/inspect ${formatInt(nowGain)} -> ${formatInt(nextGain)}`;
        }
        case 'successZoneLvl': {
            const current = computeSuccessfulScanZone(level);
            const next = computeSuccessfulScanZone(Math.min(10, level + 1));
            const fmt = (value) => {
                const percent = value * 100;
                return Math.abs(percent - Math.round(percent)) < 0.0001 ? String(Math.round(percent)) : percent.toFixed(1);
            };
            const nowRange = `${fmt(current.start)}–${fmt(current.end)}%`;
            const nextRange = `${fmt(next.start)}–${fmt(next.end)}%`;
            return level >= 10 ? `Zone ${nowRange}` : `Zone ${nowRange} -> ${nextRange}`;
        }
        default:
            return `Level ${formatInt(level)}`;
    }
}

function purchaseScanUpgrade(upgradeKey) {
    const state = ensureResearchState();
    const upgrades = state.scanUpgrades;
    if (!upgrades || typeof upgrades !== 'object') {
        return false;
    }
    const currentLevel = Math.max(0, Math.floor(Number(upgrades[upgradeKey]) || 0));
    if (currentLevel >= 10) {
        return false;
    }
    const nextLevel = currentLevel + 1;
    const cost = getScanUpgradeCost(upgradeKey, nextLevel);
    if (!Number.isFinite(cost) || cost <= 0) {
        return false;
    }
    if (state.qcCredits < cost) {
        return false;
    }
    state.qcCredits = Math.max(0, state.qcCredits - cost);
    upgrades[upgradeKey] = nextLevel;
    if (upgradeKey === 'successZoneLvl' && scanState.isActive) {
        const zone = rollSuccessfulScanZone(nextLevel);
        scanState.successZoneStart = zone.start;
        scanState.successZoneEnd = zone.end;
        updateScanSuccessZoneUI();
    }
    currentUpgradeEffects = computeUpgradeEffects();
    applyUpgradeEffectsToOrb();
    updateGameUI();
    scheduleSave();
    updateResearchPanel();
    return true;
}

function buildResearchPanel() {
    const host = researchViewEl || detailsStage;
    if (!host) {
        return null;
    }
    const card = document.createElement('article');
    card.className = 'detail-card research-card';
    card.id = 'research-card';
    const body = document.createElement('div');
    body.className = 'detail-card-body';
    body.innerHTML = `
        <div class="research-card-header">
            <h2>${REBRAND.research.title}</h2>
            <div class="research-card-actions">
                <button type="button" id="research-blueprints" class="buy-button research-blueprints">${REBRAND.research.blueprints}</button>
            </div>
        </div>
        <div class="research-tabbar" role="tablist" aria-label="Research tabs">
            <button type="button" class="buy-button research-tab-btn" data-research-tab="qc" role="tab" aria-selected="true">QC</button>
            <button type="button" class="buy-button research-tab-btn" data-research-tab="scanner" role="tab" aria-selected="false">SCANNER</button>
        </div>
        <p class="level">${REBRAND.research.levelLabel} <span id="research-level">1</span></p>
        <p class="level">${REBRAND.research.creditsLabel} <span id="research-qc-credits">0</span></p>
        <div class="research-xp-line">
            <span class="research-xp-label">${REBRAND.research.xpLabel}</span>
            <span id="research-xp">0 / 0</span>
        </div>
        <div class="research-xp-track" aria-hidden="true">
            <div id="research-xp-fill" class="research-xp-fill"></div>
        </div>
        <div class="research-section">
            <p class="eyebrow small">${REBRAND.research.scrapsLabel}</p>
            <div class="research-fragments">
                <div class="research-fragment-row"><span>T1</span><span id="frag-t1">0</span></div>
                <div class="research-fragment-row"><span>T2</span><span id="frag-t2">0</span></div>
                <div class="research-fragment-row"><span>T3</span><span id="frag-t3">0</span></div>
                <div class="research-fragment-row"><span>T4</span><span id="frag-t4">0</span></div>
                <div class="research-fragment-row"><span>T5</span><span id="frag-t5">0</span></div>
            </div>
            <div class="research-fusion">
                <div class="research-fuse-row" data-tier="t1">
                    <span class="research-fuse-label">${REBRAND.research.mergePrefix} T1 → T2</span>
                    <button type="button" class="buy-button research-fuse-btn" data-action="fuse-one" data-tier="t1">${REBRAND.research.merge1}</button>
                    <button type="button" class="buy-button research-fuse-btn" data-action="fuse-max" data-tier="t1">${REBRAND.research.mergeMax}</button>
                </div>
                <div class="research-fuse-row" data-tier="t2">
                    <span class="research-fuse-label">${REBRAND.research.mergePrefix} T2 → T3</span>
                    <button type="button" class="buy-button research-fuse-btn" data-action="fuse-one" data-tier="t2">${REBRAND.research.merge1}</button>
                    <button type="button" class="buy-button research-fuse-btn" data-action="fuse-max" data-tier="t2">${REBRAND.research.mergeMax}</button>
                </div>
                <div class="research-fuse-row" data-tier="t3">
                    <span class="research-fuse-label">${REBRAND.research.mergePrefix} T3 → T4</span>
                    <button type="button" class="buy-button research-fuse-btn" data-action="fuse-one" data-tier="t3">${REBRAND.research.merge1}</button>
                    <button type="button" class="buy-button research-fuse-btn" data-action="fuse-max" data-tier="t3">${REBRAND.research.mergeMax}</button>
                </div>
                <div class="research-fuse-row" data-tier="t4">
                    <span class="research-fuse-label">${REBRAND.research.mergePrefix} T4 → T5</span>
                    <button type="button" class="buy-button research-fuse-btn" data-action="fuse-one" data-tier="t4">${REBRAND.research.merge1}</button>
                    <button type="button" class="buy-button research-fuse-btn" data-action="fuse-max" data-tier="t4">${REBRAND.research.mergeMax}</button>
                </div>
            </div>
        </div>
        <div class="research-section">
            <p class="eyebrow small">${REBRAND.research.upgradesLabel}</p>
            <div class="scan-upgrades">
                <div class="scan-upgrade-row">
                    <div class="scan-upgrade-copy">
                        <p class="scan-upgrade-name">${REBRAND.research.inspectSpeed}</p>
                        <p id="scan-upgrade-speed" class="scan-upgrade-meta"></p>
                    </div>
                    <button type="button" class="buy-button scan-upgrade-buy" data-upgrade="speedLvl">${REBRAND.research.buy}</button>
                </div>
                <div class="scan-upgrade-row">
                    <div class="scan-upgrade-copy">
                        <p class="scan-upgrade-name">${REBRAND.research.tierOdds}</p>
                        <p id="scan-upgrade-tier" class="scan-upgrade-meta"></p>
                    </div>
                    <button type="button" class="buy-button scan-upgrade-buy" data-upgrade="tierOddsLvl">${REBRAND.research.buy}</button>
                </div>
                <div class="scan-upgrade-row">
                    <div class="scan-upgrade-copy">
                        <p class="scan-upgrade-name">${REBRAND.research.multiFragment}</p>
                        <p id="scan-upgrade-multi" class="scan-upgrade-meta"></p>
                    </div>
                    <button type="button" class="buy-button scan-upgrade-buy" data-upgrade="multiFragLvl">${REBRAND.research.buy}</button>
                </div>
                <div class="scan-upgrade-row">
                    <div class="scan-upgrade-copy">
                        <p class="scan-upgrade-name">${REBRAND.research.rareTypeChance}</p>
                        <p id="scan-upgrade-rare" class="scan-upgrade-meta"></p>
                    </div>
                    <button type="button" class="buy-button scan-upgrade-buy" data-upgrade="rareTypeChanceLvl">${REBRAND.research.buy}</button>
                </div>
                <div class="scan-upgrade-row">
                    <div class="scan-upgrade-copy">
                        <p class="scan-upgrade-name">${REBRAND.research.qcYield}</p>
                        <p id="scan-upgrade-qc-yield" class="scan-upgrade-meta"></p>
                    </div>
                    <button type="button" class="buy-button scan-upgrade-buy" data-upgrade="qcYieldLvl">${REBRAND.research.buy}</button>
                </div>
                <div class="scan-upgrade-row">
                    <div class="scan-upgrade-copy">
                        <p class="scan-upgrade-name">${REBRAND.research.successZone}</p>
                        <p id="scan-upgrade-success-zone" class="scan-upgrade-meta"></p>
                    </div>
                    <button type="button" class="buy-button scan-upgrade-buy" data-upgrade="successZoneLvl">${REBRAND.research.buy}</button>
                </div>
            </div>
        </div>
    `;
    card.appendChild(body);
    return card;
}

function handleResearchPanelClick(event) {
    if (activeCurrencyType !== 'research') {
        return;
    }
    const target = event.target;
    if (!(target instanceof HTMLElement)) {
        return;
    }
    const tabBtn = target.closest('[data-research-tab]');
    if (tabBtn instanceof HTMLElement) {
        const nextTab = tabBtn.dataset ? tabBtn.dataset.researchTab : null;
        if (nextTab === 'qc' || nextTab === 'scanner') {
            event.preventDefault();
            if (nextTab === 'scanner') {
                setResearchSubTab('qc');
                openScannerOverlay();
                return;
            }
            setResearchSubTab(nextTab);
            return;
        }
    }
    if (target.id === 'research-blueprints') {
        event.preventDefault();
        openBlueprintsOverlay();
        return;
    }
    const action = target.dataset ? target.dataset.action : null;
    const tier = target.dataset ? target.dataset.tier : null;
    if (action && tier) {
        if (action === 'fuse-one') {
            fuseFragments(tier, 1);
        } else if (action === 'fuse-max') {
            fuseMaxFragments(tier);
        }
        return;
    }
    const upgradeKey = target.dataset ? target.dataset.upgrade : null;
    if (upgradeKey) {
        purchaseScanUpgrade(upgradeKey);
        return;
    }

    const scannerActionEl = target.closest('[data-scanner-action]');
    if (scannerActionEl instanceof HTMLElement) {
        const actionType = scannerActionEl.dataset ? scannerActionEl.dataset.scannerAction : null;
        if (!actionType) {
            return;
        }
        event.preventDefault();
        handleScannerTabAction(scannerActionEl);
        return;
    }
}

function setResearchSubTab(nextTab) {
    const tab = nextTab === 'scanner' ? 'scanner' : 'qc';
    if (tab === 'scanner') {
        setResearchSubTab('qc');
        openScannerOverlay();
        return;
    }
    researchSubTab = tab;
    const card = researchPanelHostEl ? researchPanelHostEl.querySelector('#research-card') : null;
    if (card) {
        card.classList.toggle('is-scanner-tab', tab === 'scanner');
    }
    if (researchPanelEls && researchPanelEls.tabs) {
        const qcBtn = researchPanelEls.tabs.qc;
        const scannerBtn = researchPanelEls.tabs.scanner;
        if (qcBtn) {
            qcBtn.classList.toggle('is-active', tab === 'qc');
            qcBtn.setAttribute('aria-selected', tab === 'qc' ? 'true' : 'false');
        }
        if (scannerBtn) {
            scannerBtn.classList.toggle('is-active', tab === 'scanner');
            scannerBtn.setAttribute('aria-selected', tab === 'scanner' ? 'true' : 'false');
        }
    }
    if (researchPanelEls && researchPanelEls.scanner && researchPanelEls.scanner.root) {
        researchPanelEls.scanner.root.setAttribute('aria-hidden', tab === 'scanner' ? 'false' : 'true');
    }
    if (tab === 'scanner') {
        updateScannerTabUi(true);
    }
}

function cacheScannerUiEls(scopeRoot = null) {
    const scope = scopeRoot instanceof HTMLElement ? scopeRoot : document.getElementById('scanner-overlay') || document;
    const root = scope.querySelector('#scanner-tab-content');
    if (!root) {
        return null;
    }
    return {
        root,
        installToggle: scope.querySelector('#scanner-install-toggle'),
        installerRoot: scope.querySelector('#scanner-installer'),
        installerTabs: root.querySelector('.scanner-installer-tabs'),
        installerList: root.querySelector('.scanner-installer-list'),
        installerStats: scope.querySelector('#scanner-installer-stats'),
        dropZones: {
            aperture: scope.querySelector('#scanner-drop-aperture'),
            drive: scope.querySelector('#scanner-drop-drive'),
            resolver: scope.querySelector('#scanner-drop-resolver'),
            stabilizer: scope.querySelector('#scanner-drop-stabilizer'),
            cooling: scope.querySelector('#scanner-drop-cooling')
        },
        matsGrid: scope.querySelector('#scanner-mats-grid'),
        compsGrid: scope.querySelector('#scanner-comps-grid'),
        schemsGrid: scope.querySelector('#scanner-schems-grid'),
        heatFill: scope.querySelector('#scanner-heat-fill'),
        heatText: scope.querySelector('#scanner-heat-text'),
        sludgeFill: scope.querySelector('#scanner-sludge-fill'),
        sludgeText: scope.querySelector('#scanner-sludge-text'),
        autoPurgeText: scope.querySelector('#scanner-autopurge-text'),
        recipesList: scope.querySelector('#scanner-recipes-list'),
        installedList: scope.querySelector('#scanner-installed-list')
    };
}

function mountScannerOverlayOnce() {
    if (scannerOverlayMounted) return;

    const overlayEl = document.getElementById('scanner-overlay') || scannerOverlayEl;
    const closeEl = document.getElementById('scanner-close') || scannerCloseEl;
    if (!overlayEl) return;

    scannerOverlayMounted = true;

    if (closeEl) {
        closeEl.addEventListener('click', () => closeScannerOverlay());
    }
    overlayEl.addEventListener('mousedown', (event) => {
        if (event.target === overlayEl) {
            closeScannerOverlay();
        }
    });
    window.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && isScannerOverlayOpen) {
            closeScannerOverlay();
        }
    });
}

function buildScannerOverlayMarkup() {
    return `
        <div class="scanner-top-controls">
            <button type="button" id="scanner-install-toggle" class="buy-button scanner-install-toggle">INSTALL SCANNER</button>
        </div>
            <div id="scanner-installer" class="scanner-installer" aria-hidden="true">
                <div id="scanner-installer-left" class="scanner-installer-left">
                    <div class="scanner-installer-tabs" role="tablist" aria-label="Scanner module categories"></div>
                    <div class="scanner-installer-list" aria-label="Owned scanner modules"></div>
                    <div class="scanner-installer-tip" aria-label="Installer tips">
                        <div class="scanner-installer-tip-title">TIPS</div>
                        <div class="scanner-installer-tip-text">Drag modules into matching slots. Use &quot;Click to Install&quot; if dragging isn&apos;t available.</div>
                    </div>
                </div>
                <div id="scanner-installer-right" class="scanner-installer-right">
                    <div class="scanner-blueprint scanner-blueprint-stage" aria-label="Scanner blueprint">
                        <div class="scanner-blueprint-lines" aria-hidden="true">
                            <div class="scanner-line line-aperture is-vertical"></div>
                            <div class="scanner-line line-stabilizer is-reversed"></div>
                            <div class="scanner-line line-drive"></div>
                            <div class="scanner-elbow elbow-resolver">
                                <div class="seg v"></div>
                                <div class="seg h"></div>
                                <div class="dot start"></div>
                                <div class="dot end"></div>
                            </div>
                            <div class="scanner-elbow elbow-cooling">
                                <div class="seg v"></div>
                                <div class="seg h"></div>
                                <div class="dot start"></div>
                                <div class="dot end"></div>
                            </div>
                        </div>
                        <div class="scanner-silhouette" aria-hidden="true"></div>
                        <div id="scanner-drop-aperture" class="scanner-dropzone scanner-callout callout-aperture" role="button" tabindex="0"></div>
                        <div id="scanner-drop-drive" class="scanner-dropzone scanner-callout callout-drive" role="button" tabindex="0"></div>
                        <div id="scanner-drop-stabilizer" class="scanner-dropzone scanner-callout callout-stabilizer" role="button" tabindex="0"></div>
                        <div id="scanner-drop-resolver" class="scanner-dropzone scanner-callout callout-resolver is-center" role="button" tabindex="0"></div>
                        <div id="scanner-drop-cooling" class="scanner-dropzone scanner-callout callout-cooling" role="button" tabindex="0"></div>
                    </div>
                    <div class="scanner-installer-stats">
                        <p class="eyebrow small">ACTIVE SCANNER STATS</p>
                        <div id="scanner-installer-stats" class="scanner-installer-stats-grid"></div>
                    </div>
                </div>
            </div>
            <div id="scanner-inventory-block" class="research-section scanner-block">
                <p class="eyebrow small">SCANNER INVENTORY</p>
                <div class="scanner-inventory-columns">
                    <div class="scanner-inventory-col">
                        <p class="scanner-subtitle">RAW</p>
                        <div class="scanner-inventory-grid" id="scanner-mats-grid"></div>
                    </div>
                    <div class="scanner-inventory-col">
                        <p class="scanner-subtitle">COMPONENTS</p>
                        <div class="scanner-inventory-grid" id="scanner-comps-grid"></div>
                    </div>
                    <div class="scanner-inventory-col">
                        <p class="scanner-subtitle">SCHEMATICS</p>
                        <div class="scanner-inventory-grid" id="scanner-schems-grid"></div>
                    </div>
                </div>
            </div>
            <div id="scanner-meters-block" class="research-section scanner-block">
                <p class="eyebrow small">METERS</p>
                <div class="scanner-meters">
                    <div class="scanner-meter-row">
                        <span class="scanner-meter-label">HEAT</span>
                        <div class="scanner-meter-track" aria-hidden="true"><div id="scanner-heat-fill" class="scanner-meter-fill"></div></div>
                        <span id="scanner-heat-text" class="scanner-meter-text">0 / 1000</span>
                    </div>
                    <div class="scanner-meter-row">
                        <span class="scanner-meter-label">SLUDGE</span>
                        <div class="scanner-meter-track" aria-hidden="true"><div id="scanner-sludge-fill" class="scanner-meter-fill"></div></div>
                        <span id="scanner-sludge-text" class="scanner-meter-text">0 / 2000</span>
                    </div>
                    <div id="scanner-autopurge-text" class="scanner-meter-note" aria-live="polite"></div>
                </div>
            </div>
            <div id="scanner-recipes-block" class="research-section scanner-block">
                <p class="eyebrow small">RECIPES</p>
                <div id="scanner-recipes-list" class="scanner-recipes-list"></div>
            </div>
            <div id="scanner-installed-block" class="research-section scanner-block">
                <p class="eyebrow small">INSTALLED</p>
                <div id="scanner-installed-list" class="scanner-installed-list"></div>
            </div>
    `;
}

let scannerOverlayOpening = false;

function getSingletonById(id) {
    const all = document.querySelectorAll(`#${id}`);
    if (all.length <= 1) return all[0] || null;
    const keep = all[all.length - 1];
    for (let i = 0; i < all.length - 1; i += 1) {
        try {
            all[i].remove();
        } catch (_) {}
    }
    return keep;
}

function openScannerOverlay() {
    if (scannerOverlayOpening) return;
    scannerOverlayOpening = true;
    const overlayEl = getSingletonById('scanner-overlay') || scannerOverlayEl;
    if (!overlayEl) {
        scannerOverlayOpening = false;
        return;
    }
    const contentEl = overlayEl.querySelector('#scanner-content') || document.getElementById('scanner-content') || scannerContentEl;
    if (!contentEl) {
        scannerOverlayOpening = false;
        return;
    }
    mountScannerOverlayOnce();

    try {
        // Enforce a single scanner root inside the visible scanner overlay to prevent flip-flop behavior.
        let root = overlayEl.querySelector('#scanner-tab-content');
        const allRoots = document.querySelectorAll('#scanner-tab-content');
        if (allRoots.length > 1) {
            let keep = root;
            if (!keep) {
                keep = allRoots[allRoots.length - 1];
            }
            allRoots.forEach((el) => {
                if (el !== keep) {
                    try {
                        el.remove();
                    } catch (_) {}
                }
            });
            root = keep;
        }
        if (root && !contentEl.contains(root)) {
            try {
                root.remove();
            } catch (_) {}
            root = null;
        }
        if (!root) {
            root = document.createElement('div');
            root.id = 'scanner-tab-content';
            root.className = 'scanner-tab-content';
            contentEl.appendChild(root);
        }

        const needsRebuild = !root.querySelector('#scanner-mats-grid')
            || !root.querySelector('#scanner-recipes-list')
            || !root.querySelector('#scanner-installer');
        if (needsRebuild || !root.innerHTML.trim()) {
            try {
                delete root.__scannerUiMounted;
                delete root.__scannerInstallerMounted;
                delete root.__scannerInstallerState;
            } catch (_) {}
            root.innerHTML = buildScannerOverlayMarkup();
        }

        scannerUiEls = cacheScannerUiEls(overlayEl);
        const scannerRoot = scannerUiEls ? scannerUiEls.root : null;
        if (scannerRoot) {
            scannerRoot.setAttribute('aria-hidden', 'false');
        }

        initScannerTabUi();
        updateScannerTabUi(true);
    } catch (err) {
        const message = err instanceof Error ? err.message : String(err);
        const root = contentEl.querySelector('#scanner-tab-content');
        if (root) {
            root.innerHTML = `<div class="details-placeholder"><p class="placeholder-title">Scanner UI failed to mount.</p><p class="placeholder-subtitle">${escapeHtml(message)}</p></div>`;
        }
    }

    isScannerOverlayOpen = true;
    overlayEl.classList.add('is-open');
    overlayEl.setAttribute('aria-hidden', 'false');
    if (scannerTriggerBtn) {
        scannerTriggerBtn.setAttribute('aria-expanded', 'true');
    }
    requestAnimationFrame(() => updateScannerTabUi(true));
    scannerOverlayOpening = false;
}

function closeScannerOverlay() {
    const overlayEl = document.getElementById('scanner-overlay') || scannerOverlayEl;
    if (!overlayEl) return;
    isScannerOverlayOpen = false;
    overlayEl.classList.remove('is-open');
    overlayEl.setAttribute('aria-hidden', 'true');
    if (scannerTriggerBtn) {
        scannerTriggerBtn.setAttribute('aria-expanded', 'false');
    }
}

function ensureScannerPanelDocked() {
    if (!scannerContentEl) {
        return false;
    }
    const scannerRoot = scannerContentEl.querySelector('#scanner-tab-content');
    if (!scannerRoot) {
        return false;
    }
    scannerUiEls = cacheScannerUiEls(document.getElementById('scanner-overlay'));
    return true;
}

function initScannerTabUi() {
    const scanner = scannerUiEls || (researchPanelEls ? researchPanelEls.scanner : null);
    if (!scanner || !scanner.matsGrid) {
        return;
    }
    const rootEl = scanner.root || document.getElementById('scanner-tab-content');
    if (rootEl && rootEl.__scannerUiMounted) {
        return;
    }
    if (rootEl) {
        rootEl.__scannerUiMounted = true;
    }
    scanner._cells = { mats: new Map(), comps: new Map(), schemFrags: new Map(), schematics: new Map() };

    const buildBucketRows = (container, labels, bucketKey) => {
        if (!container) return;
        container.textContent = '';
        const frag = document.createDocumentFragment();
        Object.keys(labels).forEach((key) => {
            const row = document.createElement('div');
            row.className = 'scanner-inv-row';
            const name = document.createElement('span');
            name.className = 'scanner-inv-name';
            name.textContent = labels[key];
            const value = document.createElement('span');
            value.className = 'scanner-inv-value';
            value.textContent = '0';
            row.appendChild(name);
            row.appendChild(value);
            frag.appendChild(row);
            scanner._cells[bucketKey].set(key, value);
        });
        container.appendChild(frag);
    };

    buildBucketRows(scanner.matsGrid, SCANNER_CRAFT_LABELS.mats, 'mats');
    buildBucketRows(scanner.compsGrid, SCANNER_CRAFT_LABELS.comps, 'comps');

    if (scanner.schemsGrid) {
        scanner.schemsGrid.textContent = '';
        const frag = document.createDocumentFragment();
        Object.keys(SCANNER_CRAFT_LABELS.schematics).forEach((key) => {
            const row = document.createElement('div');
            row.className = 'scanner-inv-row';
            const name = document.createElement('span');
            name.className = 'scanner-inv-name';
            name.textContent = key.toUpperCase();
            const value = document.createElement('span');
            value.className = 'scanner-inv-value';
            value.textContent = '0/10 • 0';
            row.appendChild(name);
            row.appendChild(value);
            frag.appendChild(row);
            scanner._cells.schemFrags.set(key, value);
        });
        scanner.schemsGrid.appendChild(frag);
    }

    if (scanner.installedList) {
        scanner.installedList.textContent = '';
        const slots = [
            { key: 'aperture', label: 'APERTURE' },
            { key: 'drive', label: 'DRIVE' },
            { key: 'resolver', label: 'RESOLVER' },
            { key: 'stabilizer', label: 'STABILIZER' },
            { key: 'cooling', label: 'COOLING' }
        ];
        const frag = document.createDocumentFragment();
        scanner._installed = new Map();
        slots.forEach((slot) => {
            const row = document.createElement('div');
            row.className = 'scanner-installed-row';
            const left = document.createElement('div');
            left.className = 'scanner-installed-left';
            const title = document.createElement('div');
            title.className = 'scanner-installed-title';
            title.textContent = slot.label;
            const sub = document.createElement('div');
            sub.className = 'scanner-installed-sub';
            sub.textContent = '—';
            left.appendChild(title);
            left.appendChild(sub);
            const right = document.createElement('div');
            right.className = 'scanner-installed-right';
            right.textContent = 'SELECT';
            row.appendChild(left);
            row.appendChild(right);
            frag.appendChild(row);
            scanner._installed.set(slot.key, { sub, row });
        });
        scanner.installedList.appendChild(frag);
    }

    if (scanner.recipesList) {
        scanner.recipesList.textContent = '';
        scanner._recipes = new Map();
        const frag = document.createDocumentFragment();

        const addSectionTitle = (title) => {
            const el = document.createElement('div');
            el.className = 'scanner-recipe-section-title';
            el.textContent = title;
            frag.appendChild(el);
        };

        const addRecipeRow = (config) => {
            const row = document.createElement('div');
            row.className = 'scanner-recipe-row';
            const left = document.createElement('div');
            left.className = 'scanner-recipe-left';
            const name = document.createElement('div');
            name.className = 'scanner-recipe-name';
            name.textContent = config.name;
            const meta = document.createElement('div');
            meta.className = 'scanner-recipe-meta';
            meta.textContent = config.meta || '';
            left.appendChild(name);
            left.appendChild(meta);
            const right = document.createElement('div');
            right.className = 'scanner-recipe-right';
            const owned = document.createElement('div');
            owned.className = 'scanner-recipe-owned';
            owned.textContent = 'x0';
            right.appendChild(owned);

            if (config.buttons) {
                config.buttons.forEach((btnCfg) => {
                    const btn = document.createElement('button');
                    btn.type = 'button';
                    btn.className = `buy-button scanner-recipe-btn ${btnCfg.className || ''}`.trim();
                    btn.textContent = btnCfg.text;
                    btn.dataset.scannerAction = btnCfg.action;
                    Object.keys(btnCfg.dataset || {}).forEach((key) => {
                        btn.dataset[key] = btnCfg.dataset[key];
                    });
                    right.appendChild(btn);
                    btnCfg._el = btn;
                });
            }
            row.appendChild(left);
            row.appendChild(right);
            frag.appendChild(row);
            if (config.id) {
                scanner._recipes.set(config.id, { owned, meta, buttons: config.buttons || [] });
            }
        };

        addSectionTitle('ASSEMBLY');
        addRecipeRow({
            id: 'carbonFilterCraft',
            name: 'CARBON FILTER',
            meta: '20 Mesh • 10 Residue • 5 Paste • 40 Sludge',
            buttons: [
                { text: 'CRAFT 1', action: 'craft-carbon', dataset: { scannerQty: '1' } },
                { text: 'MAX', action: 'craft-carbon', dataset: { scannerQty: 'max' } }
            ]
        });

        addSectionTitle('SCHEMATICS');
        ['aperture', 'drive', 'resolver', 'stabilizer', 'cooling'].forEach((key) => {
            addRecipeRow({
                id: `schem-${key}`,
                name: key.toUpperCase(),
                meta: '10 Fragments → 1 Schematic',
                buttons: [
                    { text: 'ASSEMBLE', action: 'craft-schematic', dataset: { scannerSchem: key, scannerQty: '1' } },
                    { text: 'MAX', action: 'craft-schematic', dataset: { scannerSchem: key, scannerQty: 'max' } }
                ]
            });
        });

        const moduleSections = [
            { title: 'APERTURE MODULES', ids: ['ap_point_mk1', 'ap_line_mk1', 'ap_ring_mk1', 'ap_cone_mk1', 'ap_grid2_mk1', 'ap_grid3_mk2'] },
            { title: 'DRIVE MODULES', ids: ['drv_belt_mk1', 'drv_torque_mk2', 'drv_servo_mk3'] },
            { title: 'RESOLVER MODULES', ids: ['res_ledger_mk1', 'res_sorter_mk1', 'res_splitter_mk1', 'res_quality_mk2', 'res_batch_mk2', 'res_master_mk3'] },
            { title: 'STABILIZER MODULES', ids: ['stb_damp_mk1', 'stb_gyro_mk2', 'stb_matrix_mk3'] },
            { title: 'COOLING MODULES', ids: ['col_vent_mk1', 'col_carbon_mk1', 'col_loop_mk2'] }
        ];

        moduleSections.forEach((section) => {
            addSectionTitle(section.title);
            section.ids.forEach((id) => {
                const def = getScannerModuleDefById(id);
                const baseName = id.replace(/_/g, ' ').toUpperCase();
                const name = def && def.slot ? `${baseName}` : baseName;
                const buttons = id === 'ap_point_mk1'
                    ? []
                    : [
                        { text: 'CRAFT 1', action: 'craft-module', dataset: { scannerModule: id, scannerQty: '1' } },
                        { text: 'MAX', action: 'craft-module', dataset: { scannerModule: id, scannerQty: 'max' } }
                    ];
                addRecipeRow({
                    id: `mod-${id}`,
                    name,
                    meta: '',
                    buttons
                });
            });
        });

        scanner.recipesList.appendChild(frag);
    }

    updateScannerTabUi(true);
    initScannerInstallerUi(scanner);
}

let currentDraggedModuleId = null;

function initScannerInstallerUi(scanner) {
    if (!scanner) return;
    const rootEl = scanner.root || document.getElementById('scanner-tab-content');
    const installerRoot = scanner.installerRoot || document.getElementById('scanner-installer');
    if (!rootEl || !installerRoot) return;

    if (rootEl.__scannerInstallerMounted) {
        return;
    }
    rootEl.__scannerInstallerMounted = true;

    const state = getCanonicalState();
    ensureScannerCraftState(state);
    updateScannerUnlocksFromProgress();

    const tabsEl = scanner.installerTabs || rootEl.querySelector('.scanner-installer-tabs');
    const listEl = scanner.installerList || rootEl.querySelector('.scanner-installer-list');
    const statsEl = scanner.installerStats || document.getElementById('scanner-installer-stats');
    const installToggle = scanner.installToggle || document.getElementById('scanner-install-toggle');
    const updateInstallToggleLabel = () => {
        if (!installToggle) return;
        installToggle.textContent = installerState.open ? 'CLOSE SCANNER' : 'INSTALL SCANNER';
        installToggle.setAttribute('aria-pressed', installerState.open ? 'true' : 'false');
    };

    const categories = [
        { key: 'aperture', label: 'Aperture' },
        { key: 'drive', label: 'Drive' },
        { key: 'resolver', label: 'Resolver' },
        { key: 'stabilizer', label: 'Stabilizer' },
        { key: 'cooling', label: 'Cooling' }
    ];

    const slotOrder = ['aperture', 'drive', 'resolver', 'stabilizer', 'cooling'];
    const dropZones = scanner.dropZones || {
        aperture: document.getElementById('scanner-drop-aperture'),
        drive: document.getElementById('scanner-drop-drive'),
        resolver: document.getElementById('scanner-drop-resolver'),
        stabilizer: document.getElementById('scanner-drop-stabilizer'),
        cooling: document.getElementById('scanner-drop-cooling')
    };

    const installerState = {
        open: false,
        activeCategory: 'aperture',
        tileToId: new WeakMap(),
        tabs: new Map(),
        zones: new Map(),
        statRows: new Map(),
        queuedWheelDir: 0
    };
    rootEl.__scannerInstallerState = installerState;

    const setOpen = (nextOpen) => {
        installerState.open = !!nextOpen;
        installerRoot.classList.toggle('is-open', installerState.open);
        installerRoot.setAttribute('aria-hidden', installerState.open ? 'false' : 'true');
        rootEl.classList.toggle('is-installer-open', installerState.open);
        updateInstallToggleLabel();
        if (!installerState.open) {
            installerRoot.classList.remove('is-dragging');
            currentDraggedModuleId = null;
        }
        updateScannerInstallerUi(scanner, null);
        if (installerState.open) {
            renderScannerInstallerModuleList(scanner, getCanonicalState());
        }
    };

    if (installToggle) {
        installToggle.addEventListener('click', () => {
            setOpen(!installerState.open);
        });
    }
    updateInstallToggleLabel();

    if (tabsEl) {
        tabsEl.textContent = '';
        const frag = document.createDocumentFragment();
        categories.forEach((cat) => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'scanner-installer-tab';
            btn.textContent = cat.label;
            btn.setAttribute('role', 'tab');
            btn.setAttribute('aria-selected', cat.key === installerState.activeCategory ? 'true' : 'false');
            btn.addEventListener('click', () => {
                installerState.activeCategory = cat.key;
                installerState.tabs.forEach((b, k) => {
                    b.classList.toggle('is-active', k === installerState.activeCategory);
                    b.setAttribute('aria-selected', k === installerState.activeCategory ? 'true' : 'false');
                });
                renderScannerInstallerModuleList(scanner, state);
            });
            installerState.tabs.set(cat.key, btn);
            frag.appendChild(btn);
        });
        tabsEl.appendChild(frag);
        installerState.tabs.forEach((b, k) => b.classList.toggle('is-active', k === installerState.activeCategory));
    }

    const buildDropZone = (slotKey, zoneEl) => {
        if (!zoneEl) return;
        zoneEl.textContent = '';
        const title = document.createElement('div');
        title.className = 'scanner-drop-title';
        title.textContent = slotKey.toUpperCase();

        const name = document.createElement('div');
        name.className = 'scanner-drop-name';
        name.textContent = 'Empty';

        const actions = document.createElement('div');
        actions.className = 'scanner-drop-actions';

        const removeBtn = document.createElement('button');
        removeBtn.type = 'button';
        removeBtn.className = 'scanner-drop-remove';
        removeBtn.textContent = '✕';
        removeBtn.title = 'Remove';
        removeBtn.addEventListener('click', (event) => {
            event.preventDefault();
            event.stopPropagation();
            const state = getCanonicalState();
            ensureScannerCraftState(state);
            if (state.scannerCraft && state.scannerCraft.installed) {
                state.scannerCraft.installed[slotKey] = null;
                scheduleSave();
                updateScannerTabUi(true);
                pushUiToast(`Removed ${slotKey.toUpperCase()}`);
            }
        });

        const fallbackBtn = document.createElement('button');
        fallbackBtn.type = 'button';
        fallbackBtn.className = 'buy-button scanner-drop-fallback';
        fallbackBtn.textContent = 'CLICK TO INSTALL';
        fallbackBtn.addEventListener('click', (event) => {
            event.preventDefault();
            event.stopPropagation();
            openScannerInstallDropdown(fallbackBtn, slotKey);
        });

        actions.appendChild(removeBtn);
        actions.appendChild(fallbackBtn);

        zoneEl.appendChild(title);
        zoneEl.appendChild(name);
        zoneEl.appendChild(actions);

        const onDragOver = (event) => {
            if (!currentDraggedModuleId) return;
            event.preventDefault();
            zoneEl.classList.add('drop-hover');
        };
        const onDragLeave = () => zoneEl.classList.remove('drop-hover');
        const onDrop = (event) => {
            event.preventDefault();
            zoneEl.classList.remove('drop-hover');
            const moduleId = currentDraggedModuleId;
            if (!moduleId) return;
            const def = getScannerModuleDefById(moduleId);
            const moduleSlot = def && def.slot ? def.slot : null;
            if (!moduleSlot || moduleSlot !== slotKey) {
                zoneEl.classList.add('drop-invalid');
                window.setTimeout(() => zoneEl.classList.remove('drop-invalid'), 260);
                return;
            }
            if (installScannerModule(slotKey, moduleId)) {
                pushUiToast(`Installed: ${String(moduleId).toUpperCase()}`);
            }
        };

        zoneEl.addEventListener('dragover', onDragOver);
        zoneEl.addEventListener('dragenter', onDragOver);
        zoneEl.addEventListener('dragleave', onDragLeave);
        zoneEl.addEventListener('drop', onDrop);

        installerState.zones.set(slotKey, { zoneEl, name, removeBtn, fallbackBtn });
    };

    slotOrder.forEach((slotKey) => buildDropZone(slotKey, dropZones[slotKey]));

    if (listEl) {
        listEl.addEventListener('dragstart', (event) => {
            const target = event.target;
            if (!(target instanceof HTMLElement)) return;
            const tile = target.closest('.scanner-module-tile');
            if (!(tile instanceof HTMLElement)) return;
            const moduleId = installerState.tileToId.get(tile) || null;
            if (!moduleId) return;
            currentDraggedModuleId = moduleId;
            installerRoot.classList.add('is-dragging');
            if (event.dataTransfer) {
                event.dataTransfer.setData('text/plain', moduleId);
                event.dataTransfer.effectAllowed = 'move';
            }
        });
        listEl.addEventListener('dragend', () => {
            currentDraggedModuleId = null;
            installerRoot.classList.remove('is-dragging');
            installerState.zones.forEach((z) => z.zoneEl.classList.remove('drop-hover', 'drop-invalid'));
        });
    }

    if (statsEl) {
        statsEl.textContent = '';
        const fields = [
            ['Scan Power', 'scanPowerBase', 'mult'],
            ['Heat/sec', 'heatPerSec', 'num'],
            ['Ink/QC Mult', 'inkMult', 'multPct'],
            ['Tier Weight', 'tierWeightMult', 'multPct'],
            ['Multi-Fragment', 'multiFragChanceAdd', 'pct'],
            ['Batch Efficiency', 'batchEffAdd', 'pct'],
            ['Success Zone', 'successZoneAdd', 'pct'],
            ['Overload Recoil Reduction', 'overloadRecoilReduce', 'negPct'],
            ['Leech Drain Reduction', 'leechDrainReduce', 'negPct'],
            ['Heat Gain Reduction', 'heatGainReduce', 'negPct'],
            ['Sludge Gain Reduction', 'sludgeGainReduce', 'negPct'],
            ['Auto Purge', 'autoPurge', 'bool']
        ];
        const frag = document.createDocumentFragment();
        fields.forEach(([label, key, kind]) => {
            const row = document.createElement('div');
            row.className = 'scanner-stat-row';
            const l = document.createElement('span');
            l.textContent = label;
            const v = document.createElement('span');
            v.textContent = kind === 'bool' ? 'OFF' : '-';
            row.appendChild(l);
            row.appendChild(v);
            frag.appendChild(row);
            installerState.statRows.set(key, { el: v, kind });
        });
        statsEl.appendChild(frag);
    }

    setOpen(false);
}

function renderScannerInstallerModuleList(scanner, state) {
    if (!scanner || !state) return;
    const rootEl = scanner.root || document.getElementById('scanner-tab-content');
    if (!rootEl) return;
    const installerState = rootEl.__scannerInstallerState;
    if (!installerState) return;

    const listEl = scanner.installerList || rootEl.querySelector('.scanner-installer-list');
    if (!listEl) return;
    listEl.textContent = '';

    ensureScannerCraftState(state);
    updateScannerUnlocksFromProgress();

    const craft = state.scannerCraft;
    const owned = craft && craft.ownedModules && typeof craft.ownedModules === 'object' ? craft.ownedModules : {};
    const group = SCANNER_MODULES[installerState.activeCategory];
    const ids = group ? Object.keys(group) : [];
    const items = ids
        .map((id) => ({ id, def: getScannerModuleDefById(id), qty: Math.max(0, Math.floor(Number(owned[id]) || 0)) }))
        .filter((entry) => entry.qty > 0);

    if (!items.length) {
        const empty = document.createElement('div');
        empty.className = 'scanner-module-tile is-disabled';
        empty.textContent = 'No owned modules.';
        listEl.appendChild(empty);
        return;
    }

    const frag = document.createDocumentFragment();
    items.forEach((entry) => {
        const tile = document.createElement('div');
        tile.className = 'scanner-module-tile';
        tile.setAttribute('draggable', 'true');

        const left = document.createElement('div');
        left.className = 'scanner-module-left';
        const name = document.createElement('div');
        name.className = 'scanner-module-name';
        const baseName = String(entry.id).replace(/_/g, ' ').toUpperCase();
        const tierText = entry.def && entry.def.tier ? ` MK${entry.def.tier}` : '';
        name.textContent = `${baseName}${tierText}`;
        const meta = document.createElement('div');
        meta.className = 'scanner-module-meta';
        meta.textContent = formatScannerModuleMeta(entry.def);
        left.appendChild(name);
        left.appendChild(meta);

        const right = document.createElement('div');
        right.className = 'scanner-module-right';
        const count = document.createElement('div');
        count.className = 'scanner-module-count';
        count.textContent = `x${formatInt(entry.qty)}`;
        right.appendChild(count);

        tile.appendChild(left);
        tile.appendChild(right);

        installerState.tileToId.set(tile, entry.id);
        frag.appendChild(tile);
    });
    listEl.appendChild(frag);
}

function updateScannerInstallerUi(scanner, state) {
    if (!scanner) return;
    const rootEl = scanner.root || document.getElementById('scanner-tab-content');
    if (!rootEl) return;
    const installerState = rootEl.__scannerInstallerState;
    if (!installerState) return;

    const stateObj = state || getCanonicalState();
    ensureScannerCraftState(stateObj);
    const craft = stateObj.scannerCraft;

    if (installerState.zones && craft && craft.installed) {
        installerState.zones.forEach((z, slotKey) => {
            const inst = craft.installed[slotKey] ? craft.installed[slotKey] : null;
            const id = inst && typeof inst === 'object' ? inst.id : inst;
            z.name.textContent = id ? String(id).replace(/_/g, ' ').toUpperCase() : 'Empty';
            z.removeBtn.style.visibility = id ? 'visible' : 'hidden';
        });
    }

    const stats = getInstalledScannerStats();
    installerState.statRows.forEach((row, key) => {
        const val = stats && Object.prototype.hasOwnProperty.call(stats, key) ? stats[key] : null;
        if (row.kind === 'bool') {
            row.el.textContent = val ? 'ON' : 'OFF';
            return;
        }
        if (row.kind === 'mult') {
            const n = Number(val);
            row.el.textContent = Number.isFinite(n) ? `${n.toFixed(2)}x` : '-';
            return;
        }
        if (row.kind === 'num') {
            const n = Number(val);
            row.el.textContent = Number.isFinite(n) ? String(n) : '-';
            return;
        }
        if (row.kind === 'multPct') {
            const n = Number(val);
            row.el.textContent = Number.isFinite(n) ? formatScannerSignedPercent(n - 1) : '-';
            return;
        }
        if (row.kind === 'pct') {
            row.el.textContent = formatScannerSignedPercentPoints(Number(val) || 0);
            return;
        }
        if (row.kind === 'negPct') {
            row.el.textContent = formatScannerSignedPercentPoints(-(Number(val) || 0));
            return;
        }
        row.el.textContent = '-';
    });

    if (installerState.open) {
        renderScannerInstallerModuleList(scanner, stateObj);
    }
}

function formatScannerSignedPercent(value) {
    const pct = Math.round((Number(value) || 0) * 100);
    return `${pct >= 0 ? '+' : ''}${pct}%`;
}

function formatScannerSignedPercentPoints(value) {
    const pct = Math.round((Number(value) || 0) * 100);
    return `${pct >= 0 ? '+' : ''}${pct}%`;
}

function formatScannerModuleMeta(def) {
    if (!def) {
        return '';
    }
    if (def.slot === 'aperture') {
        const shape = String(def.shape || '').toUpperCase() || 'POINT';
        const targets = Math.max(1, Math.floor(Number(def.maxTargets) || 1));
        const splitMult = Number.isFinite(def.splitPenaltyMult) ? def.splitPenaltyMult : 1;
        const splitText = splitMult === 1 ? '' : ` • Split x${splitMult.toFixed(2)}`;
        return `${shape} • Targets ${targets}${splitText}`;
    }
    if (def.slot === 'drive') {
        const scanPower = Number.isFinite(def.scanPower) ? def.scanPower : 1;
        const heat = Math.max(0, Math.floor(Number(def.heatPerSec) || 0));
        const wide = Math.max(0, Math.min(1, Number(def.widePenaltyReduce) || 0));
        const wideText = wide > 0 ? ` • Wide ${formatScannerSignedPercentPoints(wide)}` : '';
        return `Power x${scanPower.toFixed(2)} • Heat ${heat}/s${wideText}`;
    }
    if (def.slot === 'resolver') {
        const ink = Number.isFinite(def.inkMult) ? def.inkMult : 1;
        const tier = Number.isFinite(def.tierWeightMult) ? def.tierWeightMult : 1;
        const multi = Math.max(0, Number(def.multiFragChanceAdd) || 0);
        const batch = Math.max(0, Number(def.batchEffAdd) || 0);
        const parts = [];
        if (ink !== 1) parts.push(`Ink ${formatScannerSignedPercent(ink - 1)}`);
        if (tier !== 1) parts.push(`Tier ${formatScannerSignedPercent(tier - 1)}`);
        if (multi) parts.push(`Extra ${formatScannerSignedPercentPoints(multi)}`);
        if (batch) parts.push(`Batch ${formatScannerSignedPercentPoints(batch)}`);
        return parts.join(' • ') || '—';
    }
    if (def.slot === 'stabilizer') {
        const zone = Math.max(0, Number(def.successZoneAdd) || 0);
        const overload = Math.max(0, Number(def.overloadRecoilReduce) || 0);
        const leech = Math.max(0, Number(def.leechDrainReduce) || 0);
        const parts = [];
        if (zone) parts.push(`Zone ${formatScannerSignedPercentPoints(zone)}`);
        if (overload) parts.push(`Overload ${formatScannerSignedPercentPoints(-overload)}`);
        if (leech) parts.push(`Leech ${formatScannerSignedPercentPoints(-leech)}`);
        return parts.join(' • ') || '—';
    }
    if (def.slot === 'cooling') {
        const heat = Math.max(0, Number(def.heatGainReduce) || 0);
        const sludge = Math.max(0, Number(def.sludgeGainReduce) || 0);
        const parts = [];
        if (heat) parts.push(`Heat ${formatScannerSignedPercentPoints(-heat)}`);
        if (sludge) parts.push(`Sludge ${formatScannerSignedPercentPoints(-sludge)}`);
        if (def.autoPurge) parts.push('Auto Purge');
        return parts.join(' • ') || '—';
    }
    return '';
}

function formatScannerCostLine(cost) {
    if (!cost) {
        return '';
    }
    const parts = [];
    if (cost.mats) {
        Object.keys(cost.mats).forEach((key) => {
            const need = Math.max(0, Math.floor(Number(cost.mats[key]) || 0));
            if (need) parts.push(`${formatInt(need)} ${SCANNER_CRAFT_LABELS.mats[key] || key}`);
        });
    }
    if (cost.comps) {
        Object.keys(cost.comps).forEach((key) => {
            const need = Math.max(0, Math.floor(Number(cost.comps[key]) || 0));
            if (need) parts.push(`${formatInt(need)} ${SCANNER_CRAFT_LABELS.comps[key] || key}`);
        });
    }
    if (cost.schematics) {
        Object.keys(cost.schematics).forEach((key) => {
            const need = Math.max(0, Math.floor(Number(cost.schematics[key]) || 0));
            if (need) parts.push(`${formatInt(need)} ${SCANNER_CRAFT_LABELS.schematics[key] || key}`);
        });
    }
    if (Number.isFinite(cost.sludge) && cost.sludge > 0) {
        parts.push(`${formatInt(Math.floor(cost.sludge))} Sludge`);
    }
    return parts.length ? `Cost: ${parts.join(', ')}` : '';
}

function updateScannerTabUi(force = false) {
    const scanner = scannerUiEls || (researchPanelEls ? researchPanelEls.scanner : null);
    const rootEl = scanner && (scanner.root || document.getElementById('scanner-tab-content'));
    if (!scanner || !rootEl || !rootEl.__scannerUiMounted) {
        return;
    }
    const state = getCanonicalState();
    ensureScannerCraftState(state);
    updateScannerUnlocksFromProgress();
    const craft = state.scannerCraft;

    const matsKey = Object.keys(SCANNER_CRAFT_LABELS.mats).map((k) => Math.floor(Number(craft.mats[k]) || 0)).join(',');
    const compsKey = Object.keys(SCANNER_CRAFT_LABELS.comps).map((k) => Math.floor(Number(craft.comps[k]) || 0)).join(',');
    const schemKey = Object.keys(SCANNER_CRAFT_LABELS.schematics).map((k) => `${Math.floor(Number(craft.schemFrags[k]) || 0)}/${Math.floor(Number(craft.schematics[k]) || 0)}`).join(',');
    const heat = Math.max(0, Number(craft.heat) || 0);
    const sludge = Math.max(0, Number(craft.sludge) || 0);
    const ownedModules = craft.ownedModules && typeof craft.ownedModules === 'object' ? craft.ownedModules : {};
    const ownedKey = Object.keys(ownedModules)
        .sort()
        .map((k) => `${k}:${Math.floor(Number(ownedModules[k]) || 0)}`)
        .join(',');
    const installedKey = JSON.stringify(craft.installed || {});
    const key = `${matsKey}|${compsKey}|${schemKey}|${Math.floor(heat)}|${Math.floor(sludge)}|${ownedKey}|${installedKey}`;
    if (!force && scanner._lastKey === key) {
        return;
    }
    scanner._lastKey = key;

    scanner._cells.mats.forEach((el, k) => {
        el.textContent = formatInt(Math.max(0, Math.floor(Number(craft.mats[k]) || 0)));
    });
    scanner._cells.comps.forEach((el, k) => {
        el.textContent = formatInt(Math.max(0, Math.floor(Number(craft.comps[k]) || 0)));
    });
    scanner._cells.schemFrags.forEach((el, k) => {
        const fr = Math.max(0, Math.floor(Number(craft.schemFrags[k]) || 0));
        const sc = Math.max(0, Math.floor(Number(craft.schematics[k]) || 0));
        el.textContent = `${formatInt(fr)}/10 • ${formatInt(sc)}`;
    });
    if (scanner.heatFill) {
        const ratio = Math.max(0, Math.min(1, heat / 1000));
        scanner.heatFill.style.width = `${(ratio * 100).toFixed(2)}%`;
    }
    if (scanner.heatText) {
        scanner.heatText.textContent = `${formatInt(Math.floor(heat))} / ${formatInt(1000)}`;
    }
    if (scanner.sludgeFill) {
        const ratio = Math.max(0, Math.min(1, sludge / 2000));
        scanner.sludgeFill.style.width = `${(ratio * 100).toFixed(2)}%`;
    }
    if (scanner.sludgeText) {
        scanner.sludgeText.textContent = `${formatInt(Math.floor(sludge))} / ${formatInt(2000)}`;
    }
    if (scanner.autoPurgeText) {
        const coolingInstalled = craft.installed && craft.installed.cooling ? craft.installed.cooling : null;
        scanner.autoPurgeText.textContent = coolingInstalled ? '' : '';
    }
    if (scanner._installed) {
        scanner._installed.forEach((entry, slot) => {
            const inst = craft.installed && craft.installed[slot] ? craft.installed[slot] : null;
            const id = inst && typeof inst === 'object' ? inst.id : inst;
            entry.sub.textContent = id ? String(id).toUpperCase() : '—';
        });
    }

    if (scanner._recipes) {
        scanner._recipes.forEach((entry, key) => {
            if (key === 'carbonFilterCraft') {
                const have = Math.max(0, Math.floor(Number(craft.comps.carbonFilter) || 0));
                entry.owned.textContent = `x${formatInt(have)}`;
                const mesh = Math.max(0, Math.floor(Number(craft.mats.mesh) || 0));
                const residue = Math.max(0, Math.floor(Number(craft.mats.residue) || 0));
                const paste = Math.max(0, Math.floor(Number(craft.mats.paste) || 0));
                const sludgeVal = Math.max(0, Number(craft.sludge) || 0);
                const maxByMesh = Math.floor(mesh / 20);
                const maxByResidue = Math.floor(residue / 10);
                const maxByPaste = Math.floor(paste / 5);
                const maxBySludge = Math.floor(sludgeVal / 40);
                const maxPossible = Math.max(0, Math.min(maxByMesh, maxByResidue, maxByPaste, maxBySludge));
                entry.buttons.forEach((btnCfg) => {
                    if (btnCfg._el) {
                        btnCfg._el.disabled = maxPossible <= 0;
                        btnCfg._el.setAttribute('aria-disabled', btnCfg._el.disabled ? 'true' : 'false');
                    }
                });
                return;
            }
            if (key.startsWith('schem-')) {
                const type = key.slice(6);
                const fr = Math.max(0, Math.floor(Number(craft.schemFrags[type]) || 0));
                const sc = Math.max(0, Math.floor(Number(craft.schematics[type]) || 0));
                entry.owned.textContent = `x${formatInt(sc)}`;
                entry.meta.textContent = `${formatInt(fr)}/10 Fragments • Schematics x${formatInt(sc)}`;
                const can = fr >= 10;
                entry.buttons.forEach((btnCfg) => {
                    if (btnCfg._el) {
                        btnCfg._el.disabled = !can;
                        btnCfg._el.setAttribute('aria-disabled', btnCfg._el.disabled ? 'true' : 'false');
                    }
                });
                return;
            }
            if (key.startsWith('mod-')) {
                const moduleId = key.slice(4);
                const def = getScannerModuleDefById(moduleId);
                const owned = Math.max(0, Math.floor(Number(ownedModules[moduleId]) || 0));
                entry.owned.textContent = `x${formatInt(owned)}`;
                const recipe = SCANNER_CRAFT_RECIPES[moduleId] || null;
                const reqOk = recipe && typeof recipe.requires === 'function' ? recipe.requires(state) : true;
                const costLine = recipe ? formatScannerCostLine(recipe.cost || {}) : '';
                const metaLine = formatScannerModuleMeta(def);
                if (!recipe) {
                    entry.meta.textContent = metaLine || '';
                } else if (!reqOk) {
                    entry.meta.textContent = `LOCKED • ${metaLine}`;
                } else {
                    entry.meta.textContent = [metaLine, costLine].filter(Boolean).join(' • ');
                }
                const maxPossible = reqOk && recipe ? getScannerCraftMaxForCosts(craft, recipe.cost || {}) : 0;
                entry.buttons.forEach((btnCfg) => {
                    if (btnCfg._el) {
                        btnCfg._el.disabled = maxPossible <= 0;
                        btnCfg._el.setAttribute('aria-disabled', btnCfg._el.disabled ? 'true' : 'false');
                    }
                });
                return;
            }
        });
    }

    updateScannerInstallerUi(scanner, state);
}

let scannerInstallUi = null;

function ensureScannerInstallUi() {
    if (scannerInstallUi && scannerInstallUi.layer && document.body.contains(scannerInstallUi.layer)) {
        return scannerInstallUi;
    }
    const layer = document.createElement('div');
    layer.id = 'scanner-install-layer';
    layer.className = 'scanner-install-layer';
    layer.setAttribute('aria-hidden', 'true');
    const dropdown = document.createElement('div');
    dropdown.className = 'scanner-install-dropdown';
    dropdown.setAttribute('role', 'listbox');
    dropdown.setAttribute('aria-hidden', 'true');
    layer.appendChild(dropdown);
    document.body.appendChild(layer);
    scannerInstallUi = { layer, dropdown, isOpen: false, slot: null, anchorRect: null };
    return scannerInstallUi;
}

function closeScannerInstallDropdown() {
    const ui = ensureScannerInstallUi();
    ui.isOpen = false;
    ui.slot = null;
    ui.anchorRect = null;
    ui.layer.classList.remove('is-open');
    ui.layer.setAttribute('aria-hidden', 'true');
    ui.dropdown.classList.remove('is-open');
    ui.dropdown.setAttribute('aria-hidden', 'true');
    ui.dropdown.textContent = '';
}

function handleScannerInstallDocumentPointerDown(event) {
    const ui = scannerInstallUi;
    if (!ui || !ui.isOpen) {
        return;
    }
    const target = event.target;
    if (!(target instanceof HTMLElement)) {
        return;
    }
    if (ui.dropdown.contains(target)) {
        return;
    }
    closeScannerInstallDropdown();
}

function handleScannerInstallKeyDown(event) {
    const ui = scannerInstallUi;
    if (!ui || !ui.isOpen) {
        return;
    }
    if (event.key === 'Escape') {
        event.preventDefault();
        closeScannerInstallDropdown();
    }
}

function installScannerModule(slotKey, moduleId) {
    const state = getCanonicalState();
    ensureScannerCraftState(state);
    const craft = state.scannerCraft;
    if (!craft || !craft.installed) {
        return false;
    }
    const def = getScannerModuleDefById(moduleId);
    if (!def) {
        return false;
    }
    craft.installed[slotKey] = { id: def.id, tier: def.tier || 1 };
    scheduleSave();
    updateScannerTabUi(true);
    return true;
}

function openScannerInstallDropdown(anchorEl, slotKey) {
    const ui = ensureScannerInstallUi();
    const state = getCanonicalState();
    ensureScannerCraftState(state);
    updateScannerUnlocksFromProgress();
    const craft = state.scannerCraft;
    const owned = craft.ownedModules && typeof craft.ownedModules === 'object' ? craft.ownedModules : {};
    const group = SCANNER_MODULES[slotKey];
    if (!group) {
        return;
    }
    const items = Object.keys(group)
        .map((id) => ({ id, def: group[id], qty: Math.max(0, Math.floor(Number(owned[id]) || 0)) }))
        .filter((entry) => entry.qty > 0);

    ui.dropdown.textContent = '';
    const header = document.createElement('div');
    header.className = 'scanner-install-header';
    header.textContent = `SELECT ${String(slotKey || '').toUpperCase()}`;
    ui.dropdown.appendChild(header);

    const list = document.createElement('div');
    list.className = 'scanner-install-list';
    ui.dropdown.appendChild(list);

    if (!items.length) {
        const empty = document.createElement('div');
        empty.className = 'scanner-install-empty';
        empty.textContent = 'No owned modules.';
        list.appendChild(empty);
    } else {
        items.forEach((entry) => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'scanner-install-item';
            btn.dataset.scannerInstallSlot = slotKey;
            btn.dataset.scannerInstallId = entry.id;
            const left = document.createElement('span');
            left.className = 'scanner-install-item-name';
            left.textContent = String(entry.id).toUpperCase();
            const right = document.createElement('span');
            right.className = 'scanner-install-item-qty';
            right.textContent = `x${formatInt(entry.qty)}`;
            btn.appendChild(left);
            btn.appendChild(right);
            list.appendChild(btn);
        });
    }

    const rect = anchorEl && typeof anchorEl.getBoundingClientRect === 'function' ? anchorEl.getBoundingClientRect() : null;
    ui.anchorRect = rect;
    ui.slot = slotKey;
    ui.isOpen = true;
    ui.layer.classList.add('is-open');
    ui.layer.setAttribute('aria-hidden', 'false');
    ui.dropdown.classList.add('is-open');
    ui.dropdown.setAttribute('aria-hidden', 'false');

    if (rect) {
        const padding = 10;
        const maxHeight = 320;
        const viewportW = window.innerWidth || 0;
        const viewportH = window.innerHeight || 0;
        const desiredWidth = Math.max(240, Math.min(360, rect.width));
        let left = Math.max(padding, Math.min(viewportW - padding - desiredWidth, rect.left));
        const belowSpace = viewportH - rect.bottom - padding;
        const aboveSpace = rect.top - padding;
        const openDown = belowSpace >= 220 || belowSpace >= aboveSpace;
        const maxH = Math.max(160, Math.min(maxHeight, openDown ? belowSpace : aboveSpace));
        ui.dropdown.style.maxHeight = `${Math.floor(maxH)}px`;
        ui.dropdown.style.width = `${Math.floor(desiredWidth)}px`;
        ui.dropdown.style.left = `${Math.floor(left)}px`;
        ui.dropdown.style.top = `${Math.floor(openDown ? rect.bottom + 8 : rect.top - 8)}px`;
        ui.dropdown.style.transform = openDown ? 'translateY(0)' : 'translateY(-100%)';
    }
}

document.addEventListener('mousedown', handleScannerInstallDocumentPointerDown, true);
document.addEventListener('keydown', handleScannerInstallKeyDown);
document.addEventListener('click', (event) => {
    const ui = scannerInstallUi;
    if (!ui || !ui.isOpen) {
        return;
    }
    const target = event.target;
    if (!(target instanceof HTMLElement)) {
        return;
    }
    const btn = target.closest('.scanner-install-item');
    if (!(btn instanceof HTMLElement)) {
        return;
    }
    const slot = btn.dataset ? btn.dataset.scannerInstallSlot : null;
    const id = btn.dataset ? btn.dataset.scannerInstallId : null;
    if (!slot || !id) {
        return;
    }
    event.preventDefault();
    if (installScannerModule(slot, id)) {
        closeScannerInstallDropdown();
    }
});

function handleScannerTabAction(element) {
    const action = element.dataset ? element.dataset.scannerAction : null;
    if (!action) {
        return;
    }
    if (action === 'craft-carbon') {
        const qty = element.dataset ? element.dataset.scannerQty : '1';
        const result = craftCarbonFilter(qty === 'max' ? 'max' : Number(qty));
        if (result && result.ok) {
            pushUiToast(`Crafted +${formatInt(result.crafted)} Carbon Filter`);
            updateScannerTabUi(true);
        } else {
            pushUiToast(result && result.reason ? result.reason : 'Unable to craft.');
        }
        return;
    }
    if (action === 'craft-schematic') {
        const schem = element.dataset ? element.dataset.scannerSchem : null;
        const qty = element.dataset ? element.dataset.scannerQty : '1';
        const result = craftSchematic(schem, qty === 'max' ? 'max' : Number(qty));
        if (result && result.ok) {
            const name = SCANNER_CRAFT_LABELS && SCANNER_CRAFT_LABELS.schematics && SCANNER_CRAFT_LABELS.schematics[schem]
                ? SCANNER_CRAFT_LABELS.schematics[schem]
                : String(schem || 'Schematic');
            pushUiToast(`Assembled +${formatInt(result.crafted)} ${name}`);
            updateScannerTabUi(true);
        } else {
            pushUiToast(result && result.reason ? result.reason : 'Unable to assemble.');
        }
        return;
    }
    if (action === 'craft-module') {
        const moduleId = element.dataset ? element.dataset.scannerModule : null;
        const qty = element.dataset ? element.dataset.scannerQty : '1';
        const result = craftScannerModule(moduleId, qty === 'max' ? 'max' : Number(qty));
        if (result && result.ok) {
            pushUiToast(`Crafted +${formatInt(result.crafted)} ${String(moduleId || '').toUpperCase()}`);
            updateScannerTabUi(true);
        } else {
            pushUiToast(result && result.reason ? result.reason : 'Unable to craft.');
        }
        return;
    }
    if (action === 'open-install') {
        const slotKey = element.dataset ? element.dataset.scannerSlot : null;
        if (slotKey) {
            openScannerInstallDropdown(element, slotKey);
        }
        return;
    }
}

function updateResearchPanel() {
    if (!researchPanelMounted || !researchPanelEls) {
        return;
    }
    const state = ensureResearchState();
    if (isScannerOverlayOpen || researchSubTab === 'scanner') {
        updateScannerTabUi(false);
    }
    const level = state.researchLevel;
    const needed = getResearchXpToNext(level);
    const xp = Math.max(0, Number(state.researchXp) || 0);
    const ratio = needed > 0 ? Math.max(0, Math.min(1, xp / needed)) : 0;
    const qcCredits = Math.floor(Math.max(0, Number(state.qcCredits) || 0));
    const upgradesState = state.scanUpgrades || { speedLvl: 0, tierOddsLvl: 0, multiFragLvl: 0, rareTypeChanceLvl: 0, qcYieldLvl: 0, successZoneLvl: 0 };
    const speedLevelKey = Math.max(0, Math.min(10, Math.floor(Number(upgradesState.speedLvl) || 0)));
    const tierLevelKey = Math.max(0, Math.min(10, Math.floor(Number(upgradesState.tierOddsLvl) || 0)));
    const multiLevelKey = Math.max(0, Math.min(10, Math.floor(Number(upgradesState.multiFragLvl) || 0)));
    const rareLevelKey = Math.max(0, Math.min(10, Math.floor(Number(upgradesState.rareTypeChanceLvl) || 0)));
    const qcYieldLevelKey = Math.max(0, Math.min(10, Math.floor(Number(upgradesState.qcYieldLvl) || 0)));
    const successZoneLevelKey = Math.max(0, Math.min(10, Math.floor(Number(upgradesState.successZoneLvl) || 0)));
    const fragmentsKey = FRAGMENT_TIER_ORDER.map((tier) => Math.max(0, Math.floor(Number(state.fragments[tier]) || 0))).join(',');
    const nextKey = `${level}|${Math.floor(xp)}|${needed}|${qcCredits}|${fragmentsKey}|${speedLevelKey}|${tierLevelKey}|${multiLevelKey}|${rareLevelKey}|${qcYieldLevelKey}|${successZoneLevelKey}`;
    if (nextKey === lastResearchPanelKey) {
        return;
    }
    lastResearchPanelKey = nextKey;
    researchPanelEls.level.textContent = formatInt(level);
    if (researchPanelEls.qcCredits) {
        researchPanelEls.qcCredits.textContent = formatInt(qcCredits);
    }
    researchPanelEls.xp.textContent = `${formatInt(Math.floor(xp))} / ${formatInt(needed)}`;
    researchPanelEls.xpFill.style.width = `${(ratio * 100).toFixed(2)}%`;
    FRAGMENT_TIER_ORDER.forEach((tier) => {
        const el = researchPanelEls.fragments[tier];
        if (!el) {
            return;
        }
        el.textContent = formatInt(Math.max(0, Math.floor(Number(state.fragments[tier]) || 0)));
    });
    const upgrades = state.scanUpgrades;
    researchPanelEls.scan.speed.textContent = `Lv ${formatInt(upgrades.speedLvl)} • ${getScanUpgradeEffectText(state, 'speedLvl')}`;
    researchPanelEls.scan.tier.textContent = `Lv ${formatInt(upgrades.tierOddsLvl)} • ${getScanUpgradeEffectText(state, 'tierOddsLvl')}`;
    researchPanelEls.scan.multi.textContent = `Lv ${formatInt(upgrades.multiFragLvl)} • ${getScanUpgradeEffectText(state, 'multiFragLvl')}`;
    researchPanelEls.scan.rare.textContent = `Lv ${formatInt(upgrades.rareTypeChanceLvl)} • ${getScanUpgradeEffectText(state, 'rareTypeChanceLvl')}`;
    if (researchPanelEls.scan.qcYield) {
        researchPanelEls.scan.qcYield.textContent = `Lv ${formatInt(upgrades.qcYieldLvl)} • ${getScanUpgradeEffectText(state, 'qcYieldLvl')}`;
    }
    const speedLevel = Math.max(0, Math.min(10, Math.floor(Number(upgrades.speedLvl) || 0)));
    const tierLevel = Math.max(0, Math.min(10, Math.floor(Number(upgrades.tierOddsLvl) || 0)));
    const multiLevel = Math.max(0, Math.min(10, Math.floor(Number(upgrades.multiFragLvl) || 0)));
    const rareLevel = Math.max(0, Math.min(10, Math.floor(Number(upgrades.rareTypeChanceLvl) || 0)));
    const speedCurrent = Math.max(0.35, Math.pow(0.92, speedLevel));
    const speedNext = Math.max(0.35, Math.pow(0.92, Math.min(10, speedLevel + 1)));
    const tierCurrent = Math.min(0.06, 0.006 * tierLevel);
    const tierNext = Math.min(0.06, 0.006 * Math.min(10, tierLevel + 1));
    const multiCurrent = Math.min(0.45, 0.05 * multiLevel);
    const multiNext = Math.min(0.45, 0.05 * Math.min(10, multiLevel + 1));
    const rareCurrent = Math.min(0.30, 0.05 + 0.02 * rareLevel);
    const rareNext = Math.min(0.30, 0.05 + 0.02 * Math.min(10, rareLevel + 1));
    const qcYieldLevel = Math.max(0, Math.min(10, Math.floor(Number(upgrades.qcYieldLvl) || 0)));
    const qcGainCurrent = Math.round(BASE_QC_GAIN * getQcYieldMultiplier(qcYieldLevel));
    const qcGainNext = Math.round(BASE_QC_GAIN * getQcYieldMultiplier(Math.min(10, qcYieldLevel + 1)));
    if (researchPanelEls.scan.speed) {
        researchPanelEls.scan.speed.textContent = speedLevel >= 10
            ? `Lv ${formatInt(speedLevel)} • Duration x${speedCurrent.toFixed(3)}`
            : `Lv ${formatInt(speedLevel)} • Duration x${speedCurrent.toFixed(3)} → x${speedNext.toFixed(3)}`;
    }
    if (researchPanelEls.scan.tier) {
        researchPanelEls.scan.tier.textContent = tierLevel >= 10
            ? `Lv ${formatInt(tierLevel)} • Tier Bias +${(tierCurrent * 100).toFixed(1)}%`
            : `Lv ${formatInt(tierLevel)} • Tier Bias +${(tierCurrent * 100).toFixed(1)}% → +${(tierNext * 100).toFixed(1)}%`;
    }
    if (researchPanelEls.scan.multi) {
        researchPanelEls.scan.multi.textContent = multiLevel >= 10
            ? `Lv ${formatInt(multiLevel)} • Extra Scrap ${(multiCurrent * 100).toFixed(0)}%`
            : `Lv ${formatInt(multiLevel)} • Extra Scrap ${(multiCurrent * 100).toFixed(0)}% → ${(multiNext * 100).toFixed(0)}%`;
    }
    if (researchPanelEls.scan.rare) {
        researchPanelEls.scan.rare.textContent = rareLevel >= 10
            ? `Lv ${formatInt(rareLevel)} • Special ${(rareCurrent * 100).toFixed(0)}%`
            : `Lv ${formatInt(rareLevel)} • Special ${(rareCurrent * 100).toFixed(0)}% → ${(rareNext * 100).toFixed(0)}%`;
    }
    const sanitizeScanText = (text) => String(text || '')
        .replace(/\u0007/g, '•')
        .replace(/\u001a/g, '→')
        .replace(/[\u0000-\u001f]/g, ' ');
    if (researchPanelEls.scan.speed) {
        researchPanelEls.scan.speed.textContent = sanitizeScanText(researchPanelEls.scan.speed.textContent);
    }
    if (researchPanelEls.scan.tier) {
        researchPanelEls.scan.tier.textContent = sanitizeScanText(researchPanelEls.scan.tier.textContent);
    }
    if (researchPanelEls.scan.multi) {
        researchPanelEls.scan.multi.textContent = sanitizeScanText(researchPanelEls.scan.multi.textContent);
    }
    if (researchPanelEls.scan.rare) {
        researchPanelEls.scan.rare.textContent = sanitizeScanText(researchPanelEls.scan.rare.textContent);
    }
    if (researchPanelEls.scan.speed) {
        researchPanelEls.scan.speed.textContent = speedLevel >= 10
            ? `Lv ${formatInt(speedLevel)} | Duration x${speedCurrent.toFixed(3)}`
            : `Lv ${formatInt(speedLevel)} | Duration x${speedCurrent.toFixed(3)} -> x${speedNext.toFixed(3)}`;
    }
    if (researchPanelEls.scan.tier) {
        researchPanelEls.scan.tier.textContent = tierLevel >= 10
            ? `Lv ${formatInt(tierLevel)} | Tier Bias +${(tierCurrent * 100).toFixed(1)}%`
            : `Lv ${formatInt(tierLevel)} | Tier Bias +${(tierCurrent * 100).toFixed(1)}% -> +${(tierNext * 100).toFixed(1)}%`;
    }
    if (researchPanelEls.scan.multi) {
        researchPanelEls.scan.multi.textContent = multiLevel >= 10
            ? `Lv ${formatInt(multiLevel)} | Extra Scrap ${(multiCurrent * 100).toFixed(0)}%`
            : `Lv ${formatInt(multiLevel)} | Extra Scrap ${(multiCurrent * 100).toFixed(0)}% -> ${(multiNext * 100).toFixed(0)}%`;
    }
    if (researchPanelEls.scan.rare) {
        researchPanelEls.scan.rare.textContent = rareLevel >= 10
            ? `Lv ${formatInt(rareLevel)} | Special ${(rareCurrent * 100).toFixed(0)}%`
            : `Lv ${formatInt(rareLevel)} | Special ${(rareCurrent * 100).toFixed(0)}% -> ${(rareNext * 100).toFixed(0)}%`;
    }
    if (researchPanelEls.scan.qcYield) {
        researchPanelEls.scan.qcYield.textContent = qcYieldLevel >= 10
            ? `Lv ${formatInt(qcYieldLevel)} | Ink/Inspect ${formatInt(qcGainCurrent)}`
            : `Lv ${formatInt(qcYieldLevel)} | Ink/Inspect ${formatInt(qcGainCurrent)} -> ${formatInt(qcGainNext)}`;
    }
    if (researchPanelEls.scan.successZone) {
        const zoneLevel = Math.max(0, Math.min(10, Math.floor(Number(upgrades.successZoneLvl) || 0)));
        researchPanelEls.scan.successZone.textContent = `Lv ${formatInt(zoneLevel)} | ${getScanUpgradeEffectText(state, 'successZoneLvl')}`;
    }
    const root = researchPanelHostEl || detailsStage;
    if (!root) {
        return;
    }
    const buyButtons = researchPanelEls.buyButtons || Array.from(root.querySelectorAll('.scan-upgrade-buy'));
    buyButtons.forEach((button) => {
        const key = button.dataset ? button.dataset.upgrade : null;
        if (!key) {
            return;
        }
        const currentLevel = Math.max(0, Math.min(10, Math.floor(Number(upgrades[key]) || 0)));
        const isMaxed = currentLevel >= 10;
        const cost = getScanUpgradeCost(key, currentLevel + 1);
        button.textContent = isMaxed ? 'MAX' : `BUY (${formatInt(cost)})`;
        button.disabled = isMaxed || !(state.qcCredits >= cost);
        button.setAttribute('aria-disabled', button.disabled ? 'true' : 'false');
    });
    const fuseButtons = researchPanelEls.fuseButtons || Array.from(root.querySelectorAll('.research-fuse-btn'));
    fuseButtons.forEach((button) => {
        const tier = button.dataset ? button.dataset.tier : null;
        const action = button.dataset ? button.dataset.action : null;
        if (!tier || !action) {
            return;
        }
        const available = Math.max(0, Math.floor(Number(state.fragments[tier]) || 0));
        const maxFuses = Math.floor(available / 4);
        button.disabled = maxFuses <= 0;
        button.setAttribute('aria-disabled', button.disabled ? 'true' : 'false');
        if (action === 'fuse-max') {
            button.textContent = maxFuses > 0 ? `${REBRAND.research.mergeMax} (${formatInt(maxFuses)})` : REBRAND.research.mergeMax;
        } else {
            button.textContent = REBRAND.research.merge1;
        }
    });
}

function renderResearchPanel() {
    const host = researchViewEl || detailsStage;
    if (!host) {
        return;
    }
    ensureResearchState();
    const card = buildResearchPanel();
    if (!card) {
        return;
    }
    if (upgradesScreenEl) {
        upgradesScreenEl.classList.add('is-research-active');
    }
    host.innerHTML = '';
    host.appendChild(card);

    if (blueprintInventoryBtn) {
        const actions = host.querySelector('.research-card-actions');
        const blueprintsBtn = host.querySelector('#research-blueprints');
        if (actions) {
            blueprintInventoryBtn.classList.add('is-in-research-header');
            blueprintInventoryBtn.classList.add('buy-button');
            if (blueprintsBtn && blueprintsBtn.parentNode === actions) {
                actions.insertBefore(blueprintInventoryBtn, blueprintsBtn);
            } else {
                actions.insertBefore(blueprintInventoryBtn, actions.firstChild);
            }
        }
    }

    if (!researchPanelMounted) {
        host.addEventListener('click', handleResearchPanelClick);
    }
    researchPanelMounted = true;
    researchPanelHostEl = host;
    researchPanelEls = {
        tabs: {
            qc: host.querySelector('[data-research-tab="qc"]'),
            scanner: host.querySelector('[data-research-tab="scanner"]')
        },
        level: host.querySelector('#research-level'),
        qcCredits: host.querySelector('#research-qc-credits'),
        xp: host.querySelector('#research-xp'),
        xpFill: host.querySelector('#research-xp-fill'),
        fragments: {
            t1: host.querySelector('#frag-t1'),
            t2: host.querySelector('#frag-t2'),
            t3: host.querySelector('#frag-t3'),
            t4: host.querySelector('#frag-t4'),
            t5: host.querySelector('#frag-t5')
        },
        scanner: {
            root: host.querySelector('#scanner-tab-content'),
            matsGrid: host.querySelector('#scanner-mats-grid'),
            compsGrid: host.querySelector('#scanner-comps-grid'),
            schemsGrid: host.querySelector('#scanner-schems-grid'),
            heatFill: host.querySelector('#scanner-heat-fill'),
            heatText: host.querySelector('#scanner-heat-text'),
            sludgeFill: host.querySelector('#scanner-sludge-fill'),
            sludgeText: host.querySelector('#scanner-sludge-text'),
            autoPurgeText: host.querySelector('#scanner-autopurge-text'),
            recipesList: host.querySelector('#scanner-recipes-list'),
            installedList: host.querySelector('#scanner-installed-list')
        },
        scan: {
            speed: host.querySelector('#scan-upgrade-speed'),
            tier: host.querySelector('#scan-upgrade-tier'),
            multi: host.querySelector('#scan-upgrade-multi'),
            rare: host.querySelector('#scan-upgrade-rare'),
            qcYield: host.querySelector('#scan-upgrade-qc-yield'),
            successZone: host.querySelector('#scan-upgrade-success-zone')
        },
        buyButtons: Array.from(host.querySelectorAll('.scan-upgrade-buy')),
        fuseButtons: Array.from(host.querySelectorAll('.research-fuse-btn'))
    };
    lastResearchPanelKey = '';
    updateResearchPanel();
    initScannerTabUi();
    setResearchSubTab(researchSubTab);
    updateAutoBuyToggleButton();
}

function updatePanelUI() {
    if (!panelDefinitions.length) {
        return;
    }
    const maxIndex = panelDefinitions.length - 1;
    if (maxIndex < 0) {
        return;
    }
    if (currentPanelIndex > maxIndex) {
        currentPanelIndex = maxIndex;
    } else if (currentPanelIndex < 0) {
        currentPanelIndex = 0;
    }

    panelDefinitions.forEach((panel, index) => {
        const panelEl = document.getElementById(panel.id);
        if (!panelEl) {
            return;
        }
        const isActive = index === currentPanelIndex;
        panelEl.classList.toggle('is-active', isActive);
        panelEl.setAttribute('aria-hidden', isActive ? 'false' : 'true');
        if ('inert' in panelEl) {
            panelEl.inert = !isActive;
        }
    });

    if (panelIndicatorEl) {
        const activePanel = panelDefinitions[currentPanelIndex];
        const panelName = activePanel ? activePanel.name : '';
        panelIndicatorEl.textContent = `Panel ${currentPanelIndex + 1} / ${panelDefinitions.length} \u2014 ${panelName || 'Panel'}`;
    }

    if (panelPrevBtn) {
        panelPrevBtn.disabled = currentPanelIndex === 0;
    }

    if (panelNextBtn) {
        panelNextBtn.disabled = currentPanelIndex === maxIndex;
    }

    if (panelTrackEl) {
        requestAnimationFrame(() => {
            syncPanelTrackHeight();
        });
    }

    const gatherIsActive = gatherPanelIndex !== -1 && gatherPanelIndex === currentPanelIndex;
    handleGatherPanelStateChange(gatherIsActive);

    const activePanelId = panelDefinitions[currentPanelIndex] ? panelDefinitions[currentPanelIndex].id : '';
    const upgradesIsActive = activePanelId === 'panel-upgrades';
    if (worldStackEl) {
        worldStackEl.classList.toggle('is-upgrades', upgradesIsActive);
    }
    if (!upgradesIsActive && isCurrencyMenuOpen) {
        closeCurrencyMenu();
    }
}

function setPanel(index) {
    if (!panelDefinitions.length) {
        return;
    }
    if (index < 0 || index >= panelDefinitions.length) {
        return;
    }
    if (index === currentPanelIndex) {
        return;
    }
    perfWrap('panel switch', () => {
        const direction = index > currentPanelIndex ? 'forward' : 'backward';
        const prevPanel = getPanelElementByIndex(currentPanelIndex);
        const nextPanel = getPanelElementByIndex(index);

        if (prevPanel) {
            clearPanelTransitionClasses(prevPanel);
            prevPanel.classList.add(direction === 'forward' ? 'panel-rotate-out-left' : 'panel-rotate-out-right');
        }

        if (nextPanel) {
            clearPanelTransitionClasses(nextPanel);
            nextPanel.classList.add(direction === 'forward' ? 'panel-rotate-in-right' : 'panel-rotate-in-left');
        }

        currentPanelIndex = index;
        updatePanelUI();
        updateTopCurrencyBar();
        updateUpgradesResearchLayout();
    });
}

function goPrevPanel() {
    if (currentPanelIndex === 0) {
        return;
    }
    setPanel(currentPanelIndex - 1);
}

function goNextPanel() {
    if (currentPanelIndex === panelDefinitions.length - 1) {
        return;
    }
    setPanel(currentPanelIndex + 1);
}

function shouldIgnorePanelHotkey(event) {
    const target = event.target;
    if (!target) {
        return false;
    }
    if (target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement) {
        return true;
    }
    return Boolean(target.isContentEditable);
}

function handlePanelHotkeys(event) {
    if (!event || shouldIgnorePanelHotkey(event)) {
        return;
    }
    if (event.key === 'q' || event.key === 'Q') {
        event.preventDefault();
        goPrevPanel();
    } else if (event.key === 'e' || event.key === 'E') {
        event.preventDefault();
        goNextPanel();
    }
}

if (panelPrevBtn) {
    panelPrevBtn.addEventListener('click', goPrevPanel);
}

if (panelNextBtn) {
    panelNextBtn.addEventListener('click', goNextPanel);
}

document.addEventListener('keydown', handlePanelHotkeys);
window.addEventListener('keydown', handleScrollKeys, { capture: true });
window.addEventListener('wheel', preventGlobalScroll, { passive: false });
window.addEventListener('touchmove', preventGlobalScroll, { passive: false });
window.addEventListener('resize', handleViewportMetricsChange);
window.addEventListener('orientationchange', handleViewportMetricsChange);
window.addEventListener('load', handleViewportMetricsChange);
document.addEventListener('visibilitychange', handleOrbVisibilityChange);
if (window.visualViewport) {
    window.visualViewport.addEventListener('resize', handleViewportMetricsChange);
    window.visualViewport.addEventListener('scroll', handleViewportMetricsChange);
}
window.addEventListener('focus', handleOrbVisibilityChange);
window.addEventListener('blur', handleOrbVisibilityChange);

if (buyModeToggle) {
    buyModeToggle.addEventListener('click', handleBuyModeToggle);
}

buyModeOptions.forEach((option) => {
    option.addEventListener('click', handleBuyModeOptionClick);
});

if (currencyBtn) {
    currencyBtn.addEventListener('click', toggleCurrencyMenu);
}

document.addEventListener('click', handleBuyModeDocumentClick);
document.addEventListener('keydown', handleBuyModeKeydown);
document.addEventListener('click', handleCurrencyDocumentClick);
document.addEventListener('keydown', handleCurrencyKeydown);
document.addEventListener('click', handleAdminDocumentClick);
document.addEventListener('keydown', handleAdminKeydown);
document.addEventListener('mouseup', () => {
    isPerkDragPlacing = false;
    isPerkDragRemoving = false;
    deleteDragMode = null;
    isRoutingDragActive = false;
    routingDragLastNode = null;
    if (isRoutingModeActive && isRoutingArmed) {
        routingStartNode = null;
    }
});

settingsNavButtons.forEach((button) => {
    const sectionId = button.dataset.settingsNav;
    button.setAttribute('aria-pressed', button.classList.contains('is-active') ? 'true' : 'false');
    button.addEventListener('click', () => setSettingsSection(sectionId));
});

function initializeApp() {
    if (appInitialized) {
        return;
    }
    appInitialized = true;
    try {
        document.addEventListener('contextmenu', (event) => {
            event.preventDefault();
        });
        if (scanModeToggleBtn) {
            scanModeToggleBtn.addEventListener('click', () => {
                setScanModeEnabled(!isScanModeEnabled());
            });
            updateScanModeToggleUI();
        }
        buildCurrencyMenu();
        mountCurrencySelectorPill();
        setCurrencyType(activeCurrencyType);
        updateUpgradesResearchLayout();
        ensureAutoBuyToggleButton();
        updateAutoBuyToggleButton();
        startAutobuyLoop();
        initDebugStrip();
        exposeDebugHelpers();
        initializeSettingsToggles();
        setSettingsSection(activeSettingsSection);
        setBuyMode(buyMode);
        initAdminMenu();
        initBlueprintsUI();
        initPerksUI();
        startTrainingBackgroundLoop();
        if (typeof window !== 'undefined' && window.Calibrate && typeof window.Calibrate.initCalibrateUI === 'function') {
            window.Calibrate.initCalibrateUI();
        }
        updateWorldPill();
        renderStats();
        updatePanelUI();
        handleViewportMetricsChange();
        requestAnimationFrame(() => {
            handleViewportMetricsChange();
            syncPanelTrackHeight();
        });
        initCanvas();
        updateTopCurrencyBar();
    } catch (error) {
        console.error('initializeApp failed', error);
        try {
            updatePanelUI();
            updateTopCurrencyBar();
        } catch (secondaryError) {
            console.error('updatePanelUI failed', secondaryError);
        }
    }
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeApp);
} else {
    requestAnimationFrame(() => initializeApp());
}

function getPanelElementByIndex(index) {
    const definition = panelDefinitions[index];
    if (!definition) {
        return null;
    }
    return document.getElementById(definition.id);
}

function clearPanelTransitionClasses(panel) {
    panelTransitionClassNames.forEach((className) => panel.classList.remove(className));
}

function handlePanelTransitionEnd(event) {
    if (event.target !== event.currentTarget) {
        return;
    }
    if (event.propertyName !== 'transform') {
        return;
    }
    clearPanelTransitionClasses(event.currentTarget);
    routingRefresh('panel-transition');
}

function syncPanelTrackHeight() {
    if (!panelTrackEl) {
        return;
    }
    const activePanel = getPanelElementByIndex(currentPanelIndex);
    if (!activePanel) {
        return;
    }
    const measuredHeight = measurePanelContentHeight(activePanel);
    if (!Number.isFinite(measuredHeight) || measuredHeight <= 0) {
        return;
    }
    applyPanelScaling(measuredHeight);
}

let viewportMetricsRafPending = false;
let lastHudBottomPx = NaN;
let lastPanelRegionHeightPx = NaN;

function updateHudRegion() {
    const hudBottom = getHudBottomPixels();
    const availableHeight = Math.max(window.innerHeight - hudBottom, 1);
    if (!Number.isFinite(lastHudBottomPx) || Math.abs(hudBottom - lastHudBottomPx) > 0.5) {
        docEl.style.setProperty('--hud-bottom', `${hudBottom.toFixed(2)}px`);
        lastHudBottomPx = hudBottom;
    }
    if (!Number.isFinite(lastPanelRegionHeightPx) || Math.abs(availableHeight - lastPanelRegionHeightPx) > 0.5) {
        docEl.style.setProperty('--panel-region-height', `${availableHeight.toFixed(2)}px`);
        lastPanelRegionHeightPx = availableHeight;
    }
}

function getAvailablePanelRegion() {
    const computed = parseFloat(getComputedStyle(docEl).getPropertyValue('--panel-region-height'));
    if (!Number.isNaN(computed) && computed > 0) {
        return computed;
    }
    return Math.max(window.innerHeight - getHudBottomPixels(), 1);
}

function getHudBottomPixels() {
    if (progressPillEl) {
        const rect = progressPillEl.getBoundingClientRect();
        if (rect) {
            return rect.bottom;
        }
    }
    const fallback = parseFloat(getComputedStyle(docEl).getPropertyValue('--hud-bottom'));
    return Number.isNaN(fallback) ? 0 : fallback;
}

function applyPanelScaling(measuredHeight) {
    const normalizedHeight = Number.isFinite(measuredHeight) && measuredHeight > 0 ? measuredHeight : 1;
    const availableHeightRaw = getAvailablePanelRegion();
    const availableHeight = Number.isFinite(availableHeightRaw) && availableHeightRaw > 0 ? availableHeightRaw : Math.max(window.innerHeight || normalizedHeight, normalizedHeight);
    const safetyOffset = Math.max(Math.min(availableHeight * 0.04, 80), 16);
    const minTarget = Math.min(availableHeight, 160);
    const usableHeight = Math.max(Math.min(availableHeight - safetyOffset, availableHeight), minTarget);
    const scale = Math.min(1, usableHeight / normalizedHeight);
    const fillTarget = Math.min(Math.max(availableHeight * 0.96, 240), availableHeight);
    const scaledHeight = Math.max(Math.min(normalizedHeight * scale, availableHeight), fillTarget);
    docEl.style.setProperty('--panel-scale', Number.isFinite(scale) ? scale.toFixed(4) : '1');
    docEl.style.setProperty('--panel-track-height', `${scaledHeight}px`);
}

function measurePanelContentHeight(panelEl) {
    if (!panelEl) {
        return 0;
    }
    const contentEl = panelEl.firstElementChild;
    if (contentEl) {
        const contentHeight = Math.max(contentEl.scrollHeight, contentEl.offsetHeight);
        if (contentHeight > 0) {
            return contentHeight;
        }
    }
    return Math.max(panelEl.scrollHeight, panelEl.offsetHeight, 0);
}

function handleViewportMetricsChange() {
    if (viewportMetricsRafPending) {
        return;
    }
    viewportMetricsRafPending = true;
    requestAnimationFrame(() => {
        viewportMetricsRafPending = false;
        updateHudRegion();
        syncPanelTrackHeight();
        if (isPerksOverlayOpen) {
            routingRefresh('viewport-metrics');
        }
    });
}

function preventGlobalScroll(event) {
    if (!event || !(event.target instanceof Element)) {
        event.preventDefault();
        return;
    }

    const target = event.target;

    if (target.closest('input, textarea, select, [contenteditable=\"true\"]')) {
        return;
    }

    const isScrollable = (el) => {
        if (!el) return false;
        const style = window.getComputedStyle(el);
        const overflowY = style.overflowY;
        if (overflowY !== 'auto' && overflowY !== 'scroll') return false;
        return el.scrollHeight > el.clientHeight + 1;
    };

    const findScrollableAncestor = (start) => {
        let node = start;
        while (node && node !== document.body && node !== document.documentElement) {
            if (isScrollable(node)) return node;
            node = node.parentElement;
        }
        return null;
    };

    const scrollable = findScrollableAncestor(target);
    if (!scrollable) {
        event.preventDefault();
        return;
    }

    if (event.type !== 'wheel') {
        return;
    }

    const deltaY = Number(event.deltaY) || 0;
    const maxScrollTop = Math.max(0, scrollable.scrollHeight - scrollable.clientHeight);
    const atTop = scrollable.scrollTop <= 0;
    const atBottom = scrollable.scrollTop >= maxScrollTop - 1;

    const canScrollUp = deltaY < 0 && !atTop;
    const canScrollDown = deltaY > 0 && !atBottom;

    if (!canScrollUp && !canScrollDown) {
        event.preventDefault();
    }
}

function handleScrollKeys(event) {
    const keyIdentifier = event.code || event.key || '';
    if (!scrollBlockKeys.has(keyIdentifier) && !scrollBlockKeys.has(event.code) && !scrollBlockKeys.has(event.key)) {
        return;
    }
    if (shouldIgnorePanelHotkey(event)) {
        return;
    }
    event.preventDefault();
}

const ORB_CONFIG = {
    dotCount: 1,
    baseSamples: 112,
    minSamples: 96,
    cooldownMs: 5000,
    cooldownJitter: 0,
    blobSpeed: 0.00035,
    blobAmplitudeRatio: 0.08,
    baseRadiusRatio: 0.4,
    dotRadiusRatio: 0.05,
    spawnAttempts: 80,
    pulseDuration: 220,
    safeMarginMultiplier: 0.35,
    repulseSigma: 0.35,
    repulseStrengthScale: 1.1,
    activeResizeFrames: 6,
    minCanvasSize: 320,
    dotSpacingMultiplier: 2.25,
    dotSpacingMinMultiplier: 1.5,
    dotSpacingRelaxAttempts: 16
};
const BASE_DOT_RADIUS_RATIO = ORB_CONFIG.dotRadiusRatio;
const DOT_EDGE_GAP_PX = CALIBRATE_SPAWN_SAFE_PADDING;
const DOT_EDGE_GAP_MIN_PX = 3;
const DOT_GAP_PX = 6;
const DOT_SPAWN_MAX_ATTEMPTS = 400;
const DOT_EDGE_CLEARANCE_MIN = 6;
const DOT_EDGE_CLEARANCE_RATIO = 0.75;

const DOT_RANGE_BASE_RADIUS_PX = 120;
const DOT_RANGE_STEP_RADIUS_PX = 40;
const DOT_RANGE_CLICK_FEEDBACK_MS = 120;

const ENABLE_CLICK_PULSE = false;

const TWO_PI = Math.PI * 2;

const orbState = {
    canvas: orbCanvas,
    ctx: null,
    dpr: window.devicePixelRatio || 1,
    width: 0,
    height: 0,
    centerX: 0,
    centerY: 0,
    baseRadius: 0,
    dotRadius: 0,
    blobPath: null,
    blobPoints: [],
    boundarySamples: [],
    blobBoundingRadius: 0,
    timeMs: 0,
    dots: [],
    activeDotCount: 0,
    pulses: [],
    dotSprite: null,
    spriteSize: 0,
    sampleCount: ORB_CONFIG.baseSamples,
    dotCount: ORB_CONFIG.dotCount,
    animationFrame: null,
    lastTimestamp: 0,
    fpsSamples: [],
    fpsElapsed: 0,
    lastFpsAverage: null,
    degradeApplied: false,
    auraStrength: 0.35,
    isActive: false,
    resizeObserver: null,
    rafPending: false,
    lastCssW: 0,
    lastCssH: 0,
    lastDpr: 0,
    rafId: null,
    needsResize: false,
    justResumed: false,
    pointerBound: false,
    resizeRetryFrames: 0,
    lastGoodCssW: 0,
    lastGoodCssH: 0,
    lastGoodDpr: 0,
    pendingClicks: [],
    ignoreClickUntil: 0,
    wasHidden: false,
    hasSpawnedInitialDot: false,
    respawnDelayMs: DOT_RESPAWN_BASE_DELAY_MS,
    dotSpatialHash: new Map(),
    dotHashCellSize: 1
};

const automationState = {
    lastAutoAimAt: 0,
    lastAutobuyAt: 0,
    automationElapsedMs: 0
};

function applyUpgradeEffectsToOrb() {
    const effects = ensureUpgradeEffects();
    ORB_CONFIG.cooldownMs = effects.cooldownMs || ORB_CONFIG.cooldownMs;
    if (!orbState) {
        return;
    }
    const spawnRateMult = getCalibrateEffects().spawnRateMult || 1;
    const baseRespawn = effects.respawnDelayMs || DOT_RESPAWN_BASE_DELAY_MS;
    orbState.respawnDelayMs = baseRespawn / Math.max(0.0001, spawnRateMult);
    orbState.dotCount = Math.max(1, Math.round(effects.dotCount || 1));
    orbState.needsResize = true;
    if (orbState.hasSpawnedInitialDot) {
        initDots(true);
    }
    if (isGatherActive()) {
        sizeOrbCanvas(true);
    }
    updateDotCounterDisplay();
}

function diag(...args) {
    if (!ORB_DIAG) return;
    // eslint-disable-next-line no-console
    console.log('[ORB]', ...args);
}

function resetOrbState() {
    if (!Array.isArray(orbState.dots)) {
        orbState.dots = [];
    }
    orbState.dots.forEach((dot) => {
        if (!dot) {
            return;
        }
        setDotActive(dot, false);
        dot.x = NaN;
        dot.y = NaN;
        dot.spawnedAt = 0;
        dot.readyAt = 0;
        dot.ready = false;
        dot.coolingDown = true;
        dot.progress = 0;
        dot.cooldownMs = ensureUpgradeEffects().cooldownMs || ORB_CONFIG.cooldownMs;
        dot.respawnAt = NaN;
        cancelDotRespawn(dot);
    });
    orbState.activeDotCount = 0;
    orbState.pendingClicks.length = 0;
    orbState.pulses.length = 0;
    orbState.hasSpawnedInitialDot = false;
    orbState.timeMs = 0;
    orbState.ignoreClickUntil = performance.now();
    clearDotSpatialHash();
    updateDotCounterDisplay();
}

function initCanvas() {
    if (!orbCanvas || orbState.ctx) {
        return;
    }
    const ctx = orbCanvas.getContext('2d');
    if (!ctx) {
        return;
    }
    orbState.canvas = orbCanvas;
    orbState.ctx = ctx;
    orbCanvas.style.touchAction = 'none';
    sizeOrbCanvas(true);
    requestAnimationFrame(() => sizeOrbCanvas(true));
    bindPointer();
    window.addEventListener('resize', handleOrbViewportChange);
    window.addEventListener('orientationchange', handleOrbViewportChange);
    if (window.visualViewport) {
        window.visualViewport.addEventListener('resize', handleOrbViewportChange);
        window.visualViewport.addEventListener('scroll', handleOrbViewportChange);
    }
    if (!orbState.resizeObserver && typeof ResizeObserver !== 'undefined') {
        orbState.resizeObserver = new ResizeObserver(() => {
            requestAnimationFrame(() => {
                if (isGatherActive()) {
                    sizeOrbCanvas(false);
                }
            });
        });
        orbState.resizeObserver.observe(orbCanvas);
    }
    resetOrbState();
    orbState.lastTimestamp = performance.now();
    orbState.animationFrame = requestAnimationFrame(animationStep);
}

function handleOrbViewportChange() {
    if (!isGatherActive()) {
        return;
    }
    requestAnimationFrame(() => sizeOrbCanvas(true));
}

function handleOrbVisibilityChange() {
    if (document.hidden) {
        orbState.wasHidden = true;
        orbState.pendingClicks.length = 0;
        return;
    }
    orbState.wasHidden = false;
    const now = performance.now();
    orbState.lastTimestamp = now;
    orbState.ignoreClickUntil = now + 150;
    orbState.resizeRetryFrames = Math.max(orbState.resizeRetryFrames, 3);
    orbState.needsResize = true;
    if (isGatherActive()) {
        startOrb();
    }
}

function getCanvasCSSSize() {
    const identityTransforms = new Set(['none', 'matrix(1, 0, 0, 1, 0, 0)', 'matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1)']);
    let anchor = gatherPanelEl || orbState.canvas || orbCanvas || document.documentElement;
    const doc = document.documentElement;
    while (anchor && anchor !== doc) {
        const style = window.getComputedStyle(anchor);
        if (!style.transform || identityTransforms.has(style.transform)) {
            break;
        }
        anchor = anchor.parentElement || doc;
    }
    const measureEl = anchor || doc;
    const rect = measureEl.getBoundingClientRect();
    return { width: Math.max(0, rect.width), height: Math.max(0, rect.height) };
}

function sizeOrbCanvas(force = false) {
    if (!orbCanvas) {
        orbCanvas = document.getElementById('orbCanvas');
    }
    if (!orbCanvas) {
        return false;
    }
    if (!orbState.canvas || !orbState.ctx || orbCanvas !== orbState.canvas) {
        const ctx = orbCanvas.getContext('2d');
        if (!ctx) {
            return false;
        }
        orbState.canvas = orbCanvas;
        orbState.ctx = ctx;
        orbState.pointerBound = false;
    }
    if (!isGatherActive() && !force) {
        return false;
    }
    const { width, height } = getCanvasCSSSize();
    const dpr = window.devicePixelRatio || 1;
    if (width < ORB_CONFIG.minCanvasSize || height < ORB_CONFIG.minCanvasSize) {
        return false;
    }
    const cssWidth = Math.round(width);
    const cssHeight = Math.round(height);
    const unchanged = !force && cssWidth === orbState.lastCssW && cssHeight === orbState.lastCssH && dpr === orbState.lastDpr;
    if (unchanged) {
        return true;
    }
    orbState.lastCssW = cssWidth;
    orbState.lastCssH = cssHeight;
    orbState.lastDpr = dpr;
    orbState.lastGoodCssW = cssWidth;
    orbState.lastGoodCssH = cssHeight;
    orbState.lastGoodDpr = dpr;
    orbState.dpr = dpr;
    orbState.canvas.style.width = `${cssWidth}px`;
    orbState.canvas.style.height = `${cssHeight}px`;
    orbState.canvas.width = Math.max(1, Math.round(cssWidth * dpr));
    orbState.canvas.height = Math.max(1, Math.round(cssHeight * dpr));
    orbState.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    orbState.width = cssWidth;
    orbState.height = cssHeight;
    orbState.centerX = cssWidth / 2;
    orbState.centerY = cssHeight / 2 + ORB_CENTER_Y_OFFSET_PX;
    const minDim = Math.max(1, Math.min(cssWidth, cssHeight));
    const baseRadius = minDim * ORB_CONFIG.baseRadiusRatio;
    const effects = ensureUpgradeEffects();
    const sizeScale = effects.dotSizeScale || 1;
    orbState.baseRadius = baseRadius;
    orbState.dotRadius = Math.max(2, baseRadius * BASE_DOT_RADIUS_RATIO * sizeScale);
    buildBlobPath(orbState.timeMs);
    initSprites();
    initDots(false);
    return true;
}

function bindPointer() {
    if (!orbCanvas) {
        orbCanvas = document.getElementById('orbCanvas');
    }
    if (!orbCanvas || orbState.pointerBound) {
        return;
    }
    orbCanvas.addEventListener('pointerdown', handlePointerDown);
    orbCanvas.addEventListener('pointermove', handlePointerMove);
    orbCanvas.addEventListener('pointerup', handlePointerUp);
    orbCanvas.addEventListener('pointercancel', handlePointerUp);
    orbCanvas.addEventListener('pointerleave', handlePointerLeave);
    orbState.pointerBound = true;
}

function isGatherActive() {
    const panel = gatherPanelEl || document.getElementById('panel-gather');
    if (!panel) {
        return false;
    }
    const isActiveClass = panel.classList.contains('is-active');
    const ariaHidden = panel.getAttribute('aria-hidden') === 'true';
    return isActiveClass && !ariaHidden;
}

function startOrb() {
    if (!orbCanvas) {
        orbCanvas = document.getElementById('orbCanvas');
    }
    if (!orbCanvas) {
        return;
    }
    const loopRunning = Boolean(orbState.animationFrame);
    orbState.isActive = true;
    orbState.wasHidden = false;
    orbState.needsResize = true;
    orbState.justResumed = true;
    orbState.resizeRetryFrames = ORB_CONFIG.activeResizeFrames;
    if (!loopRunning) {
        orbState.lastTimestamp = 0;
        orbState.animationFrame = requestAnimationFrame(animationStep);
    }
    sizeOrbCanvas(true);
}

function stopOrb() {
    orbState.isActive = false;
    if (orbState.animationFrame) {
        cancelAnimationFrame(orbState.animationFrame);
        orbState.animationFrame = null;
    }
    orbState.rafPending = false;
}

function handleGatherPanelStateChange(isActive) {
    if (!orbState.canvas) {
        return;
    }
    requestAnimationFrame(() => {
        const activeNow = isGatherActive();
        if (isActive && activeNow) {
            const rect = orbCanvas ? orbCanvas.getBoundingClientRect() : {};
            const parentRect = orbCanvas && orbCanvas.parentElement ? orbCanvas.parentElement.getBoundingClientRect() : {};
            const canvasStyle = orbCanvas ? window.getComputedStyle(orbCanvas) : null;
            diag('gather active', {
                currentPanelIndex,
                gatherPanelIndex,
                aria: orbCanvas ? orbCanvas.getAttribute('aria-hidden') : null,
                visible: activeNow,
                canvasRect: rect,
                parentRect,
                style: canvasStyle ? { display: canvasStyle.display, visibility: canvasStyle.visibility, opacity: canvasStyle.opacity } : null
            });
            startOrb();
        } else {
            diag('gather inactive', { currentPanelIndex, gatherPanelIndex, visible: activeNow });
            stopOrb();
            orbState.resizeRetryFrames = 0;
        }
        updateDotCounterDisplay();
    });
}

function initSprites() {
    if (!orbState.ctx || !orbState.dotRadius) {
        return;
    }
    const size = Math.max(8, Math.ceil(orbState.dotRadius * 4));
    const spriteCanvas = document.createElement('canvas');
    spriteCanvas.width = size * orbState.dpr;
    spriteCanvas.height = size * orbState.dpr;
    const spriteCtx = spriteCanvas.getContext('2d');
    if (!spriteCtx) {
        return;
    }
    spriteCtx.setTransform(orbState.dpr, 0, 0, orbState.dpr, 0, 0);
    const center = size / 2;
    spriteCtx.clearRect(0, 0, size, size);
    const fillGradient = spriteCtx.createRadialGradient(center, center, orbState.dotRadius * 0.2, center, center, orbState.dotRadius);
    fillGradient.addColorStop(0, '#1f0e34');
    fillGradient.addColorStop(1, '#08030f');
    spriteCtx.fillStyle = fillGradient;
    spriteCtx.beginPath();
    spriteCtx.arc(center, center, orbState.dotRadius * 0.9, 0, TWO_PI);
    spriteCtx.fill();
    spriteCtx.strokeStyle = 'rgba(181, 140, 255, 0.35)';
    spriteCtx.lineWidth = orbState.dotRadius * 0.3;
    spriteCtx.shadowColor = 'rgba(181, 140, 255, 0.1)';
    spriteCtx.shadowBlur = orbState.dotRadius * 0.18;
    spriteCtx.beginPath();
    spriteCtx.arc(center, center, orbState.dotRadius * 0.95, 0, TWO_PI);
    spriteCtx.stroke();
    spriteCtx.shadowBlur = 0;
    spriteCtx.strokeStyle = 'rgba(255, 255, 255, 0.28)';
    spriteCtx.lineWidth = orbState.dotRadius * 0.2;
    spriteCtx.beginPath();
    spriteCtx.arc(center, center, orbState.dotRadius * 0.45, 0, TWO_PI);
    spriteCtx.stroke();
    spriteCtx.strokeStyle = 'rgba(96, 69, 158, 0.35)';
    spriteCtx.lineWidth = orbState.dotRadius * 0.1;
    spriteCtx.beginPath();
    spriteCtx.arc(center, center, orbState.dotRadius * 0.7, 0, TWO_PI);
    spriteCtx.stroke();
    orbState.dotSprite = spriteCanvas;
    orbState.spriteSize = size;
}

function recountActiveDots() {
    if (!Array.isArray(orbState.dots)) {
        orbState.activeDotCount = 0;
        return 0;
    }
    let active = 0;
    orbState.dots.forEach((dot) => {
        if (dot && dot.active && Number.isFinite(dot.x) && Number.isFinite(dot.y)) {
            active += 1;
        }
    });
    orbState.activeDotCount = active;
    return active;
}

function setDotActive(dot, isActive) {
    if (!dot) {
        return;
    }
    const prevCounted = Boolean(dot.active) && Number.isFinite(dot.x) && Number.isFinite(dot.y);
    dot.active = Boolean(isActive);
    const nextCounted = Boolean(dot.active) && Number.isFinite(dot.x) && Number.isFinite(dot.y);
    if (prevCounted === nextCounted) {
        return;
    }
    if (!Number.isFinite(orbState.activeDotCount)) {
        orbState.activeDotCount = recountActiveDots();
        return;
    }
    orbState.activeDotCount += nextCounted ? 1 : -1;
    if (orbState.activeDotCount < 0) {
        orbState.activeDotCount = 0;
    }
}

function initDots(forceRespawn = false) {
    const desired = Math.max(1, Math.round(orbState.dotCount));
    if (!Array.isArray(orbState.dots)) {
        orbState.dots = [];
    }
    clearDotSpatialHash();
    if (orbState.dots.length < desired) {
        for (let i = orbState.dots.length; i < desired; i += 1) {
            orbState.dots.push(createDot());
        }
    }
    orbState.dots.forEach((dot, index) => {
        if (!dot) {
            return;
        }
        dot.id = dot.id || (dotIdCounter += 1);
        const shouldRemainActive = Boolean(dot.active) && index < desired;
        if (dot.active !== shouldRemainActive) {
            setDotActive(dot, shouldRemainActive);
        }
        if (index >= desired) {
            removeDotFromSpatialHash(dot);
            setDotActive(dot, false);
            dot.ready = false;
            dot.hashKey = null;
            dot.x = NaN;
            dot.y = NaN;
            cancelDotRespawn(dot);
            return;
        }
        if (forceRespawn || !dot.active || !Number.isFinite(dot.x) || !Number.isFinite(dot.y)) {
            if (!spawnDot(dot)) {
                setDotActive(dot, false);
                dot.ready = false;
                dot.hashKey = null;
                dot.x = NaN;
                dot.y = NaN;
                dot.respawnAt = getNowMs() + 250;
            }
        } else {
            addDotToSpatialHash(dot);
        }
    });
    if (!orbState.hasSpawnedInitialDot && !forceRespawn) {
        orbState.dots.forEach((dot) => {
            if (!dot) {
                return;
            }
            setDotActive(dot, false);
            dot.x = NaN;
            dot.y = NaN;
            dot.ready = false;
            dot.coolingDown = true;
            dot.spawnedAt = 0;
            dot.readyAt = 0;
            dot.progress = 0;
        });
        orbState.activeDotCount = 0;
        updateDotCounterDisplay();
        return;
    }
    rebuildDotSpatialHash();
    if (!Number.isFinite(orbState.activeDotCount)) {
        recountActiveDots();
    }
    updateDotCounterDisplay();
}

function maybeSpawnInitialDot(gatherActive) {
    if (orbState.hasSpawnedInitialDot) {
        return;
    }
    if (!gameLoaded) {
        return;
    }
    const canvasReady = Number.isFinite(orbState.width) && Number.isFinite(orbState.height) && orbState.width >= ORB_CONFIG.minCanvasSize && orbState.height >= ORB_CONFIG.minCanvasSize;
    const gatherVisible = typeof gatherActive === 'boolean' ? gatherActive : isGatherActive();
    if (!canvasReady || !gatherVisible) {
        return;
    }
    initDots(true);
    orbState.hasSpawnedInitialDot = true;
    updateDotCounterDisplay();
}

function createDot() {
    const fallbackCooldown = ensureUpgradeEffects().cooldownMs || ORB_CONFIG.cooldownMs;
    const dot = {
        id: (dotIdCounter += 1),
        dotId: dotIdCounter,
        x: NaN,
        y: NaN,
        scanDurationBaseMs: SCAN_DURATION_MIN_MS + Math.random() * (SCAN_DURATION_MAX_MS - SCAN_DURATION_MIN_MS),
        scanSuccessZoneStart: 0,
        scanSuccessZoneEnd: 0,
        scanDuration: 0,
        spawnedAt: 0,
        readyAt: 0,
        cooldownMs: fallbackCooldown,
        coolingDown: true,
        ready: false,
        progress: 0,
        active: false,
        hashKey: null,
        respawnAt: NaN,
        specialType: 'normal',
        hasShield: false,
        spawnTime: 0,
        fizzleAfterMs: 0,
        drainedSoFar: 0,
        linkPairId: null,
        linkBoostUntilMs: 0,
        isMiniDot: false,
        canSplit: false,
        radiusScale: 1
    };
    return dot;
}

function spawnDot(dot, timestamp = getNowMs()) {
    if (!dot) {
        return false;
    }
    removeDotFromSpatialHash(dot);
    const minSpacing = getMinDotSpacing();
    const minSpacingSq = minSpacing * minSpacing;
    const now = timestamp;
    let attempts = 0;
    let edgeGap = DOT_EDGE_GAP_PX;
    let placed = false;
    while (attempts < DOT_SPAWN_MAX_ATTEMPTS) {
        const theta = Math.random() * TWO_PI;
        const boundaryRadius = getBoundaryRadiusAtAngle(theta);
        const padding = getDotEdgePadding(edgeGap);
        const usableRadius = Math.max(padding, boundaryRadius - padding);
        if (usableRadius <= padding) {
            attempts += 1;
            continue;
        }
        const span = Math.max(usableRadius - padding, 1);
        const ratio = Math.random();
        const distance = padding + ratio * span;
        const x = orbState.centerX + Math.cos(theta) * distance;
        const y = orbState.centerY + Math.sin(theta) * distance;
        if (!Number.isFinite(x) || !Number.isFinite(y)) {
            attempts += 1;
            continue;
        }
        if (!isPositionClearForSpawn(x, y, minSpacingSq, dot)) {
            attempts += 1;
            if (attempts % Math.max(1, ORB_CONFIG.dotSpacingRelaxAttempts || 16) === 0 && edgeGap > DOT_EDGE_GAP_MIN_PX) {
                edgeGap = Math.max(DOT_EDGE_GAP_MIN_PX, edgeGap - 0.5);
            }
            continue;
        }
        const effects = ensureUpgradeEffects();
        const fallbackCooldown = ORB_CONFIG.cooldownMs || 5000;
        const baseCooldown = effects.cooldownMs || fallbackCooldown;
        const cooldownMs = Math.max(500, Math.min(5000, Number(baseCooldown) || fallbackCooldown));
        dot.cooldownMs = cooldownMs;
        dot.spawnedAt = now;
        dot.readyAt = now + cooldownMs;
        dot.ready = cooldownMs <= 0;
        dot.coolingDown = !dot.ready;
        dot.progress = dot.ready ? 1 : 0;
        dot.x = x;
        dot.y = y;
        setDotActive(dot, true);
        dot.scanDurationBaseMs = SCAN_DURATION_MIN_MS + Math.random() * (SCAN_DURATION_MAX_MS - SCAN_DURATION_MIN_MS);
        {
            const zone = rollSuccessfulScanZone(getScanSuccessZoneLevel());
            dot.scanSuccessZoneStart = zone.start;
            dot.scanSuccessZoneEnd = zone.end;
        }
        dot.scanDuration = dot.scanDurationBaseMs;
        dot.dotId = dot.id;
        assignDotSpecialType(dot);
        if (dot.specialType === 'link') {
            const pairCandidate = orbState.dots.find((other) => other
                && other !== dot
                && other.active
                && !other.isMiniDot
                && (other.specialType === 'normal' || !other.specialType)) || null;
            if (pairCandidate) {
                resetDotSpecialState(pairCandidate);
                pairCandidate.specialType = 'link';
                pairCandidate.linkPairId = dot.linkPairId;
                pairCandidate.linkBoostUntilMs = 0;
            } else {
                dot.specialType = 'normal';
                dot.linkPairId = null;
                dot.linkBoostUntilMs = 0;
            }
        }
        addDotToSpatialHash(dot);
        dot.respawnAt = NaN;
        placed = true;
        break;
    }
    if (!placed) {
        setDotActive(dot, false);
        dot.ready = false;
        dot.hashKey = null;
        dot.x = NaN;
        dot.y = NaN;
        const retryDelay = Math.max(200, orbState.respawnDelayMs || DOT_RESPAWN_BASE_DELAY_MS);
        dot.respawnAt = now + retryDelay;
    }
    return placed;
}

function beginDotRespawn(dot) {
    if (!dot) {
        return;
    }
    if (scanState.isActive && (scanState.activeDotId === dot.dotId || scanState.activeDotId === dot.id)) {
        cancelActiveScan();
    }
    resetDotSpecialState(dot);
    removeDotFromSpatialHash(dot);
    setDotActive(dot, false);
    dot.ready = false;
    dot.coolingDown = true;
    dot.progress = 0;
    dot.spawnedAt = 0;
    dot.readyAt = 0;
    dot.x = NaN;
    dot.y = NaN;
    const delay = orbState.respawnDelayMs || DOT_RESPAWN_BASE_DELAY_MS;
    dot.respawnAt = getNowMs() + delay;
    updateDotCounterDisplay();
}

function cancelDotRespawn(dot) {
    if (!dot) {
        return;
    }
    dot.respawnAt = NaN;
}

function processDotRespawns(now) {
    if (!Array.isArray(orbState.dots)) {
        return;
    }
    let spawned = false;
    orbState.dots.forEach((dot) => {
        if (!dot || dot.active || !Number.isFinite(dot.respawnAt)) {
            return;
        }
        if (now >= dot.respawnAt) {
            dot.respawnAt = NaN;
            if (spawnDot(dot, now)) {
                spawned = true;
            }
        }
    });
    if (spawned) {
        updateDotCounterDisplay();
    }
}

function update(dt, timeMs, absoluteNow) {
    const canUpdateDots = Array.isArray(orbState.dots) && orbState.hasSpawnedInitialDot;
    if (canUpdateDots) {
        const effectsCooldown = ensureUpgradeEffects().cooldownMs || ORB_CONFIG.cooldownMs;
        const normalizedCooldown = Math.max(500, Math.min(5000, Number(effectsCooldown) || ORB_CONFIG.cooldownMs || 5000));
        orbState.dots.forEach((dot) => {
            if (!dot || !dot.active) {
                if (dot) {
                    dot.ready = false;
                    dot.coolingDown = true;
                    dot.progress = 0;
                }
                return;
            }
            if (Number(dot.cooldownMs) !== normalizedCooldown) {
                dot.cooldownMs = normalizedCooldown;
                if (Number.isFinite(dot.spawnedAt) && dot.spawnedAt > 0) {
                    dot.readyAt = dot.spawnedAt + normalizedCooldown;
                }
            }
            const fallback = Math.max(1, Number(dot.cooldownMs) || ORB_CONFIG.cooldownMs || 5000);
            if (!Number.isFinite(dot.spawnedAt) || dot.spawnedAt <= 0) {
                dot.spawnedAt = absoluteNow;
            }
            if (!Number.isFinite(dot.readyAt) || dot.readyAt <= dot.spawnedAt) {
                dot.readyAt = dot.spawnedAt + fallback;
            }
            const elapsed = Math.max(0, absoluteNow - dot.spawnedAt);
            const progress = fallback > 0 ? Math.max(0, Math.min(1, elapsed / fallback)) : 1;
            const ready = absoluteNow >= dot.readyAt;
            dot.progress = ready ? 1 : progress;
            dot.ready = ready;
            dot.coolingDown = !ready;
        });
    }
    if (ENABLE_CLICK_PULSE) {
        orbState.pulses = orbState.pulses.filter((pulse) => timeMs - pulse.start < ORB_CONFIG.pulseDuration);
    }
    if (dt > 0) {
        trackFps(dt);
    }
    updateDebugStrip(absoluteNow);
    assertState(absoluteNow);
}

function render(timeMs) {
    const ctx = orbState.ctx;
    if (!ctx) {
        return;
    }
    const rect = orbState.canvas ? orbState.canvas.getBoundingClientRect() : { width: 0, height: 0 };
    const cssWidth = orbState.width || Math.round(rect.width);
    const cssHeight = orbState.height || Math.round(rect.height);
    if (cssWidth < 2 || cssHeight < 2) {
        return;
    }
    ctx.clearRect(0, 0, cssWidth, cssHeight);
    const blobPath = buildBlobPath(timeMs) || buildFallbackBlobPath();
    if (blobPath) {
        drawBlob(ctx, blobPath);
    }
    drawDots(ctx, timeMs, blobPath);
    if (ENABLE_CLICK_PULSE) {
        drawPulses(ctx, timeMs);
    }
}

function buildBlobPath(timeMs) {
    if (!orbState.baseRadius) {
        return null;
    }
    const sampleCount = Math.max(ORB_CONFIG.minSamples, Math.round(orbState.sampleCount));
    const amplitude = orbState.baseRadius * ORB_CONFIG.blobAmplitudeRatio;
    const time = (timeMs || 0) * ORB_CONFIG.blobSpeed;
    const frequencies = [0.6, 1, 1.6, 2.2, 3.1, 4.3];
    const dot = orbState.dots[0];
    const dotValid = dot && Number.isFinite(dot.x) && Number.isFinite(dot.y);
    const dotRadius = orbState.dotRadius || 1;
    const safeMargin = dotRadius * (1 + ORB_CONFIG.safeMarginMultiplier);
    const repulseStrength = safeMargin * ORB_CONFIG.repulseStrengthScale;
    const dotAngle = dotValid ? Math.atan2(dot.y - orbState.centerY, dot.x - orbState.centerX) : null;
    const points = [];
    for (let i = 0; i < sampleCount; i += 1) {
        const theta = (i / sampleCount) * TWO_PI;
        let offset = 0;
        frequencies.forEach((freq, index) => {
            offset += Math.sin(theta * freq + time * (index + 1) * 0.45 + index * 1.2);
        });
        offset = (offset / frequencies.length) * amplitude;
        if (dotValid && dotAngle !== null) {
            const diff = shortestAngleDiff(theta, dotAngle);
            const repel = repulseStrength * Math.exp(-(diff * diff) / (2 * ORB_CONFIG.repulseSigma * ORB_CONFIG.repulseSigma));
            offset += repel;
        }
        const desiredRadius = Math.max(10, orbState.baseRadius + offset);
        const safeRadius = getSafeRadiusForAngle(theta, desiredRadius);
        const radius = Math.max(10, safeRadius);
        points.push({
            x: orbState.centerX + Math.cos(theta) * radius,
            y: orbState.centerY + Math.sin(theta) * radius
        });
    }
    if (dotValid && dotAngle !== null) {
        const requiredDistance = dotRadius + safeMargin;
        for (let i = 0; i < points.length; i += 1) {
            const point = points[i];
            const dx = point.x - dot.x;
            const dy = point.y - dot.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < requiredDistance) {
                const push = requiredDistance - dist;
                const nx = dx / (dist || 1);
                const ny = dy / (dist || 1);
                point.x += nx * push;
                point.y += ny * push;
            }
        }
    }
    const path = new Path2D();
    const boundarySamples = [];
    const len = points.length;
    for (let i = 0; i < len; i += 1) {
        const p0 = points[(i - 1 + len) % len];
        const p1 = points[i];
        const p2 = points[(i + 1) % len];
        const p3 = points[(i + 2) % len];
        if (i === 0) {
            path.moveTo(p1.x, p1.y);
        }
        const cp1x = p1.x + (p2.x - p0.x) / 6;
        const cp1y = p1.y + (p2.y - p0.y) / 6;
        const cp2x = p2.x - (p3.x - p1.x) / 6;
        const cp2y = p2.y - (p3.y - p1.y) / 6;
        path.bezierCurveTo(cp1x, cp1y, cp2x, cp2y, p2.x, p2.y);
        const dx = p1.x - orbState.centerX;
        const dy = p1.y - orbState.centerY;
        boundarySamples.push({
            x: p1.x,
            y: p1.y,
            angle: normalizeAngle((i / len) * TWO_PI),
            radius: Math.sqrt(dx * dx + dy * dy)
        });
    }
    path.closePath();
    orbState.blobPath = path;
    orbState.blobPoints = points;
    orbState.blobBoundingRadius = orbState.baseRadius + amplitude;
    orbState.boundarySamples = boundarySamples;
    return path;
}

function getSafeRadiusForAngle(theta, baseRadius) {
    const dots = orbState.dots;
    if (!Array.isArray(dots) || !dots.length) {
        return baseRadius;
    }
    const dotRadius = orbState.dotRadius || 0;
    const clearance = getEdgeSafetyPadding();
    const cosTheta = Math.cos(theta);
    const sinTheta = Math.sin(theta);
    let requiredRadius = baseRadius;
    for (let i = 0; i < dots.length; i += 1) {
        const dot = dots[i];
        if (!dot || !dot.active || !Number.isFinite(dot.x) || !Number.isFinite(dot.y)) {
            continue;
        }
        const dx = dot.x - orbState.centerX;
        const dy = dot.y - orbState.centerY;
        const projection = dx * cosTheta + dy * sinTheta;
        if (!Number.isFinite(projection)) {
            continue;
        }
        const neededRadius = projection + dotRadius + clearance;
        if (neededRadius > requiredRadius) {
            requiredRadius = neededRadius;
        }
    }
    return requiredRadius;
}

function drawBlob(ctx, blobPath) {
    if (!blobPath) {
        return;
    }
    ctx.save();
    ctx.strokeStyle = 'rgba(181, 140, 255, 0.16)';
    ctx.lineWidth = 2.4;
    ctx.shadowColor = 'transparent';
    ctx.shadowBlur = 0;
    ctx.stroke(blobPath);
    ctx.lineWidth = 1.2;
    ctx.strokeStyle = 'rgba(225, 209, 255, 0.9)';
    ctx.stroke(blobPath);
    ctx.restore();
}

function buildFallbackBlobPath() {
    if (!orbState.baseRadius) {
        return null;
    }
    const circle = new Path2D();
    circle.arc(orbState.centerX, orbState.centerY, orbState.baseRadius, 0, TWO_PI);
    orbState.blobPath = circle;
    orbState.blobBoundingRadius = orbState.baseRadius;
    orbState.boundarySamples = [
        { angle: 0, radius: orbState.baseRadius, x: orbState.centerX + orbState.baseRadius, y: orbState.centerY },
        { angle: Math.PI / 2, radius: orbState.baseRadius, x: orbState.centerX, y: orbState.centerY + orbState.baseRadius },
        { angle: Math.PI, radius: orbState.baseRadius, x: orbState.centerX - orbState.baseRadius, y: orbState.centerY },
        { angle: (3 * Math.PI) / 2, radius: orbState.baseRadius, x: orbState.centerX, y: orbState.centerY - orbState.baseRadius }
    ];
    return circle;
}

function getBoundaryRadiusAtAngle(theta) {
    const samples = orbState.boundarySamples;
    if (!samples || !samples.length) {
        return orbState.baseRadius || 0;
    }
    const normalized = normalizeAngle(theta);
    const total = samples.length;
    if (total === 1) {
        return samples[0].radius;
    }
    const exactIndex = (normalized / TWO_PI) * total;
    const indexA = Math.floor(exactIndex) % total;
    const indexB = (indexA + 1) % total;
    const sampleA = samples[indexA];
    const sampleB = samples[indexB];
    const t = exactIndex - Math.floor(exactIndex);
    return sampleA.radius + (sampleB.radius - sampleA.radius) * t;
}

function getEdgeSafetyPadding() {
    const dotRadius = orbState.dotRadius || 0;
    return Math.max(DOT_EDGE_CLEARANCE_MIN, dotRadius * DOT_EDGE_CLEARANCE_RATIO);
}

function getDotEdgePadding(extraGap = DOT_EDGE_GAP_PX) {
    const dotRadius = orbState.dotRadius || 0;
    const clearanceBase = getEdgeSafetyPadding();
    const spawnSafePadding = Math.max(0, Number(getCalibrateEffects().spawnSafePadding) || 0);
    const clearance = Math.max(clearanceBase + spawnSafePadding, extraGap);
    return Math.max(0, dotRadius + clearance);
}


function getMinDotSpacing() {
    return Math.max(2, (orbState.dotRadius || 0) * 2 + DOT_GAP_PX);
}

function ensureDotSpatialHash() {
    if (!orbState.dotSpatialHash) {
        orbState.dotSpatialHash = new Map();
    }
}

function clearDotSpatialHash() {
    ensureDotSpatialHash();
    orbState.dotSpatialHash.clear();
    if (Array.isArray(orbState.dots)) {
        orbState.dots.forEach((dot) => {
            if (dot) {
                dot.hashKey = null;
            }
        });
    }
}

function getDotHashCellSize() {
    const size = Math.max(4, (orbState.dotRadius || 0) * 2 + DOT_GAP_PX);
    orbState.dotHashCellSize = size;
    return size;
}

function getDotHashKey(x, y) {
    const size = getDotHashCellSize();
    const gx = Math.floor(x / size);
    const gy = Math.floor(y / size);
    return `${gx}:${gy}`;
}

function addDotToSpatialHash(dot) {
    if (!dot || !dot.active || !Number.isFinite(dot.x) || !Number.isFinite(dot.y)) {
        return;
    }
    ensureDotSpatialHash();
    const key = getDotHashKey(dot.x, dot.y);
    dot.hashKey = key;
    if (!orbState.dotSpatialHash.has(key)) {
        orbState.dotSpatialHash.set(key, []);
    }
    orbState.dotSpatialHash.get(key).push(dot);
}

function removeDotFromSpatialHash(dot) {
    if (!dot || !dot.hashKey || !orbState.dotSpatialHash) {
        return;
    }
    const bucket = orbState.dotSpatialHash.get(dot.hashKey);
    if (!bucket) {
        dot.hashKey = null;
        return;
    }
    const index = bucket.indexOf(dot);
    if (index !== -1) {
        bucket.splice(index, 1);
    }
    if (!bucket.length) {
        orbState.dotSpatialHash.delete(dot.hashKey);
    }
    dot.hashKey = null;
}

function rebuildDotSpatialHash() {
    clearDotSpatialHash();
    if (!Array.isArray(orbState.dots)) {
        return;
    }
    orbState.dots.forEach((dot) => addDotToSpatialHash(dot));
}

function getNeighborDotsAtPosition(x, y) {
    if (!orbState.dotSpatialHash || !orbState.dotSpatialHash.size) {
        return [];
    }
    const size = getDotHashCellSize();
    const gx = Math.floor(x / size);
    const gy = Math.floor(y / size);
    const neighbors = [];
    for (let ix = gx - 1; ix <= gx + 1; ix += 1) {
        for (let iy = gy - 1; iy <= gy + 1; iy += 1) {
            const key = `${ix}:${iy}`;
            const bucket = orbState.dotSpatialHash.get(key);
            if (bucket && bucket.length) {
                neighbors.push(...bucket);
            }
        }
    }
    return neighbors;
}

function getNeighborDots(dot) {
    if (!dot || !Number.isFinite(dot.x) || !Number.isFinite(dot.y)) {
        return [];
    }
    return getNeighborDotsAtPosition(dot.x, dot.y);
}

function isPositionClearForSpawn(x, y, minDistSq, ignoreDot = null) {
    const neighbors = getNeighborDotsAtPosition(x, y);
    for (let i = 0; i < neighbors.length; i += 1) {
        const other = neighbors[i];
        if (!other || other === ignoreDot || !other.active) {
            continue;
        }
        const dx = x - other.x;
        const dy = y - other.y;
        const distSq = dx * dx + dy * dy;
        if (distSq < minDistSq) {
            return false;
        }
    }
    return true;
}

function drawDots(ctx, now, blobPath) {
    if (!orbState.dotSprite) {
        return;
    }
    if (!orbState.hasSpawnedInitialDot) {
        return;
    }
    const size = orbState.spriteSize;
    const nowMs = performance.now();
    orbState.dots.forEach((dot) => {
        if (!dot || !dot.active || !Number.isFinite(dot.x) || !Number.isFinite(dot.y)) {
            return;
        }
        const scale = Math.max(0.35, Math.min(1, Number(dot.radiusScale) || 1));
        let drawSize = size * scale;
        let showBrightness = false;
        let brightnessAlpha = 0;
        if (dot.clickedAt && Number.isFinite(dot.clickedAt)) {
            const elapsed = nowMs - dot.clickedAt;
            if (elapsed < DOT_RANGE_CLICK_FEEDBACK_MS) {
                const progress = elapsed / DOT_RANGE_CLICK_FEEDBACK_MS;
                drawSize = (size * scale) * (1 - 0.15 * (1 - progress));
                showBrightness = true;
                brightnessAlpha = 0.25 * (1 - progress);
            }
        }
        const adjustedX = dot.x - drawSize / 2;
        const adjustedY = dot.y - drawSize / 2;
        ctx.drawImage(orbState.dotSprite, adjustedX, adjustedY, drawSize, drawSize);
        if (showBrightness && brightnessAlpha > 0) {
            ctx.save();
            ctx.globalAlpha = brightnessAlpha;
            ctx.fillStyle = 'rgba(255, 255, 255, 0.4)';
            ctx.beginPath();
            ctx.arc(dot.x, dot.y, drawSize * 0.5, 0, TWO_PI);
            ctx.fill();
            ctx.restore();
        }
        drawCooldown(ctx, dot, now);
        drawDotSpecialOverlay(ctx, dot, nowMs);
    });
}

function drawCooldown(ctx, dot, now) {
    const scale = Math.max(0.35, Math.min(1, Number(dot.radiusScale) || 1));
    const radius = orbState.dotRadius * 0.8 * scale;
    ctx.save();
    ctx.lineWidth = Math.max(1.5, orbState.dotRadius * 0.25 * scale);
    ctx.lineCap = 'round';
    if (dot.ready) {
        ctx.strokeStyle = 'rgba(189, 151, 255, 0.85)';
        ctx.beginPath();
        ctx.arc(dot.x, dot.y, radius, 0, TWO_PI);
        ctx.stroke();
        ctx.restore();
        return;
    }
    const startAngle = -Math.PI / 2;
    const endAngle = startAngle + (dot.progress || 0) * TWO_PI;
    ctx.strokeStyle = 'rgba(181, 140, 255, 0.85)';
    ctx.beginPath();
    ctx.arc(dot.x, dot.y, radius, startAngle, endAngle, false);
    ctx.stroke();
    ctx.restore();
}

function drawDotSpecialOverlay(ctx, dot, nowMs) {
    if (!dot || !dot.active) {
        return;
    }
    const type = dot.specialType || 'normal';
    if (type === 'normal') {
        return;
    }
    const scale = Math.max(0.35, Math.min(1, Number(dot.radiusScale) || 1));
    const radius = orbState.dotRadius * 0.85 * scale;
    ctx.save();
    ctx.translate(dot.x, dot.y);
    ctx.lineWidth = Math.max(1.6, radius * 0.12);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    if (type === 'shielded') {
        if (!dot.hasShield) {
            ctx.restore();
            return;
        }
        ctx.strokeStyle = 'rgba(120, 210, 255, 0.9)';
        ctx.beginPath();
        ctx.arc(0, 0, radius * 1.05, 0, TWO_PI);
        ctx.stroke();
        ctx.globalAlpha = 0.55;
        ctx.beginPath();
        ctx.arc(0, 0, radius * 0.72, 0, TWO_PI);
        ctx.stroke();
        ctx.restore();
        return;
    }

    if (type === 'split') {
        ctx.strokeStyle = 'rgba(181, 140, 255, 0.95)';
        ctx.beginPath();
        ctx.moveTo(0, radius * 0.4);
        ctx.lineTo(0, -radius * 0.05);
        ctx.moveTo(0, -radius * 0.05);
        ctx.lineTo(-radius * 0.32, -radius * 0.35);
        ctx.moveTo(0, -radius * 0.05);
        ctx.lineTo(radius * 0.32, -radius * 0.35);
        ctx.stroke();
        ctx.restore();
        return;
    }

    if (type === 'charged') {
        ctx.strokeStyle = 'rgba(255, 222, 140, 0.95)';
        ctx.beginPath();
        ctx.moveTo(-radius * 0.18, -radius * 0.48);
        ctx.lineTo(radius * 0.06, -radius * 0.12);
        ctx.lineTo(-radius * 0.06, -radius * 0.12);
        ctx.lineTo(radius * 0.18, radius * 0.48);
        ctx.lineTo(-radius * 0.06, radius * 0.12);
        ctx.lineTo(radius * 0.06, radius * 0.12);
        ctx.stroke();
        ctx.restore();
        return;
    }

    if (type === 'leech') {
        ctx.strokeStyle = 'rgba(255, 120, 140, 0.9)';
        ctx.beginPath();
        ctx.moveTo(0, -radius * 0.48);
        ctx.quadraticCurveTo(radius * 0.42, -radius * 0.05, 0, radius * 0.5);
        ctx.quadraticCurveTo(-radius * 0.42, -radius * 0.05, 0, -radius * 0.48);
        ctx.stroke();
        ctx.restore();
        return;
    }

    if (type === 'link') {
        const boosted = dot.linkBoostUntilMs && nowMs < dot.linkBoostUntilMs;
        ctx.strokeStyle = boosted ? 'rgba(190, 255, 255, 0.95)' : 'rgba(140, 210, 255, 0.9)';
        ctx.beginPath();
        ctx.arc(-radius * 0.22, 0, radius * 0.22, 0, TWO_PI);
        ctx.arc(radius * 0.22, 0, radius * 0.22, 0, TWO_PI);
        ctx.moveTo(-radius * 0.02, -radius * 0.12);
        ctx.lineTo(radius * 0.02, radius * 0.12);
        ctx.stroke();
        if (boosted) {
            ctx.globalAlpha = 0.55;
            ctx.beginPath();
            ctx.arc(0, 0, radius * 1.05, 0, TWO_PI);
            ctx.stroke();
        }
        ctx.restore();
        return;
    }

    if (type === 'overload') {
        ctx.strokeStyle = 'rgba(255, 90, 90, 0.92)';
        ctx.beginPath();
        ctx.moveTo(0, -radius * 0.55);
        ctx.lineTo(radius * 0.5, radius * 0.42);
        ctx.lineTo(-radius * 0.5, radius * 0.42);
        ctx.closePath();
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(0, -radius * 0.18);
        ctx.lineTo(0, radius * 0.16);
        ctx.stroke();
        ctx.fillStyle = 'rgba(255, 90, 90, 0.92)';
        ctx.beginPath();
        ctx.arc(0, radius * 0.3, radius * 0.05, 0, TWO_PI);
        ctx.fill();
        ctx.restore();
        return;
    }
    ctx.restore();
}

function drawPulses(ctx, now) {
    if (!orbState.pulses.length) {
        return;
    }
    orbState.pulses = orbState.pulses.filter((pulse) => {
        const elapsed = now - pulse.start;
        if (elapsed > ORB_CONFIG.pulseDuration) {
            return false;
        }
        const progress = elapsed / ORB_CONFIG.pulseDuration;
        ctx.save();
        ctx.globalAlpha = 1 - progress;
        ctx.strokeStyle = `rgba(181, 140, 255, ${0.8 * (1 - progress)})`;
        ctx.lineWidth = 2 + progress * 8;
        ctx.beginPath();
        ctx.arc(pulse.x, pulse.y, orbState.dotRadius + progress * 24, 0, TWO_PI);
        ctx.stroke();
        ctx.restore();
        return true;
    });
}

function getScanDurationMultiplier() {
    const state = getCanonicalState();
    const upgrades = state && state.scanUpgrades ? state.scanUpgrades : null;
    const level = upgrades ? Math.max(0, Math.floor(Number(upgrades.speedLvl) || 0)) : 0;
    return Math.max(0.35, Math.pow(0.92, level));
}

function getQcYieldMultiplier(levelOverride = null) {
    const level = levelOverride === null
        ? (() => {
            const state = getCanonicalState();
            const upgrades = state && state.scanUpgrades ? state.scanUpgrades : null;
            return upgrades ? Math.max(0, Math.min(QC_YIELD_MAX_LEVEL, Math.floor(Number(upgrades.qcYieldLvl) || 0))) : 0;
        })()
        : Math.max(0, Math.min(QC_YIELD_MAX_LEVEL, Math.floor(Number(levelOverride) || 0)));

    // Level 0 => 1x, Level 10 => 100x (exact), so BASE_QC_GAIN*mult hits 500 at max.
    return 1 + (99 * (level / QC_YIELD_MAX_LEVEL));
}

function getQcCostMultiplier() {
    return Math.max(1, Number(getQcYieldMultiplier()) || 1);
}

function getScaledQcCost(baseCost) {
    const base = Math.max(0, Number(baseCost) || 0);
    if (!base) {
        return 0;
    }
    return Math.ceil(base * getQcCostMultiplier());
}

function getRareDotTypeChance() {
    const state = getCanonicalState();
    const upgrades = state && state.scanUpgrades ? state.scanUpgrades : null;
    const level = upgrades ? Math.max(0, Math.floor(Number(upgrades.rareTypeChanceLvl) || 0)) : 0;
    return Math.min(0.30, 0.05 + 0.02 * level);
}

function pickSpecialDotType() {
    const types = ['shielded', 'split', 'charged', 'leech', 'link', 'overload'];
    const index = Math.floor(Math.random() * types.length);
    return types[Math.max(0, Math.min(types.length - 1, index))] || 'shielded';
}

function resetDotSpecialState(dot) {
    if (!dot) {
        return;
    }
    dot.specialType = 'normal';
    dot.hasShield = false;
    dot.spawnTime = 0;
    dot.fizzleAfterMs = 0;
    dot.drainedSoFar = 0;
    dot.linkPairId = null;
    dot.linkBoostUntilMs = 0;
    dot.isMiniDot = false;
    dot.canSplit = false;
    dot.radiusScale = 1;
}

function assignDotSpecialType(dot) {
    if (!dot) {
        return;
    }
    const wasMini = Boolean(dot.isMiniDot);
    resetDotSpecialState(dot);
    if (wasMini) {
        return;
    }
    if (Math.random() > getRareDotTypeChance()) {
        return;
    }
    const chosen = pickSpecialDotType();
    dot.specialType = chosen;
    if (chosen === 'shielded') {
        dot.hasShield = true;
    } else if (chosen === 'split') {
        dot.canSplit = true;
    } else if (chosen === 'charged') {
        dot.spawnTime = getNowMs();
        dot.fizzleAfterMs = 10_000;
    } else if (chosen === 'leech') {
        dot.drainedSoFar = 0;
    } else if (chosen === 'link') {
        dot.linkPairId = `L${Date.now()}-${linkPairCounter += 1}`;
        dot.linkBoostUntilMs = 0;
    } else if (chosen === 'overload') {
        // no per-dot state needed beyond type
    }
}

function isOverloadPenaltyActive(now = getNowMs()) {
    return Number.isFinite(overloadPenaltyUntilMs) && overloadPenaltyUntilMs > now;
}

function getOverloadPenaltyPowerMult(now = getNowMs()) {
    if (!isOverloadPenaltyActive(now)) {
        return 1;
    }
    const stats = getInstalledScannerStats ? getInstalledScannerStats() : null;
    const reducePct = Math.max(0, Math.min(1, Number(stats && stats.overloadRecoilReduce) || 0));
    const basePenalty = 0.10;
    return 1 - (basePenalty * (1 - reducePct));
}

function getMultiFragmentChance() {
    const state = getCanonicalState();
    const upgrades = state && state.scanUpgrades ? state.scanUpgrades : null;
    const level = upgrades ? Math.max(0, Math.floor(Number(upgrades.multiFragLvl) || 0)) : 0;
    const base = Math.min(0.45, 0.05 * level);
    const stats = getInstalledScannerStats ? getInstalledScannerStats() : null;
    const add = Math.max(0, Number(stats && stats.multiFragChanceAdd) || 0);
    return Math.min(0.45, base + add);
}

function getTierOddsLevel() {
    const state = getCanonicalState();
    const upgrades = state && state.scanUpgrades ? state.scanUpgrades : null;
    return upgrades ? Math.max(0, Math.floor(Number(upgrades.tierOddsLvl) || 0)) : 0;
}

function getUnlockedFragmentTiers(researchLevel) {
    const level = Math.max(1, Math.floor(Number(researchLevel) || 1));
    return {
        t4: level >= 3,
        t5: level >= 5
    };
}

function buildFragmentDropTable() {
    const state = getCanonicalState();
    const researchLevel = state ? state.researchLevel : 1;
    const unlocked = getUnlockedFragmentTiers(researchLevel);
    const weights = { t1: 92, t2: 7, t3: 1, t4: 0, t5: 0 };
    if (unlocked.t4) {
        weights.t1 -= 2;
        weights.t4 = 2;
    }
    if (unlocked.t5) {
        weights.t1 -= 1;
        weights.t5 = 1;
    }
    const tierOddsLvl = getTierOddsLevel();
    const biasPct = Math.min(0.06, 0.006 * tierOddsLvl);
    const biasPoints = Math.min(weights.t1, biasPct * 100);
    if (biasPoints > 0) {
        weights.t1 -= biasPoints;
        let dist = null;
        if (unlocked.t5) {
            dist = { t2: 0.05, t3: 0.15, t4: 0.30, t5: 0.50 };
        } else if (unlocked.t4) {
            dist = { t2: 0.10, t3: 0.30, t4: 0.60 };
        } else {
            dist = { t2: 0.20, t3: 0.80 };
        }
        Object.keys(dist).forEach((key) => {
            if (weights[key] > 0) {
                weights[key] += biasPoints * dist[key];
            }
        });
    }
    const bp = getActiveBlueprintEffects();
    const highTierMult = Number(bp.highTierWeightMult) || 1;
    if (highTierMult !== 1) {
        ['t2', 't3', 't4', 't5'].forEach((tier) => {
            if (weights[tier] > 0) {
                weights[tier] *= highTierMult;
            }
        });
    }
    const scannerStats = getInstalledScannerStats ? getInstalledScannerStats() : null;
    const tierWeightMult = Number(scannerStats && scannerStats.tierWeightMult) || 1;
    if (tierWeightMult !== 1) {
        ['t2', 't3', 't4', 't5'].forEach((tier) => {
            if (weights[tier] > 0) {
                weights[tier] *= tierWeightMult;
            }
        });
    }
    const entries = Object.entries(weights).filter(([, weight]) => weight > 0);
    const total = entries.reduce((sum, [, weight]) => sum + weight, 0);
    let acc = 0;
    return entries.map(([tier, weight]) => {
        acc += weight / total;
        return { tier, threshold: acc };
    });
}

function rollFragmentTier() {
    const table = buildFragmentDropTable();
    const roll = Math.random();
    for (let i = 0; i < table.length; i += 1) {
        if (roll <= table[i].threshold) {
            return table[i].tier;
        }
    }
    return table.length ? table[table.length - 1].tier : 't1';
}

function setScanProgressVisible(visible) {
    if (!scanProgressBarEl) {
        return;
    }
    scanProgressBarEl.classList.toggle('is-visible', Boolean(visible));
    scanProgressBarEl.setAttribute('aria-hidden', visible ? 'false' : 'true');
}

function updateScanProgressUI(progress) {
    const value = Math.max(0, Math.min(1, Number(progress) || 0));
    if (scanProgressFillEl) {
        scanProgressFillEl.style.width = `${(value * 100).toFixed(1)}%`;
    }
    setScanProgressVisible(scanState.isActive);
}

function updateScanSuccessZoneUI() {
    if (!scanSuccessZoneEl) {
        return;
    }
    const start = Math.max(0, Math.min(1, Number(scanState.successZoneStart) || 0));
    const end = Math.max(start, Math.min(1, Number(scanState.successZoneEnd) || start));
    scanSuccessZoneEl.style.left = `${(start * 100).toFixed(2)}%`;
    scanSuccessZoneEl.style.width = `${Math.max(0, (end - start) * 100).toFixed(2)}%`;
}

function pushScanRewardToast(reward) {
    if (!scanToastContainerEl || !reward) {
        return;
    }
    const qc = Math.max(0, Math.floor(Number(reward.qcGained) || 0));
    const tier = String(reward.tier || 't1').toLowerCase();
    const tierNum = tier.startsWith('t') ? tier.slice(1) : tier;
    const fragments = Math.max(0, Math.floor(Number(reward.fragmentsGained) || 0));
    const line = `+${formatInt(qc)} ${REBRAND.currencies.qcCreditsLower} | +T${tierNum} x${formatInt(fragments)} ${REBRAND.scan.toast.scraps}`;
    const toast = document.createElement('div');
    toast.className = 'scan-toast';
    toast.textContent = line;
    scanToastContainerEl.prepend(toast);
    const toasts = Array.from(scanToastContainerEl.querySelectorAll('.scan-toast'));
    toasts.slice(3).forEach((oldToast) => {
        oldToast.classList.add('is-leaving');
        setTimeout(() => oldToast.remove(), 170);
    });
    requestAnimationFrame(() => toast.classList.add('is-visible'));
    const holdMs = 1200;
    const removeMs = 170;
    setTimeout(() => {
        toast.classList.add('is-leaving');
        setTimeout(() => toast.remove(), removeMs);
    }, holdMs);
}

function pushUiToast(message) {
    if (!scanToastContainerEl) {
        return;
    }
    const text = String(message || '').trim();
    if (!text) {
        return;
    }
    const toast = document.createElement('div');
    toast.className = 'scan-toast';
    toast.textContent = text;
    scanToastContainerEl.prepend(toast);
    const toasts = Array.from(scanToastContainerEl.querySelectorAll('.scan-toast'));
    toasts.slice(3).forEach((oldToast) => {
        oldToast.classList.add('is-leaving');
        setTimeout(() => oldToast.remove(), 170);
    });
    requestAnimationFrame(() => toast.classList.add('is-visible'));
    const holdMs = 1100;
    const removeMs = 170;
    setTimeout(() => {
        toast.classList.add('is-leaving');
        setTimeout(() => toast.remove(), removeMs);
    }, holdMs);
}

function triggerScanSuccessFeedback() {
    if (!scanProgressBarEl || !scanProgressLabelEl) {
        return;
    }
    scanProgressBarEl.classList.add('is-success');
    scanProgressLabelEl.textContent = 'SUCCESS +5%';
    if (scanSuccessFeedbackTimer) {
        clearTimeout(scanSuccessFeedbackTimer);
    }
    scanSuccessFeedbackTimer = setTimeout(() => {
        if (scanProgressBarEl) {
            scanProgressBarEl.classList.remove('is-success');
        }
        if (scanProgressLabelEl) {
            scanProgressLabelEl.textContent = 'INSPECTING';
        }
        scanSuccessFeedbackTimer = null;
    }, SCAN_SUCCESS_FEEDBACK_MS);
}

function cancelActiveScan() {
    scanState.isActive = false;
    scanState.activeDotId = null;
    scanState.targetDotIds = [];
    scanState.dotProgressById = {};
    scanState.dotDurationMsById = {};
    scanState.apertureId = 'ap_point_mk1';
    scanState.apertureShape = 'point';
    scanState.apertureMaxTargets = 1;
    scanState.scanPowerBase = 1;
    scanState.perDotPower = 1;
    scanState.targetsCount = 1;
    scanState.anchorX = 0;
    scanState.anchorY = 0;
    scanState.aimDx = 1;
    scanState.aimDy = 0;
    scanState.startedAtMs = 0;
    scanState.durationMs = 0;
    scanState.progress = 0;
    scanState.successZoneStart = 0;
    scanState.successZoneEnd = 0;
    if (scanProgressBarEl) {
        scanProgressBarEl.classList.remove('is-success');
    }
    if (scanProgressLabelEl) {
        scanProgressLabelEl.textContent = 'INSPECTING';
    }
    updateScanSuccessZoneUI();
    updateScanProgressUI(0);
}

function isDotInsideBlob(x, y, padding) {
    if (!Number.isFinite(x) || !Number.isFinite(y)) {
        return false;
    }
    const dx = x - orbState.centerX;
    const dy = y - orbState.centerY;
    const theta = Math.atan2(dy, dx);
    const boundary = getBoundaryRadiusAtAngle(theta);
    const dist = Math.hypot(dx, dy);
    return dist <= Math.max(0, boundary - padding);
}

function trySpawnMiniDotNear(originX, originY, now, dot) {
    if (!dot) {
        return false;
    }
    removeDotFromSpatialHash(dot);
    const scale = 0.72;
    resetDotSpecialState(dot);
    dot.isMiniDot = true;
    dot.canSplit = false;
    dot.radiusScale = scale;
    dot.scanDurationBaseMs = Math.max(250, (Number(dot.scanDurationBaseMs) || 4500) * 0.6);
    dot.scanDuration = dot.scanDurationBaseMs;
    const minSpacing = getMinDotSpacing() * scale;
    const minSpacingSq = minSpacing * minSpacing;
    const padding = getDotEdgePadding(DOT_EDGE_GAP_MIN_PX);
    for (let attempt = 0; attempt < 10; attempt += 1) {
        const theta = Math.random() * TWO_PI;
        const dist = (orbState.dotRadius * 2.2) * (0.4 + Math.random());
        const x = originX + Math.cos(theta) * dist;
        const y = originY + Math.sin(theta) * dist;
        if (!isDotInsideBlob(x, y, padding)) {
            continue;
        }
        if (!isPositionClearForSpawn(x, y, minSpacingSq, dot)) {
            continue;
        }
        const fallbackCooldown = ORB_CONFIG.cooldownMs || 5000;
        dot.cooldownMs = Math.max(300, Math.min(3000, Number(dot.cooldownMs) || fallbackCooldown));
        dot.spawnedAt = now;
        dot.readyAt = now + dot.cooldownMs;
        dot.ready = dot.cooldownMs <= 0;
        dot.coolingDown = !dot.ready;
        dot.progress = dot.ready ? 1 : 0;
        dot.x = x;
        dot.y = y;
        setDotActive(dot, true);
        {
            const zone = rollSuccessfulScanZone(getScanSuccessZoneLevel());
            dot.scanSuccessZoneStart = zone.start;
            dot.scanSuccessZoneEnd = zone.end;
        }
        addDotToSpatialHash(dot);
        dot.respawnAt = NaN;
        return true;
    }
    dot.isMiniDot = false;
    dot.radiusScale = 1;
    return false;
}

function spawnSplitMiniDots(originX, originY) {
    if (!Number.isFinite(originX) || !Number.isFinite(originY) || !Array.isArray(orbState.dots)) {
        return;
    }
    const now = getNowMs();
    const candidates = orbState.dots.filter((d) => d && !d.active && Number.isFinite(d.respawnAt));
    let spawned = 0;
    for (let i = 0; i < candidates.length && spawned < 2; i += 1) {
        const d = candidates[i];
        d.respawnAt = NaN;
        if (trySpawnMiniDotNear(originX, originY, now, d)) {
            spawned += 1;
        }
    }
}

function handleShieldBreak(dot, source) {
    if (!dot || dot.specialType !== 'shielded' || !dot.hasShield) {
        return false;
    }
    dot.hasShield = false;
    dot.clickedAt = getNowMs();
    awardDotRewards({ source, rewardMult: 1, currencyValueMult: 1, countClick: source === 'normal' });
    scheduleSave();
    return true;
}

function handleDotDestroyEffects(dot, options = {}) {
    const source = options.source === 'scan' ? 'scan' : (options.source === 'auto' ? 'auto' : 'normal');
    const isScan = source === 'scan';
    const now = getNowMs();
    let rewardMult = isScan ? 0 : 1;
    if (dot.specialType === 'link' && dot.linkBoostUntilMs && now < dot.linkBoostUntilMs) {
        rewardMult = isScan ? 3 : rewardMult * 3;
        dot.linkBoostUntilMs = 0;
    }
    if (dot.specialType === 'overload') {
        rewardMult = isScan ? 5 : rewardMult * 5;
        overloadPenaltyUntilMs = now + 20_000;
    }
    if (dot.specialType === 'charged') {
        chargedClicksRemaining = 5;
    }
    if (dot.specialType === 'leech') {
        const drained = Math.max(0, Number(dot.drainedSoFar) || 0);
        if (drained > 0) {
            const refund = drained * 1.1;
            awardCurrency(refund, 'scan');
        }
    }
    if (dot.specialType === 'link' && dot.linkPairId) {
        const pair = orbState.dots.find((d) => d
            && d.active
            && d !== dot
            && d.specialType === 'link'
            && d.linkPairId === dot.linkPairId) || null;
        if (pair) {
            pair.linkBoostUntilMs = now + 4000;
        }
    }
    if (rewardMult > 0) {
        awardDotRewards({ source, rewardMult, currencyValueMult: options.currencyValueMult || 1, countClick: source !== 'scan' });
    }
}

function updateSpecialDotTimers(dtMs) {
    if (!Array.isArray(orbState.dots) || !orbState.dots.length) {
        return;
    }
    const dt = Math.max(0, Number(dtMs) || 0);
    if (!dt) {
        return;
    }
    specialDotTickAccumulatorMs += dt;
    const now = getNowMs();
    orbState.dots.forEach((dot) => {
        if (!dot || !dot.active) {
            return;
        }
        if (dot.specialType === 'charged') {
            const spawnTime = Number(dot.spawnTime) || dot.spawnedAt || 0;
            const fizzleAfter = Math.max(0, Number(dot.fizzleAfterMs) || 0);
            if (fizzleAfter > 0 && now - spawnTime >= fizzleAfter) {
                beginDotRespawn(dot);
            }
        }
    });
    while (specialDotTickAccumulatorMs >= 1000) {
        specialDotTickAccumulatorMs -= 1000;
        let drainedAny = false;
        const scannerStats = getInstalledScannerStats ? getInstalledScannerStats() : null;
        const leechReduce = Math.max(0, Math.min(1, Number(scannerStats && scannerStats.leechDrainReduce) || 0));
        const leechRate = 0.002 * (1 - leechReduce);
        orbState.dots.forEach((dot) => {
            if (!dot || !dot.active) {
                return;
            }
            if (dot.specialType === 'leech') {
                const available = Math.max(0, Number(gameState.currency) || 0);
                const drain = available * leechRate;
                if (drain > 0) {
                    gameState.currency = Math.max(0, available - drain);
                    dot.drainedSoFar = Math.max(0, Number(dot.drainedSoFar) || 0) + drain;
                    drainedAny = true;
                }
            }
        });
        if (drainedAny) {
            updateGameUI();
            scheduleSave();
        }
    }
}

const SCANNER_CRAFT_HEAT_MAX = 1000;
const SCANNER_CRAFT_AUTO_PURGE_THRESHOLD = 800;
const SCANNER_CRAFT_AUTO_PURGE_REDUCE = 200;
const SCANNER_CRAFT_SLUDGE_MAX = 2000;

function applyFusionByproducts(fromTier, fuses) {
    const count = Math.max(0, Math.floor(Number(fuses) || 0));
    if (!count) {
        return;
    }
    const state = getCanonicalState();
    ensureScannerCraftState(state);
    const craft = state.scannerCraft;
    if (!craft) {
        return;
    }
    const stats = getInstalledScannerStats ? getInstalledScannerStats() : null;
    const sludgeReduce = Math.max(0, Math.min(1, Number(stats && stats.sludgeGainReduce) || 0));
    const sludgePer = fromTier === 't4' ? 4 : (fromTier === 't3' ? 3 : (fromTier === 't2' ? 2 : 1));
    const sludgeGain = (sludgePer * count) * (1 - sludgeReduce);
    craft.sludge = Math.min(SCANNER_CRAFT_SLUDGE_MAX, Math.max(0, Number(craft.sludge) || 0) + Math.max(0, sludgeGain));

    if (!craft.comps) {
        craft.comps = { solderSpool: 0, polishedLens: 0, reinforcedFrame: 0, cleanCoil: 0, heatSinkFins: 0, carbonFilter: 0, siliconDie: 0, siliconDieFrac: 0 };
    }
    craft.comps.solderSpool = Math.max(0, Math.floor(Number(craft.comps.solderSpool) || 0)) + count;

    const extraKey = fromTier === 't4'
        ? 'heatSinkFins'
        : (fromTier === 't3' ? 'reinforcedFrame' : (fromTier === 't2' ? 'polishedLens' : 'cleanCoil'));
    const baseChance = 0.25;
    let procs = 0;
    if (count === 1) {
        procs = blueprintRand01(state) < baseChance ? 1 : 0;
    } else {
        const expected = count * baseChance;
        const jitterSpan = count * 0.01;
        const jitter = ((blueprintRand01(state) * 2) - 1) * jitterSpan;
        procs = Math.floor(expected + jitter + 1e-9);
        procs = Math.max(0, Math.min(count, procs));
    }
    craft.comps[extraKey] = Math.max(0, Math.floor(Number(craft.comps[extraKey]) || 0)) + procs;

    if (fromTier === 't4') {
        const frac = Math.max(0, Number(craft.comps.siliconDieFrac) || 0) + (0.10 * count);
        const whole = Math.floor(frac + 1e-9);
        craft.comps.siliconDieFrac = frac - whole;
        if (whole > 0) {
            craft.comps.siliconDie = Math.max(0, Math.floor(Number(craft.comps.siliconDie) || 0)) + whole;
        }
    }
}

function getScannerModuleDefById(moduleId) {
    const id = String(moduleId || '').trim();
    if (!id) {
        return null;
    }
    const groups = Object.keys(SCANNER_MODULES || {});
    for (let i = 0; i < groups.length; i += 1) {
        const group = SCANNER_MODULES[groups[i]];
        if (group && group[id]) {
            return group[id];
        }
    }
    return null;
}

function getScannerCraftMaxForCosts(craft, cost) {
    if (!craft || !cost) {
        return 0;
    }
    const mats = craft.mats || {};
    const comps = craft.comps || {};
    const schem = craft.schematics || {};
    const limits = [];
    if (cost.mats) {
        Object.keys(cost.mats).forEach((key) => {
            const need = Math.max(0, Math.floor(Number(cost.mats[key]) || 0));
            if (!need) return;
            const have = Math.max(0, Math.floor(Number(mats[key]) || 0));
            limits.push(Math.floor(have / need));
        });
    }
    if (cost.comps) {
        Object.keys(cost.comps).forEach((key) => {
            const need = Math.max(0, Math.floor(Number(cost.comps[key]) || 0));
            if (!need) return;
            const have = Math.max(0, Math.floor(Number(comps[key]) || 0));
            limits.push(Math.floor(have / need));
        });
    }
    if (cost.schematics) {
        Object.keys(cost.schematics).forEach((key) => {
            const need = Math.max(0, Math.floor(Number(cost.schematics[key]) || 0));
            if (!need) return;
            const have = Math.max(0, Math.floor(Number(schem[key]) || 0));
            limits.push(Math.floor(have / need));
        });
    }
    if (Number.isFinite(cost.sludge) && cost.sludge > 0) {
        const need = Number(cost.sludge) || 0;
        const have = Math.max(0, Number(craft.sludge) || 0);
        limits.push(Math.floor(have / need));
    }
    if (!limits.length) {
        return 0;
    }
    return Math.max(0, Math.min(...limits));
}

function craftScannerModule(moduleId, quantity) {
    const id = String(moduleId || '').trim();
    if (!id || id === 'ap_point_mk1') {
        return { ok: false, crafted: 0, reason: 'Cannot craft this module.' };
    }
    const recipe = SCANNER_CRAFT_RECIPES[id];
    if (!recipe) {
        return { ok: false, crafted: 0, reason: 'Unknown module.' };
    }
    const state = getCanonicalState();
    ensureScannerCraftState(state);
    updateScannerUnlocksFromProgress();
    const craft = state.scannerCraft;
    if (!craft) {
        return { ok: false, crafted: 0, reason: 'Missing crafting state.' };
    }
    if (typeof recipe.requires === 'function' && !recipe.requires(state)) {
        return { ok: false, crafted: 0, reason: 'Requirements not met.' };
    }
    const maxPossible = getScannerCraftMaxForCosts(craft, recipe.cost || {});
    let qty = 0;
    if (quantity === 'max') {
        qty = maxPossible;
    } else {
        qty = Math.max(0, Math.floor(Number(quantity) || 0));
        qty = Math.min(qty, maxPossible);
    }
    if (!qty) {
        return { ok: false, crafted: 0, reason: 'Insufficient materials.' };
    }
    const cost = recipe.cost || {};
    if (cost.mats) {
        Object.keys(cost.mats).forEach((key) => {
            const need = Math.max(0, Math.floor(Number(cost.mats[key]) || 0));
            if (!need) return;
            craft.mats[key] = Math.max(0, Math.floor(Number(craft.mats[key]) || 0)) - (need * qty);
        });
    }
    if (cost.comps) {
        Object.keys(cost.comps).forEach((key) => {
            const need = Math.max(0, Math.floor(Number(cost.comps[key]) || 0));
            if (!need) return;
            craft.comps[key] = Math.max(0, Math.floor(Number(craft.comps[key]) || 0)) - (need * qty);
        });
    }
    if (cost.schematics) {
        Object.keys(cost.schematics).forEach((key) => {
            const need = Math.max(0, Math.floor(Number(cost.schematics[key]) || 0));
            if (!need) return;
            craft.schematics[key] = Math.max(0, Math.floor(Number(craft.schematics[key]) || 0)) - (need * qty);
        });
    }
    if (Number.isFinite(cost.sludge) && cost.sludge > 0) {
        craft.sludge = Math.max(0, Number(craft.sludge) || 0) - (Number(cost.sludge) * qty);
    }
    if (!craft.ownedModules || typeof craft.ownedModules !== 'object') {
        craft.ownedModules = {};
    }
    craft.ownedModules[id] = Math.max(0, Math.floor(Number(craft.ownedModules[id]) || 0)) + qty;
    scheduleSave();
    return { ok: true, crafted: qty };
}

function craftCarbonFilter(quantity) {
    const state = getCanonicalState();
    ensureScannerCraftState(state);
    const craft = state.scannerCraft;
    if (!craft || !craft.mats || !craft.comps) {
        return { ok: false, crafted: 0, reason: 'Missing crafting state.' };
    }
    const mats = craft.mats;
    const comps = craft.comps;
    const mesh = Math.max(0, Math.floor(Number(mats.mesh) || 0));
    const residue = Math.max(0, Math.floor(Number(mats.residue) || 0));
    const paste = Math.max(0, Math.floor(Number(mats.paste) || 0));
    const sludge = Math.max(0, Number(craft.sludge) || 0);
    const maxByMesh = Math.floor(mesh / 20);
    const maxByResidue = Math.floor(residue / 10);
    const maxByPaste = Math.floor(paste / 5);
    const maxBySludge = Math.floor(sludge / 40);
    const maxPossible = Math.max(0, Math.min(maxByMesh, maxByResidue, maxByPaste, maxBySludge));

    let qty = 0;
    if (quantity === 'max') {
        qty = maxPossible;
    } else {
        qty = Math.max(0, Math.floor(Number(quantity) || 0));
        qty = Math.min(qty, maxPossible);
    }
    if (!qty) {
        return { ok: false, crafted: 0, reason: 'Insufficient materials.' };
    }
    mats.mesh = mesh - (qty * 20);
    mats.residue = residue - (qty * 10);
    mats.paste = paste - (qty * 5);
    craft.sludge = Math.max(0, sludge - (qty * 40));
    comps.carbonFilter = Math.max(0, Math.floor(Number(comps.carbonFilter) || 0)) + qty;
    scheduleSave();
    return { ok: true, crafted: qty };
}

function craftSchematic(type, quantity) {
    const key = String(type || '').trim();
    if (!key) {
        return { ok: false, crafted: 0, reason: 'Missing schematic type.' };
    }
    const state = getCanonicalState();
    ensureScannerCraftState(state);
    const craft = state.scannerCraft;
    if (!craft || !craft.schemFrags || !craft.schematics) {
        return { ok: false, crafted: 0, reason: 'Missing crafting state.' };
    }
    if (!Object.prototype.hasOwnProperty.call(craft.schemFrags, key) || !Object.prototype.hasOwnProperty.call(craft.schematics, key)) {
        return { ok: false, crafted: 0, reason: 'Unknown schematic type.' };
    }
    const available = Math.max(0, Math.floor(Number(craft.schemFrags[key]) || 0));
    const maxPossible = Math.floor(available / 10);
    let qty = 0;
    if (quantity === 'max') {
        qty = maxPossible;
    } else {
        qty = Math.max(0, Math.floor(Number(quantity) || 0));
        qty = Math.min(qty, maxPossible);
    }
    if (!qty) {
        return { ok: false, crafted: 0, reason: 'Insufficient fragments.' };
    }
    craft.schemFrags[key] = available - (qty * 10);
    craft.schematics[key] = Math.max(0, Math.floor(Number(craft.schematics[key]) || 0)) + qty;
    scheduleSave();
    return { ok: true, crafted: qty };
}

function tickScannerCraftHeat(dtSeconds) {
    const state = getCanonicalState();
    if (!state) {
        return;
    }
    ensureScannerCraftState(state);
    const craft = state.scannerCraft;
    if (!craft) {
        return;
    }
    const stats = getInstalledScannerStats ? getInstalledScannerStats() : null;
    const baseHeatPerSec = Number.isFinite(stats && stats.heatPerSec) && Number(stats.heatPerSec) > 0 ? Number(stats.heatPerSec) : 2;
    const heatGainReduce = Math.max(0, Math.min(1, Number(stats && stats.heatGainReduce) || 0));
    const heatPerSec = baseHeatPerSec * (1 - heatGainReduce);
    const dt = Math.max(0, Number(dtSeconds) || 0);
    if (dt > 0) {
        craft.heat = Math.min(SCANNER_CRAFT_HEAT_MAX, Math.max(0, Number(craft.heat) || 0) + (heatPerSec * dt));
    }
    const now = getNowMs();
    const coolingInstalled = craft.installed && craft.installed.cooling ? craft.installed.cooling : null;
    const coolingId = coolingInstalled ? String(coolingInstalled.id || coolingInstalled) : '';
    const coolingDef = coolingId && SCANNER_MODULES.cooling ? SCANNER_MODULES.cooling[coolingId] : null;
    const autoPurge = Boolean(stats && stats.autoPurge);
    const cooldownMs = Math.max(0, Math.floor(Number(coolingDef && coolingDef.autoPurgeCooldownMs) || 0));
    if (autoPurge && craft.heat >= SCANNER_CRAFT_AUTO_PURGE_THRESHOLD) {
        const readyAt = Math.max(0, Math.floor(Number(craft.autoPurgeCooldownUntilMs) || 0));
        if (now >= readyAt) {
            craft.heat = Math.max(0, Math.min(SCANNER_CRAFT_HEAT_MAX, craft.heat - SCANNER_CRAFT_AUTO_PURGE_REDUCE));
            craft.autoPurgeCooldownUntilMs = now + (cooldownMs || 90_000);
        }
    }
}

function addScannerCraftHeatBurst(amount) {
    const state = getCanonicalState();
    if (!state) {
        return;
    }
    ensureScannerCraftState(state);
    const craft = state.scannerCraft;
    if (!craft) {
        return;
    }
    craft.heat = Math.min(SCANNER_CRAFT_HEAT_MAX, Math.max(0, Number(craft.heat) || 0) + Math.max(0, Number(amount) || 0));
    tickScannerCraftHeat(0);
}

function awardScannerCraftResidue(amount) {
    const state = getCanonicalState();
    if (!state) {
        return;
    }
    ensureScannerCraftState(state);
    const craft = state.scannerCraft;
    if (!craft || !craft.mats) {
        return;
    }
    const delta = Math.max(0, Math.floor(Number(amount) || 0));
    if (!delta) {
        return;
    }
    craft.mats.residue = Math.max(0, Math.floor(Number(craft.mats.residue) || 0)) + delta;
    scheduleSave();
}

function pickScannerCraftMatByWeights(weights) {
    const entries = Object.entries(weights).filter(([, weight]) => Number(weight) > 0);
    const total = entries.reduce((sum, [, weight]) => sum + Number(weight), 0);
    if (!entries.length || total <= 0) {
        return null;
    }
    const roll = Math.random() * total;
    let acc = 0;
    for (let i = 0; i < entries.length; i += 1) {
        const [key, weight] = entries[i];
        acc += Number(weight);
        if (roll <= acc) {
            return key;
        }
    }
    return entries[entries.length - 1][0];
}

function awardScannerCraftOnScanSuccess(dot) {
    const state = getCanonicalState();
    if (!state) {
        return;
    }
    ensureScannerCraftState(state);
    const craft = state.scannerCraft;
    if (!craft || !craft.mats) {
        return;
    }
    const mats = craft.mats;
    const add = (key, amount) => {
        if (!Object.prototype.hasOwnProperty.call(mats, key)) {
            return;
        }
        mats[key] = Math.max(0, Math.floor(Number(mats[key]) || 0)) + Math.max(0, Math.floor(Number(amount) || 0));
    };

    add('plates', 1);
    add('wiring', 1);
    add('coils', 1);
    add('optics', 1);
    add('mesh', 1);

    const type = dot && dot.specialType ? String(dot.specialType) : 'normal';
    for (let rollIndex = 0; rollIndex < 2; rollIndex += 1) {
        const weights = {
            plates: 1,
            wiring: 1,
            coils: 1,
            optics: 1,
            mesh: 1,
            paste: 0.5,
            residue: 0.25
        };
        if (type === 'shielded') {
            weights.plates *= 3;
        } else if (type === 'split') {
            weights.wiring *= 3;
        } else if (type === 'charged') {
            weights.coils *= 3;
        } else if (type === 'link') {
            weights.optics *= 3;
        } else if (type === 'leech') {
            weights.mesh *= 3;
            weights.residue *= 3;
        } else if (type === 'overload') {
            weights.paste *= 4;
            weights.residue *= 2;
        }
        const picked = pickScannerCraftMatByWeights(weights);
        if (picked) {
            add(picked, 1);
        }
    }

    if (type === 'leech' || type === 'overload') {
        add('residue', 1);
    }
}

function awardScanFragments(options = {}) {
    const state = getCanonicalState();
    const tier = rollFragmentTier();
    const multiChance = getMultiFragmentChance();
    const baseCount = Math.random() < multiChance ? 2 : 1;
    const successBonus = Boolean(options.success);
    const bp = getActiveBlueprintEffects();
    let bonusFragments = 0;
    if (successBonus) {
        for (let i = 0; i < baseCount; i += 1) {
            if (Math.random() < SCAN_SUCCESS_BONUS_PCT) {
                bonusFragments += 1;
            }
        }
    }
    let fragmentsToAward = baseCount + bonusFragments;
    if (bp && Array.isArray(bp.extraFragmentRolls)) {
        bp.extraFragmentRolls.forEach((roll) => {
            if (!roll || roll.on !== 'scanSuccess') {
                return;
            }
            const chance = Math.max(0, Math.min(1, Number(roll.chance) || 0));
            const amount = Math.max(0, Math.floor(Number(roll.amount) || 0));
            if (amount <= 0 || chance <= 0) {
                return;
            }
            if (Math.random() < chance) {
                fragmentsToAward += amount;
            }
        });
    }
    if (!state.fragments || typeof state.fragments !== 'object') {
        state.fragments = normalizeFragments(null);
    }
    // NOTE: Scan Speed affects ONLY scan duration (hold time) and must NEVER affect scan yield.
    state.qcCredits = Math.max(0, Number(state.qcCredits) || 0);
    const qcByTier = { t1: 5, t2: 12, t3: 30, t4: 75, t5: 180 };
    const qcYieldMult = getQcYieldMultiplier();
    let qcGainPer = Math.ceil((qcByTier[tier] || 0) * qcYieldMult);
    qcGainPer *= (Number(bp.scanQcMult) || 1);
    const scannerStats = getInstalledScannerStats ? getInstalledScannerStats() : null;
    qcGainPer *= (Number(scannerStats && scannerStats.inkMult) || 1);
    const coldStart = bp && bp.coldStart ? bp.coldStart : null;
    if (coldStart && Number.isFinite(coldStart.durationSec) && getRunAgeSec() <= Number(coldStart.durationSec)) {
        qcGainPer *= (Number(coldStart.scanQcMult) || 1);
    }
    qcGainPer = Math.ceil(Math.max(0, qcGainPer));
    // QC is awarded once per scan based on the tier rolled (not per fragment),
    // so multi-fragment does not double QC.
    let qcGainTotal = qcGainPer > 0 ? qcGainPer : 0;
    if (successBonus && qcGainTotal > 0) {
        qcGainTotal = Math.ceil(qcGainTotal * (1 + SCAN_SUCCESS_BONUS_PCT));
    }
    if (coldStart && Number.isFinite(coldStart.durationSec) && getRunAgeSec() <= Number(coldStart.durationSec)) {
        const mult = Number(coldStart.fragmentMult) || 1;
        const baseCountForCold = fragmentsToAward;
        const extraFloat = baseCountForCold * (mult - 1);
        const guaranteedExtra = Math.floor(extraFloat);
        const remainder = extraFloat - guaranteedExtra;
        const extra = guaranteedExtra + (Math.random() < remainder ? 1 : 0);
        fragmentsToAward = baseCountForCold + extra;
    }
    state.fragments[tier] = Math.max(0, Math.floor(Number(state.fragments[tier]) || 0)) + fragmentsToAward;
    if (qcGainTotal > 0) {
        state.qcCredits += qcGainTotal;
    }
    updateTopCurrencyBar();
    scheduleSave();
    if (activeCurrencyType === 'research') {
        updateResearchPanel();
    }

    return {
        tier,
        fragmentsGained: fragmentsToAward,
        qcGained: qcGainTotal,
    };
}

function completeActiveScan(dotIndex, options = {}) {
    if (!Array.isArray(orbState.dots) || dotIndex < 0 || dotIndex >= orbState.dots.length) {
        cancelActiveScan();
        return;
    }
    const dot = orbState.dots[dotIndex];
    if (!dot || !dot.active) {
        cancelActiveScan();
        return;
    }
    const successBonus = Boolean(options.success);
    const scanReward = awardScanFragments({ success: successBonus });
    if (scanReward && ((scanReward.qcGained || 0) > 0 || (scanReward.fragmentsGained || 0) > 0)) {
        pushScanRewardToast(scanReward);
    }
    if (successBonus) {
        triggerScanSuccessFeedback();
    }
    addScannerCraftHeatBurst(2);
    awardScannerCraftOnScanSuccess(dot);
    dot.clickedAt = performance.now();
    const splitOrigin = dot.specialType === 'split' && dot.canSplit && !dot.isMiniDot ? { x: dot.x, y: dot.y } : null;
    handleDotDestroyEffects(dot, { source: 'scan', currencyValueMult: 1 });
    cancelActiveScan();
    beginDotRespawn(dot);
    if (splitOrigin) {
        spawnSplitMiniDots(splitOrigin.x, splitOrigin.y);
    }
}

function completeActiveScanTargets(options = {}) {
    if (!scanState.isActive || !Array.isArray(orbState.dots) || !scanState.targetDotIds || !scanState.targetDotIds.length) {
        cancelActiveScan();
        return;
    }
    const state = getCanonicalState();
    const successBonus = Boolean(options.success);
    const tierTotals = { t1: 0, t2: 0, t3: 0, t4: 0, t5: 0 };
    let qcTotal = 0;
    let fragmentsTotal = 0;
    let bestTier = 't1';
    let bestTierIdx = 0;

    const targets = scanState.targetDotIds.slice();
    const splitOrigins = [];
    const nowMs = performance.now();

    targets.forEach((id) => {
        const idx = orbState.dots.findIndex((dot) => dot && (dot.dotId === id || dot.id === id));
        if (idx < 0) {
            return;
        }
        const dot = orbState.dots[idx];
        if (!dot || !dot.active) {
            return;
        }
        const scanReward = awardScanFragments({ success: successBonus });
        if (scanReward) {
            qcTotal += Math.max(0, Math.floor(Number(scanReward.qcGained) || 0));
            fragmentsTotal += Math.max(0, Math.floor(Number(scanReward.fragmentsGained) || 0));
            const tier = String(scanReward.tier || 't1').toLowerCase();
            if (tierTotals[tier] !== undefined) {
                tierTotals[tier] += Math.max(0, Math.floor(Number(scanReward.fragmentsGained) || 0));
            }
            const idxTier = FRAGMENT_TIER_ORDER.indexOf(tier);
            if (idxTier > bestTierIdx) {
                bestTierIdx = idxTier;
                bestTier = tier;
            }
        }
        awardScannerCraftOnScanSuccess(dot);
        dot.clickedAt = nowMs;
        if (dot.specialType === 'split' && dot.canSplit && !dot.isMiniDot) {
            splitOrigins.push({ x: dot.x, y: dot.y });
        }
        handleDotDestroyEffects(dot, { source: 'scan', currencyValueMult: 1 });
        beginDotRespawn(dot);
    });

    addScannerCraftHeatBurst(2);

    const stats = getInstalledScannerStats ? getInstalledScannerStats() : null;
    const batchAdd = Math.max(0, Number(stats && stats.batchEffAdd) || 0);
    const batchMult = scanState.targetsCount >= 3 && batchAdd > 0 ? (1 + batchAdd) : 1;
    if (batchMult > 1 && (qcTotal > 0 || fragmentsTotal > 0)) {
        const extraQc = Math.floor((qcTotal * (batchMult - 1)) + 1e-9);
        if (extraQc > 0) {
            state.qcCredits = Math.max(0, Number(state.qcCredits) || 0) + extraQc;
            qcTotal += extraQc;
        }
        if (!state.fragments || typeof state.fragments !== 'object') {
            state.fragments = normalizeFragments(null);
        }
        FRAGMENT_TIER_ORDER.forEach((tier) => {
            const baseCount = Math.max(0, Math.floor(Number(tierTotals[tier]) || 0));
            if (!baseCount) {
                return;
            }
            const extraFloat = baseCount * (batchMult - 1);
            const guaranteed = Math.floor(extraFloat + 1e-9);
            const remainder = extraFloat - guaranteed;
            const extra = guaranteed + (remainder > 0 && Math.random() < remainder ? 1 : 0);
            if (extra > 0) {
                state.fragments[tier] = Math.max(0, Math.floor(Number(state.fragments[tier]) || 0)) + extra;
                fragmentsTotal += extra;
            }
        });
        updateTopCurrencyBar();
        scheduleSave();
        if (activeCurrencyType === 'research') {
            updateResearchPanel();
        }
    }

    if ((qcTotal > 0 || fragmentsTotal > 0)) {
        pushScanRewardToast({ tier: bestTier, qcGained: qcTotal, fragmentsGained: fragmentsTotal });
    }
    if (successBonus) {
        triggerScanSuccessFeedback();
    }

    cancelActiveScan();
    splitOrigins.forEach((origin) => {
        spawnSplitMiniDots(origin.x, origin.y);
    });
}

function getInstalledApertureDefForScan() {
    const state = getCanonicalState();
    ensureScannerCraftState(state);
    const installed = state.scannerCraft && state.scannerCraft.installed ? state.scannerCraft.installed : null;
    const raw = installed && installed.aperture ? installed.aperture : null;
    const id = raw && typeof raw === 'object' ? raw.id : raw;
    const def = id ? getScannerModuleDefById(id) : null;
    return def && def.slot === 'aperture' ? def : (SCANNER_MODULES.aperture.ap_point_mk1 || null);
}

function normalizeAimVector(dx, dy) {
    const x = Number(dx) || 0;
    const y = Number(dy) || 0;
    const len = Math.hypot(x, y);
    if (!Number.isFinite(len) || len < 0.0001) {
        return { x: 1, y: 0 };
    }
    return { x: x / len, y: y / len };
}

function collectScanTargets(primaryDot, anchorX, anchorY, aimDx, aimDy, apertureDef) {
    if (!primaryDot || !Array.isArray(orbState.dots)) {
        return [];
    }
    const def = apertureDef || SCANNER_MODULES.aperture.ap_point_mk1;
    const shape = String(def.shape || 'point');
    const maxTargets = Math.max(1, Math.floor(Number(def.maxTargets) || 1));
    const primaryId = primaryDot.dotId || primaryDot.id;
    if (!primaryId) {
        return [];
    }
    if (shape === 'point' || maxTargets <= 1) {
        return [primaryId];
    }
    const candidates = [];
    const ax = Number.isFinite(anchorX) ? anchorX : primaryDot.x;
    const ay = Number.isFinite(anchorY) ? anchorY : primaryDot.y;
    const aim = normalizeAimVector(aimDx, aimDy);
    const halfLen = 70;
    const halfWidth = 9;
    const ringMin = 60;
    const ringMax = 90;
    const coneRadius = 70;
    const coneCos = Math.cos((50 * Math.PI) / 180);
    const squareSize = String(def.id || '').includes('grid3') ? 180 : 120;
    const halfSquare = squareSize / 2;

    for (let i = 0; i < orbState.dots.length; i += 1) {
        const dot = orbState.dots[i];
        if (!dot || !dot.active || !dot.ready) {
            continue;
        }
        if (dot.specialType === 'shielded' && dot.hasShield) {
            continue;
        }
        const id = dot.dotId || dot.id;
        if (!id) {
            continue;
        }
        const dx = dot.x - ax;
        const dy = dot.y - ay;
        let ok = false;
        if (id === primaryId) {
            ok = true;
        } else if (shape === 'line') {
            const proj = dx * aim.x + dy * aim.y;
            const perp = Math.abs(dx * -aim.y + dy * aim.x);
            ok = Math.abs(proj) <= halfLen && perp <= halfWidth;
        } else if (shape === 'ring') {
            const dist = Math.hypot(dx, dy);
            ok = dist >= ringMin && dist <= ringMax;
        } else if (shape === 'cone') {
            const dist = Math.hypot(dx, dy);
            if (dist > 0 && dist <= coneRadius) {
                const ux = dx / dist;
                const uy = dy / dist;
                ok = (ux * aim.x + uy * aim.y) >= coneCos;
            }
        } else if (shape === 'grid') {
            ok = Math.abs(dx) <= halfSquare && Math.abs(dy) <= halfSquare;
        }
        if (!ok) {
            continue;
        }
        const distSq = dx * dx + dy * dy;
        candidates.push({ id, distSq });
    }

    candidates.sort((a, b) => a.distSq - b.distSq);
    const picked = [];
    for (let i = 0; i < candidates.length && picked.length < maxTargets; i += 1) {
        const id = candidates[i].id;
        if (!picked.includes(id)) {
            picked.push(id);
        }
    }
    if (!picked.includes(primaryId)) {
        picked.unshift(primaryId);
        if (picked.length > maxTargets) {
            picked.length = maxTargets;
        }
    }
    return picked;
}

function beginActiveScan(dot, nowMs, pointerPos = null) {
    if (!dot || !dot.active || !dot.ready) {
        return;
    }
    if (dot.specialType === 'shielded' && dot.hasShield) {
        return;
    }
    const apertureDef = getInstalledApertureDefForScan();
    scanState.apertureId = apertureDef ? apertureDef.id : 'ap_point_mk1';
    scanState.apertureShape = apertureDef ? String(apertureDef.shape || 'point') : 'point';
    scanState.apertureMaxTargets = apertureDef ? Math.max(1, Math.floor(Number(apertureDef.maxTargets) || 1)) : 1;

    const anchorX = pointerPos && Number.isFinite(pointerPos.x) ? pointerPos.x : dot.x;
    const anchorY = pointerPos && Number.isFinite(pointerPos.y) ? pointerPos.y : dot.y;
    const aim = normalizeAimVector(orbState.lastAimDx, orbState.lastAimDy);
    scanState.anchorX = anchorX;
    scanState.anchorY = anchorY;
    scanState.aimDx = aim.x;
    scanState.aimDy = aim.y;

    scanState.isActive = true;
    scanState.activeDotId = dot.dotId || dot.id;
    scanState.startedAtMs = nowMs;
    scanState.targetDotIds = collectScanTargets(dot, anchorX, anchorY, aim.x, aim.y, apertureDef);
    scanState.targetsCount = Math.max(1, scanState.targetDotIds.length);
    scanState.dotProgressById = {};
    scanState.dotDurationMsById = {};
    scanState.progress = 0;

    const stats = getInstalledScannerStats ? getInstalledScannerStats() : null;
    scanState.scanPowerBase = Number.isFinite(stats && stats.scanPowerBase) ? Number(stats.scanPowerBase) : 1;
    let effectiveTargets = scanState.targetsCount;
    if (scanState.targetsCount > 1) {
        const splitPenaltyMult = Math.max(1, Number(apertureDef && apertureDef.splitPenaltyMult) || 1);
        effectiveTargets *= splitPenaltyMult;
    }
    if (scanState.targetsCount >= 3) {
        const reduce = Math.max(0, Math.min(1, Number(stats && stats.widePenaltyReduce) || 0));
        effectiveTargets = effectiveTargets * Math.max(0.25, (1 - reduce));
    }
    scanState.perDotPower = scanState.scanPowerBase / Math.max(1, effectiveTargets);

    {
        const dotZoneStart = Number(dot && dot.scanSuccessZoneStart);
        const dotZoneEnd = Number(dot && dot.scanSuccessZoneEnd);
        const zone = (Number.isFinite(dotZoneStart) && Number.isFinite(dotZoneEnd) && dotZoneEnd > dotZoneStart)
            ? { start: dotZoneStart, end: dotZoneEnd }
            : rollSuccessfulScanZone(getScanSuccessZoneLevel());
        scanState.successZoneStart = zone.start;
        scanState.successZoneEnd = zone.end;
        updateScanSuccessZoneUI();
    }

    const bp = getActiveBlueprintEffects();
    scanState.targetDotIds.forEach((id) => {
        const tdot = orbState.dots.find((entry) => entry && (entry.dotId === id || entry.id === id)) || null;
        const base = Number(tdot && tdot.scanDurationBaseMs) || (SCAN_DURATION_MIN_MS + Math.random() * (SCAN_DURATION_MAX_MS - SCAN_DURATION_MIN_MS));
        const duration = Math.max(250, base * getScanDurationMultiplier() * (Number(bp.scanTimeMult) || 1));
        scanState.dotDurationMsById[id] = duration;
        scanState.dotProgressById[id] = 0;
    });
    scanState.durationMs = Math.max(...Object.values(scanState.dotDurationMsById), 0);
    updateScanProgressUI(0);
}

function updateActiveScan(now, gatherActive, dtMs = 0) {
    if (!scanState.isActive) {
        if (scanProgressBarEl && scanProgressBarEl.classList.contains('is-visible')) {
            setScanProgressVisible(false);
        }
        return;
    }
    if (!gatherActive || !isScanModeEnabled()) {
        cancelActiveScan();
        return;
    }
    const activeId = scanState.activeDotId;
    if (!activeId || !Array.isArray(orbState.dots) || !scanState.targetDotIds || !scanState.targetDotIds.length) {
        cancelActiveScan();
        return;
    }
    const primaryDot = orbState.dots.find((entry) => entry && (entry.dotId === activeId || entry.id === activeId)) || null;
    if (!primaryDot || !primaryDot.active || !primaryDot.ready) {
        cancelActiveScan();
        return;
    }
    if (primaryDot.specialType === 'shielded' && primaryDot.hasShield) {
        cancelActiveScan();
        return;
    }
    tickScannerCraftHeat(Math.max(0, Number(dtMs) || 0) / 1000);

    const dt = Math.max(0, Number(dtMs) || 0);
    let minProgress = 1;
    for (let i = 0; i < scanState.targetDotIds.length; i += 1) {
        const id = scanState.targetDotIds[i];
        const dot = orbState.dots.find((entry) => entry && (entry.dotId === id || entry.id === id)) || null;
        if (!dot || !dot.active || !dot.ready) {
            cancelActiveScan();
            return;
        }
        if (dot.specialType === 'shielded' && dot.hasShield) {
            cancelActiveScan();
            return;
        }
        const duration = Math.max(250, Number(scanState.dotDurationMsById[id]) || 0);
        const prev = Math.max(0, Math.min(1, Number(scanState.dotProgressById[id]) || 0));
        const next = Math.max(0, Math.min(1, prev + ((dt / duration) * Math.max(0.01, Number(scanState.perDotPower) || 1))));
        scanState.dotProgressById[id] = next;
        if (next < minProgress) {
            minProgress = next;
        }
    }
    scanState.progress = Math.max(0, Math.min(1, minProgress));
    updateScanProgressUI(scanState.progress);
    if (scanState.progress >= 1) {
        completeActiveScanTargets({ success: false });
    }
}

function animationStep(now) {
    try {
        if (!orbState.isActive || !orbState.ctx) {
            return;
        }
        if (!Number.isFinite(now)) {
            now = performance.now();
        }
        if (!orbState.lastTimestamp || orbState.wasHidden) {
            orbState.lastTimestamp = now;
            orbState.wasHidden = false;
        }
        let dt = now - orbState.lastTimestamp;
        if (!Number.isFinite(dt)) {
            dt = 16.67;
        }
        dt = Math.max(0, Math.min(dt, 50));
        orbState.lastTimestamp = now;
        statsState.timePlayedMs += dt;
        statsUiUpdateAccumulator += dt;
        statsSaveAccumulator += dt;
        if (statsUiUpdateAccumulator >= 1000) {
            statsUiUpdateAccumulator = 0;
            syncStatsFromGameState();
        }
        if (statsSaveAccumulator >= 5000) {
            statsSaveAccumulator = 0;
            scheduleSave();
        }
        orbState.timeMs += dt;
        if (!Number.isFinite(orbState.timeMs)) {
            orbState.timeMs = 0;
        }

        if (orbCanvas && orbCanvas !== orbState.canvas) {
            orbState.canvas = orbCanvas;
            orbState.ctx = orbCanvas.getContext('2d');
            orbState.pointerBound = false;
        }
        bindPointer();

        const gatherActive = isGatherActive();
        if (gatherActive && (orbState.needsResize || orbState.resizeRetryFrames > 0)) {
            const sized = sizeOrbCanvas(true);
            if (sized) {
                orbState.needsResize = false;
                if (orbState.resizeRetryFrames > 0) {
                    orbState.resizeRetryFrames -= 1;
                }
            } else {
                orbState.needsResize = true;
            }
        }

        processPendingClicks();
        processDotRespawns(now);
        maybeSpawnInitialDot(gatherActive);

        updateActiveScan(now, gatherActive, dt);
        update(dt, orbState.timeMs, now);
        handleAutomation(now, dt);

        if (gatherActive) {
            render(orbState.timeMs);
            orbState.justResumed = false;
        } else if (orbState.justResumed) {
            orbState.justResumed = false;
        }
    } catch (error) {
        // eslint-disable-next-line no-console
        console.error('[ORB] animation error', error);
    } finally {
        if (orbState.isActive) {
            orbState.animationFrame = requestAnimationFrame(animationStep);
        } else {
            orbState.animationFrame = null;
        }
    }
}

function handlePointerDown(event) {
    if (!orbState.canvas || !orbState.dots.length) {
        return;
    }
    event.preventDefault();
    try {
        if (performance.now() < orbState.ignoreClickUntil) {
            return;
        }
        const rect = orbState.canvas.getBoundingClientRect();
        if (!rect || rect.width < 10 || rect.height < 10) {
            return;
        }
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;
        if (!Number.isFinite(x) || !Number.isFinite(y)) {
            return;
        }
        const nowMs = performance.now();
        for (let i = 0; i < orbState.dots.length; i += 1) {
            const dot = orbState.dots[i];
            if (!dot || !dot.ready || !dot.active) {
                continue;
            }
            const dx = x - dot.x;
            const dy = y - dot.y;
            const radius = orbState.dotRadius * Math.max(0.35, Math.min(1, Number(dot.radiusScale) || 1));
            const radiusSq = radius * radius;
            if (dx * dx + dy * dy <= radiusSq) {
                if (isScanModeEnabled()) {
                    cancelActiveScan();
                    if (dot.specialType === 'shielded' && dot.hasShield) {
                        handleShieldBreak(dot, 'scan');
                    } else {
                        beginActiveScan(dot, nowMs, { x, y });
                    }
                } else {
                    orbState.pendingClicks.push({ index: i, x, y });
                }
                break;
            }
        }
    } catch (error) {
        // eslint-disable-next-line no-console
        console.error('[ORB] pointer error', error);
    }
}

function getPointerCanvasPosition(event) {
    if (!orbState.canvas) {
        return null;
    }
    const rect = orbState.canvas.getBoundingClientRect();
    if (!rect || rect.width < 10 || rect.height < 10) {
        return null;
    }
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    if (!Number.isFinite(x) || !Number.isFinite(y)) {
        return null;
    }
    return { x, y };
}

function handlePointerMove(event) {
    const pos = getPointerCanvasPosition(event);
    if (pos) {
        const prev = orbState.lastPointerPos;
        if (prev && Number.isFinite(prev.x) && Number.isFinite(prev.y)) {
            orbState.lastAimDx = pos.x - prev.x;
            orbState.lastAimDy = pos.y - prev.y;
        }
        orbState.lastPointerPos = pos;
    }

    if (!scanState.isActive) {
        return;
    }
    if (!isScanModeEnabled()) {
        cancelActiveScan();
        return;
    }
    if (!pos) {
        cancelActiveScan();
        return;
    }
    if (scanState.apertureShape !== 'point') {
        return;
    }
    const activeId = scanState.activeDotId;
    if (!activeId || !Array.isArray(orbState.dots)) {
        cancelActiveScan();
        return;
    }
    const dot = orbState.dots.find((entry) => entry && (entry.dotId === activeId || entry.id === activeId)) || null;
    if (!dot || !dot.active || !dot.ready) {
        cancelActiveScan();
        return;
    }
    const dx = pos.x - dot.x;
    const dy = pos.y - dot.y;
    const radius = orbState.dotRadius * Math.max(0.35, Math.min(1, Number(dot.radiusScale) || 1));
    const radiusSq = radius * radius;
    if (dx * dx + dy * dy > radiusSq) {
        cancelActiveScan();
    }
}

function handlePointerUp() {
    if (!scanState.isActive) {
        return;
    }
    if (!isScanModeEnabled()) {
        cancelActiveScan();
        return;
    }
    const activeId = scanState.activeDotId;
    if (!activeId || !Array.isArray(orbState.dots)) {
        cancelActiveScan();
        return;
    }
    let dotIndex = -1;
    for (let i = 0; i < orbState.dots.length; i += 1) {
        const dot = orbState.dots[i];
        if (dot && (dot.dotId === activeId || dot.id === activeId)) {
            dotIndex = i;
            break;
        }
    }
    if (dotIndex < 0) {
        cancelActiveScan();
        return;
    }
    const progress = Math.max(0, Math.min(1, Number(scanState.progress) || 0));
    const epsilon = 1e-6;
    const fallbackZone = computeSuccessfulScanZone(getScanSuccessZoneLevel());
    const zoneStart = Number.isFinite(scanState.successZoneStart) ? scanState.successZoneStart : fallbackZone.start;
    const zoneEnd = Number.isFinite(scanState.successZoneEnd) ? scanState.successZoneEnd : fallbackZone.end;
    const success = progress + epsilon >= zoneStart && progress <= zoneEnd + epsilon;
    if (success) {
        completeActiveScanTargets({ success: true });
        return;
    }
    if (progress <= SCAN_SAFE_RELEASE_MAX + epsilon) {
        awardScannerCraftResidue(2);
        cancelActiveScan();
        return;
    }
    if (progress > SCAN_MISS_PENALTY_MIN + epsilon && progress < SCAN_MISS_PENALTY_MAX - epsilon) {
        // Miss penalty: consume the dot with no rewards.
        const dot = orbState.dots[dotIndex];
        awardScannerCraftResidue(4);
        const stats = getInstalledScannerStats ? getInstalledScannerStats() : null;
        const shouldDelete = Boolean(stats && stats.missDeleteDot);
        cancelActiveScan();
        if (shouldDelete && dot && dot.active) {
            beginDotRespawn(dot);
        }
        return;
    }
    // Late release (95%..99%): no rewards, dot stays.
    awardScannerCraftResidue(2);
    cancelActiveScan();
}

function handlePointerLeave() {
    if (scanState.isActive) {
        cancelActiveScan();
    }
}

function addPulse(x, y) {
    if (!ENABLE_CLICK_PULSE) {
        return;
    }
    orbState.pulses.push({
        x,
        y,
        start: performance.now()
    });
}

function getChainClickTargets(clickedDotIndex, rangeRadius, countNeeded) {
    if (!Array.isArray(orbState.dots) || clickedDotIndex < 0 || clickedDotIndex >= orbState.dots.length) {
        return [];
    }
    const clickedDot = orbState.dots[clickedDotIndex];
    if (!clickedDot || !clickedDot.ready || !clickedDot.active || !Number.isFinite(clickedDot.x) || !Number.isFinite(clickedDot.y)) {
        return [];
    }
    const candidates = [];
    const rangeRadiusSq = rangeRadius * rangeRadius;
    for (let i = 0; i < orbState.dots.length; i += 1) {
        if (i === clickedDotIndex) {
            continue;
        }
        const dot = orbState.dots[i];
        if (!dot || !dot.ready || !dot.active || !Number.isFinite(dot.x) || !Number.isFinite(dot.y)) {
            continue;
        }
        const dx = dot.x - clickedDot.x;
        const dy = dot.y - clickedDot.y;
        const distSq = dx * dx + dy * dy;
        if (distSq <= rangeRadiusSq) {
            candidates.push({
                index: i,
                distance: Math.sqrt(distSq)
            });
        }
    }
    candidates.sort((a, b) => a.distance - b.distance);
    const targetCount = Math.max(1, countNeeded - 1);
    return candidates.slice(0, targetCount).map((c) => c.index);
}

function applyDotClick(dotIndex, now, rewardHandler = null) {
    if (isScanModeEnabled()) {
        return false;
    }
    if (!Array.isArray(orbState.dots) || dotIndex < 0 || dotIndex >= orbState.dots.length) {
        return false;
    }
    const dot = orbState.dots[dotIndex];
    if (!dot || !dot.ready || !dot.active) {
        return false;
    }
    const timestamp = now || getNowMs();
    const ctx = rewardHandler && typeof rewardHandler === 'object' ? rewardHandler : null;
    const source = ctx && typeof ctx.source === 'string' ? ctx.source : 'normal';
    const currencyValueMult = ctx ? (Number(ctx.currencyValueMult) || 1) : 1;
    if (dot.specialType === 'shielded' && dot.hasShield) {
        handleShieldBreak(dot, source === 'auto' ? 'auto' : 'normal');
        dot.clickedAt = timestamp;
        return true;
    }
    handleDotDestroyEffects(dot, { source, currencyValueMult });
    dot.clickedAt = timestamp;
    const splitOrigin = dot.specialType === 'split' && dot.canSplit && !dot.isMiniDot ? { x: dot.x, y: dot.y } : null;
    beginDotRespawn(dot);
    if (splitOrigin) {
        spawnSplitMiniDots(splitOrigin.x, splitOrigin.y);
    }
    return true;
}

function handleAutoAimReward(valueMult = 1) {
    const mult = Number(valueMult) || 1;
    awardDotRewards({ source: 'auto', rewardMult: 1, currencyValueMult: mult, countClick: true });
    trackAutoAction(1);
}

function applyAutoAimClick(now, valueMult) {
    if (!Array.isArray(orbState.dots) || !orbState.dots.length) {
        return false;
    }
    for (let i = 0; i < orbState.dots.length; i += 1) {
        const dot = orbState.dots[i];
        if (!dot || !dot.ready || !dot.active) {
            continue;
        }
        const clicked = applyDotClick(i, now, { source: 'auto', currencyValueMult: valueMult });
        if (clicked) {
            trackAutoAction(1);
        }
        return clicked;
    }
    return false;
}

function handleAutomation(now, dt) {
    const autoAimLevel = isToggleOn('autoaim') ? getUpgradeLevel('autoAim') : 0;
    const autoBuyerLevel = getUpgradeLevel('autobuyer');
    if (autoAimLevel > 0 || autoBuyerLevel > 0) {
        automationState.automationElapsedMs += dt;
        if (automationState.automationElapsedMs >= 1000) {
            trackAutomationEnabled(automationState.automationElapsedMs);
            automationState.automationElapsedMs = 0;
        }
    } else {
        automationState.automationElapsedMs = 0;
    }
    if (autoAimLevel > 0) {
        const interval = getAutoAimIntervalMs(autoAimLevel);
        if (now - automationState.lastAutoAimAt >= interval) {
            const valueMult = getAutoAimValueMultiplier(getUpgradeLevel('autoAimValue'));
            if (applyAutoAimClick(now, valueMult)) {
                automationState.lastAutoAimAt = now;
            }
        }
    }
}

function processPendingClicks() {
    if (!orbState.pendingClicks.length || !Array.isArray(orbState.dots)) {
        return;
    }
    const queue = orbState.pendingClicks.splice(0);
    const now = performance.now();
    queue.forEach((action) => {
        const dot = orbState.dots[action.index];
        if (!dot || !dot.ready || !dot.active) {
            return;
        }
        const dotRangeLevel = getUpgradeLevel('dotRange');
        const clickCount = getDotRangeClickCount(dotRangeLevel);
        const clickedIndices = new Set([action.index]);
        if (clickCount > 1) {
            const rangeRadius = getDotRangeRadius(dotRangeLevel);
            const chainTargets = getChainClickTargets(action.index, rangeRadius, clickCount);
            chainTargets.forEach((targetIndex) => {
                clickedIndices.add(targetIndex);
            });
        }
        clickedIndices.forEach((dotIndex) => {
            applyDotClick(dotIndex, now);
        });
        addPulse(action.x, action.y);
    });
}

function computeDistanceToBlobEdge(x, y) {
    if (!orbState.blobPoints || !orbState.blobPoints.length) {
        return Infinity;
    }
    let minDist = Infinity;
    const points = orbState.blobPoints;
    for (let i = 0; i < points.length; i += 1) {
        const current = points[i];
        const next = points[(i + 1) % points.length];
        const dist = distancePointToSegment(x, y, current.x, current.y, next.x, next.y);
        if (dist < minDist) {
            minDist = dist;
        }
    }
    return minDist;
}

function distancePointToSegment(px, py, x1, y1, x2, y2) {
    const dx = x2 - x1;
    const dy = y2 - y1;
    if (dx === 0 && dy === 0) {
        return Math.hypot(px - x1, py - y1);
    }
    const t = Math.max(0, Math.min(1, ((px - x1) * dx + (py - y1) * dy) / (dx * dx + dy * dy)));
    const projX = x1 + t * dx;
    const projY = y1 + t * dy;
    return Math.hypot(px - projX, py - projY);
}

function normalizeAngle(angle) {
    let value = angle % TWO_PI;
    if (value < 0) {
        value += TWO_PI;
    }
    return value;
}

function shortestAngleDiff(a, b) {
    let diff = (a - b + Math.PI) % TWO_PI - Math.PI;
    return diff < -Math.PI ? diff + TWO_PI : diff;
}

function trackFps(dt) {
    const fps = 1000 / dt;
    orbState.fpsSamples.push(fps);
    orbState.fpsElapsed += dt;
    if (orbState.fpsElapsed < 2000) {
        return;
    }
    const average = orbState.fpsSamples.reduce((sum, value) => sum + value, 0) / orbState.fpsSamples.length;
    orbState.lastFpsAverage = average;
    if (!orbState.degradeApplied && average < 50) {
        applyOrbDegrade();
    }
    orbState.fpsSamples = [];
    orbState.fpsElapsed = 0;
}

function applyOrbDegrade() {
    orbState.degradeApplied = true;
    orbState.sampleCount = Math.max(ORB_CONFIG.minSamples, Math.floor(orbState.sampleCount * 0.75));
    orbState.auraStrength = 0.2;
    initDots(true);
}

async function startApp() {
    SUFFIX_DATA = createDefaultSuffixData();
    await loadSuffixesFromJSON();
    loadGameState();
    if (refreshDailyStreak()) {
        saveGameState();
    }
    checkLevelUp();
    applyUpgradeEffectsToOrb();
    updateGameUI();
    buildHexNetwork();
    gameLoaded = true;
}

startApp();
window.addEventListener('beforeunload', saveGameState);




