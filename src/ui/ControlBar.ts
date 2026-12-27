import {
  SEASONS,
  SEASON_LABELS,
  UI,
  type PlaybackMode,
  type Speed,
} from '../config';
import type { StateController, StateSnapshot } from '../state/StateController';
import { formatTime } from '../utils/math';

export interface ControlBarOptions {
  root: HTMLElement;
  restoreButton: HTMLButtonElement;
  controller: StateController;
  onResetView: () => void;
  onRotationChange: (degreesPerSecond: number) => void;
  /** 免 UI 截图模式：隐藏控制栏且不显示恢复按钮 */
  lockUiHidden?: boolean;
}

export const MODE_LABELS: Record<PlaybackMode, string> = {
  day: '昼夜循环',
  season: '四季循环',
  both: '联合播放',
};

const SPEED_UI_LABELS: Record<Speed, string> = {
  0.5: '0.5×',
  1: '1×',
  2: '2×',
  4: '4×',
};

export class ControlBar {
  readonly element: HTMLElement;
  private readonly root: HTMLElement;
  private readonly restoreButton: HTMLButtonElement;
  private readonly controller: StateController;
  private readonly onResetView: () => void;
  private readonly lockUiHidden: boolean;
  private moreOpen = false;
  private last: Partial<StateSnapshot> & { moreOpen?: boolean; restoreHidden?: boolean } = {};
  private playBtn!: HTMLButtonElement;
  private playIcon!: HTMLElement;
  private playLabel!: HTMLElement;
  private modeStatus!: HTMLElement;
  private seasonStatus!: HTMLElement;
  private timeStatus!: HTMLElement;
  private qualityBadge!: HTMLElement;
  private seasonButtons: HTMLButtonElement[] = [];
  private modeButtons: HTMLButtonElement[] = [];
  private speedButtons: HTMLButtonElement[] = [];
  private presetButtons: HTMLButtonElement[] = [];
  private slider!: HTMLInputElement;
  private timeReadout!: HTMLElement;
  private collapseBtn!: HTMLButtonElement;
  private moreBtn!: HTMLButtonElement;
  private morePanel!: HTMLElement;
  private dayInput!: HTMLInputElement;
  private seasonInput!: HTMLInputElement;
  private qualitySelect!: HTMLSelectElement;
  private ambientToggle!: HTMLInputElement;
  private readonly domListeners: { el: EventTarget; type: string; fn: EventListener; opts?: AddEventListenerOptions }[] = [];
  private readonly onKeyDown: (e: KeyboardEvent) => void;

  constructor(opts: ControlBarOptions) {
    this.root = opts.root;
    this.restoreButton = opts.restoreButton;
    this.controller = opts.controller;
    this.onResetView = opts.onResetView;
    this.lockUiHidden = opts.lockUiHidden ?? false;

    const bar = document.createElement('section');
    bar.className = 'control-bar';
    bar.id = 'control-bar';
    bar.setAttribute('aria-label', '杂货铺场景控制');
    bar.setAttribute('data-playing', 'false');
    bar.innerHTML = `
      <div class="bar-head">
        <button class="play-btn" type="button" data-action="toggle-play" aria-label="开始播放">
          <span class="play-icon" aria-hidden="true">▶</span>
          <span class="play-label">播放</span>
        </button>
        <div class="status-block" aria-live="off">
          <div class="status-line"><span class="status-dot" aria-hidden="true"></span><span class="mode-status" data-testid="mode-status">联合播放 · 已暂停</span></div>
          <div class="status-sub">
            <span class="season-status" data-testid="season-status">春</span>
            <span class="sep" aria-hidden="true">·</span>
            <span class="time-status" data-testid="time-status">10:00</span>
            <span class="quality-badge" data-testid="quality-badge">高画质</span>
          </div>
        </div>
        <div class="head-spacer"></div>
        <div class="head-actions">
          <div class="orbit-controls">
            <button class="ghost-btn" type="button" data-action="orbit" aria-pressed="false">自动旋转</button>
            <input id="orbit-speed" type="range" min="1" max="12" step="0.5" value="3" aria-label="水平旋转速度" />
            <output for="orbit-speed">3°/秒</output>
          </div>
          <button class="ghost-btn" type="button" data-action="reset-view" title="复位视角（R）">复位视角</button>
          <button class="ghost-btn" type="button" data-action="hide-ui" title="隐藏界面（H）">隐藏界面</button>
          <button class="ghost-btn collapse-btn" type="button" data-action="toggle-collapse" aria-expanded="true" title="折叠或展开控制栏">收起</button>
        </div>
      </div>
      <div class="bar-body">
        <div class="row row-primary">
          <div class="group season-group" role="group" aria-label="季节选择">
            <span class="group-label">季节</span>
            <div class="segment" id="season-buttons">
              ${SEASONS.map(
                (s, i) =>
                  `<button class="season-chip" type="button" data-season="${s}" data-index="${i}" aria-pressed="false">${SEASON_LABELS[s]}</button>`,
              ).join('')}
            </div>
          </div>
          <div class="group time-group" role="group" aria-label="一天中的时间">
            <div class="time-head">
              <span class="group-label">时刻</span>
              <span class="time-readout" data-testid="time-readout">10:00</span>
            </div>
            <div class="time-controls">
              <input id="time-slider" type="range" min="0" max="1439" step="1" value="600" aria-label="时间，00:00 到 23:59" />
              <div class="preset-chips" id="preset-buttons">
                ${UI.timePresets
                  .map(
                    (p) =>
                      `<button type="button" data-minutes="${p.minutes}" title="${formatTime(p.minutes)}">${p.label}</button>`,
                  )
                  .join('')}
              </div>
            </div>
          </div>
        </div>
        <div class="row row-secondary">
          <div class="group mode-group" role="group" aria-label="自动播放模式">
            <span class="group-label">模式</span>
            <div class="segment" id="mode-buttons">
              <button type="button" data-mode="day" aria-pressed="false">昼夜循环</button>
              <button type="button" data-mode="season" aria-pressed="false">四季循环</button>
              <button type="button" data-mode="both" aria-pressed="false">联合播放</button>
            </div>
          </div>
          <div class="group speed-group" role="group" aria-label="播放速度">
            <span class="group-label">倍速</span>
            <div class="segment compact" id="speed-buttons">
              ${[0.5, 1, 2, 4]
                .map(
                  (sp) =>
                    `<button type="button" data-speed="${sp}" aria-pressed="false">${SPEED_UI_LABELS[sp as Speed]}</button>`,
                )
                .join('')}
            </div>
          </div>
          <div class="group more-group">
            <button class="ghost-btn more-toggle" type="button" data-action="toggle-more" aria-expanded="false" aria-controls="more-panel">时长 · 画质 · 动态 ▾</button>
          </div>
        </div>
        <div class="row row-more" id="more-panel" hidden>
          <div class="group inline-field">
            <label for="day-duration">每昼夜</label>
            <input id="day-duration" type="number" min="${UI.dayDurationRange[0]}" max="${UI.dayDurationRange[1]}" step="1" value="${UI.initialDayDuration}" inputmode="decimal" />
            <span class="unit">秒</span>
          </div>
          <div class="group inline-field">
            <label for="season-duration">每季</label>
            <input id="season-duration" type="number" min="${UI.seasonDurationRange[0]}" max="${UI.seasonDurationRange[1]}" step="1" value="${UI.initialSeasonDuration}" inputmode="decimal" />
            <span class="unit">秒</span>
          </div>
          <div class="more-hint">联合播放中每季 = 一整个昼夜（沿用「每昼夜」时长）；时长极短时过渡窗口自动收窄，保持连续。</div>
          <div class="group inline-field">
            <label for="quality-select">画质</label>
            <select id="quality-select" aria-label="渲染画质">
              <option value="auto">自动</option>
              <option value="high">高</option>
              <option value="low">低</option>
            </select>
          </div>
          <label class="switch" title="关闭后冻结风、花瓣、雨雪、萤火虫等环境微动画；静态季节覆盖不变">
            <input id="ambient-toggle" type="checkbox" checked />
            <span>环境动态</span>
          </label>
        </div>
        <div class="bar-foot">
          <span class="gesture-hint">左键旋转 · 滚轮缩放 · 右键平移 · 双指捏合 · 空格播放/暂停 · H 隐藏界面 · R 复位</span>
          <span class="weathered-note">昭和年间的杂货铺，四季都在等人回来。</span>
        </div>
      </div>
    `;
    this.root.appendChild(bar);
    this.element = bar;

    this.cacheElements();
    this.bindEvents();
    const orbit = bar.querySelector<HTMLButtonElement>('[data-action="orbit"]')!;
    const speed = bar.querySelector<HTMLInputElement>('#orbit-speed')!;
    const readout = bar.querySelector<HTMLOutputElement>('.orbit-controls output')!;
    const syncOrbit = () => {
      const active = orbit.getAttribute('aria-pressed') === 'true';
      readout.value = speed.value + '°/秒';
      speed.setAttribute('aria-valuetext', '每秒' + speed.value + '度');
      speed.title = '约 ' + Math.round(360 / speed.valueAsNumber) + ' 秒一圈';
      opts.onRotationChange(active ? speed.valueAsNumber : 0);
    };
    this.listen(orbit, 'click', () => {
      orbit.setAttribute('aria-pressed', String(orbit.getAttribute('aria-pressed') !== 'true'));
      syncOrbit();
    });
    this.listen(speed, 'input', syncOrbit);
    syncOrbit();
    this.onKeyDown = (e) => this.handleKeyDown(e);
    window.addEventListener('keydown', this.onKeyDown);
  }

  private cacheElements(): void {
    const q = <T extends Element>(sel: string): T => {
      const el = this.element.querySelector(sel);
      if (!el) throw new Error(`控制栏缺少元素：${sel}`);
      return el as unknown as T;
    };
    this.playBtn = q<HTMLButtonElement>('[data-action="toggle-play"]');
    this.playIcon = q<HTMLElement>('.play-icon');
    this.playLabel = q<HTMLElement>('.play-label');
    this.modeStatus = q<HTMLElement>('[data-testid="mode-status"]');
    this.seasonStatus = q<HTMLElement>('[data-testid="season-status"]');
    this.timeStatus = q<HTMLElement>('[data-testid="time-status"]');
    this.qualityBadge = q<HTMLElement>('[data-testid="quality-badge"]');
    this.seasonButtons = Array.from(this.element.querySelectorAll<HTMLButtonElement>('#season-buttons button'));
    this.modeButtons = Array.from(this.element.querySelectorAll<HTMLButtonElement>('#mode-buttons button'));
    this.speedButtons = Array.from(this.element.querySelectorAll<HTMLButtonElement>('#speed-buttons button'));
    this.presetButtons = Array.from(this.element.querySelectorAll<HTMLButtonElement>('#preset-buttons button'));
    this.slider = q<HTMLInputElement>('#time-slider');
    this.timeReadout = q<HTMLElement>('[data-testid="time-readout"]');
    this.collapseBtn = q<HTMLButtonElement>('[data-action="toggle-collapse"]');
    this.moreBtn = q<HTMLButtonElement>('[data-action="toggle-more"]');
    this.morePanel = q<HTMLElement>('#more-panel');
    this.dayInput = q<HTMLInputElement>('#day-duration');
    this.seasonInput = q<HTMLInputElement>('#season-duration');
    this.qualitySelect = q<HTMLSelectElement>('#quality-select');
    this.ambientToggle = q<HTMLInputElement>('#ambient-toggle');
  }

  private listen(el: EventTarget, type: string, fn: EventListener, opts?: AddEventListenerOptions): void {
    el.addEventListener(type, fn, opts);
    this.domListeners.push({ el, type, fn, opts });
  }

  private bindEvents(): void {
    // 操作界面时不把指针/滚轮事件传给画布；控件仍可正常点击与拖动
    for (const type of ['pointerdown', 'touchstart', 'wheel', 'contextmenu']) {
      this.listen(
        this.element,
        type,
        (e) => {
          e.stopPropagation();
        },
        { passive: true },
      );
    }
    this.listen(this.playBtn, 'click', () => this.controller.togglePlay());
    this.listen(this.element.querySelector('[data-action="reset-view"]')!, 'click', () => this.onResetView());
    this.listen(this.element.querySelector('[data-action="hide-ui"]')!, 'click', () => this.controller.setUiHidden(true));
    this.listen(this.collapseBtn, 'click', () => this.controller.setCollapsed(!this.controller.collapsed));
    this.listen(this.moreBtn, 'click', () => {
      this.moreOpen = !this.moreOpen;
      this.updateMorePanel();
    });
    this.listen(this.restoreButton, 'click', () => this.controller.setUiHidden(false));
    this.seasonButtons.forEach((btn, i) => {
      this.listen(btn, 'click', () => this.controller.setSeason(i));
    });
    this.modeButtons.forEach((btn) => {
      this.listen(btn, 'click', () => {
        const mode = btn.dataset.mode as PlaybackMode;
        this.controller.setMode(mode);
      });
    });
    this.speedButtons.forEach((btn) => {
      this.listen(btn, 'click', () => this.controller.setSpeed(Number(btn.dataset.speed) as Speed));
    });
    this.listen(this.slider, 'input', () => {
      this.controller.setTimeMinutes(Number(this.slider.value));
    });
    this.presetButtons.forEach((btn) => {
      this.listen(btn, 'click', () => {
        const minutes = Number(btn.dataset.minutes);
        if (Number.isFinite(minutes)) this.controller.setTimeMinutes(minutes);
      });
    });
    this.listen(this.dayInput, 'change', () => {
      const v = Number(this.dayInput.value);
      if (Number.isFinite(v)) this.controller.setDayDuration(v);
      this.dayInput.value = String(Math.round(this.controller.dayDuration));
    });
    this.listen(this.seasonInput, 'change', () => {
      const v = Number(this.seasonInput.value);
      if (Number.isFinite(v)) this.controller.setSeasonDuration(v);
      this.seasonInput.value = String(Math.round(this.controller.seasonDuration));
    });
    this.listen(this.qualitySelect, 'change', () => {
      this.controller.setQuality(this.qualitySelect.value as StateSnapshot['quality']);
    });
    this.listen(this.ambientToggle, 'change', () => {
      this.controller.setAmbient(this.ambientToggle.checked);
    });
  }

  private updateMorePanel(): void {
    this.morePanel.hidden = !this.moreOpen;
    this.moreBtn.setAttribute('aria-expanded', String(this.moreOpen));
    this.moreBtn.textContent = this.moreOpen ? '收起设置 ▴' : '时长 · 画质 · 动态 ▾';
    this.last.moreOpen = this.moreOpen;
  }

  private setText(el: HTMLElement, text: string): void {
    if (el.textContent !== text) el.textContent = text;
  }

  /** 每帧调用；只更新发生变化的部分，避免频繁重排 */
  update(s: StateSnapshot): void {
    const L = this.last;
    if (L.playing !== s.playing) {
      const label = s.playing ? '暂停' : s.hasPlayed ? '继续' : '播放';
      this.playIcon.textContent = s.playing ? '❚❚' : '▶';
      this.playLabel.textContent = label;
      this.playBtn.setAttribute('aria-label', s.playing ? '暂停播放' : s.hasPlayed ? '继续播放' : '开始播放');
      this.playBtn.title = s.playing ? '暂停（空格）' : '播放 / 继续（空格）';
      this.playBtn.dataset.state = s.playing ? 'playing' : s.hasPlayed ? 'paused' : 'idle';
      this.element.classList.toggle('is-playing', s.playing);
      this.element.dataset.playing = String(s.playing);
      L.playing = s.playing;
      L.hasPlayed = s.hasPlayed;
    }
    const modeText = `${MODE_LABELS[s.mode]} · ${s.playing ? '播放中' : '已暂停'}`;
    this.setText(this.modeStatus, modeText);
    this.setText(this.seasonStatus, SEASON_LABELS[s.seasonName]);
    this.setText(this.timeStatus, formatTime(s.timeMinutes));
    this.setText(this.timeReadout, formatTime(s.timeMinutes));
    const qText = s.resolvedQuality === 'high' ? '高画质' : '低画质';
    this.setText(this.qualityBadge, qText);
    if (this.qualityBadge.title !== `当前画质：${s.quality === 'auto' ? '自动' : s.quality === 'high' ? '高' : '低'}`) {
      this.qualityBadge.title = `当前画质：${s.quality === 'auto' ? '自动' : s.quality === 'high' ? '高' : '低'}`;
    }
    this.element.dataset.mode = s.mode;
    this.element.dataset.season = s.seasonName;

    if (L.seasonIndex !== s.seasonIndex) {
      this.seasonButtons.forEach((b, i) => {
        const active = i === s.seasonIndex;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      L.seasonIndex = s.seasonIndex;
    }
    if (L.mode !== s.mode) {
      this.modeButtons.forEach((b) => {
        const active = b.dataset.mode === s.mode;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      L.mode = s.mode;
    }
    if (L.speed !== s.speed) {
      this.speedButtons.forEach((b) => {
        const active = Number(b.dataset.speed) === s.speed;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      L.speed = s.speed;
    }
    // 滑杆与时间读数：分钟精度
    const sliderVal = Math.floor(s.timeMinutes) % 1440;
    if (Number(this.slider.value) !== sliderVal) this.slider.value = String(sliderVal);
    this.slider.setAttribute('aria-valuetext', formatTime(s.timeMinutes));
    const nearPreset = UI.timePresets.find((p) => Math.abs(p.minutes - s.timeMinutes) < 0.75)?.minutes ?? -1;
    if (L.timeMinutes !== nearPreset) {
      this.presetButtons.forEach((b) => {
        b.classList.toggle('is-current', Number(b.dataset.minutes) === nearPreset);
      });
      L.timeMinutes = nearPreset;
    }

    if (L.collapsed !== s.collapsed) {
      this.element.classList.toggle('is-collapsed', s.collapsed);
      this.collapseBtn.textContent = s.collapsed ? '展开' : '收起';
      this.collapseBtn.setAttribute('aria-expanded', String(!s.collapsed));
      this.collapseBtn.title = s.collapsed ? '展开控制栏' : '折叠控制栏';
      L.collapsed = s.collapsed;
    }
    if (L.uiHidden !== s.uiHidden) {
      this.root.classList.toggle('ui-hidden', s.uiHidden);
      this.restoreButton.hidden = !s.uiHidden || this.lockUiHidden;
      L.uiHidden = s.uiHidden;
      if (s.uiHidden) this.element.setAttribute('aria-hidden', 'true');
      else this.element.removeAttribute('aria-hidden');
    }
    // 更多设置里的输入框（聚焦时不覆盖用户输入）
    if (document.activeElement !== this.dayInput && Number(this.dayInput.value) !== s.dayDuration) {
      this.dayInput.value = String(s.dayDuration);
    }
    if (document.activeElement !== this.seasonInput && Number(this.seasonInput.value) !== s.seasonDuration) {
      this.seasonInput.value = String(s.seasonDuration);
    }
    if (document.activeElement !== this.qualitySelect && this.qualitySelect.value !== s.quality) {
      this.qualitySelect.value = s.quality;
    }
    if (this.ambientToggle.checked !== s.ambient) this.ambientToggle.checked = s.ambient;
  }

  private handleKeyDown(e: KeyboardEvent): void {
    const target = e.target as HTMLElement | null;
    const tag = target?.tagName ?? '';
    if (tag === 'INPUT' || tag === 'SELECT' || tag === 'TEXTAREA' || target?.isContentEditable) return;
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.code === 'Space') {
      if (tag === 'BUTTON') return;
      e.preventDefault();
      this.controller.togglePlay();
      return;
    }
    const k = e.key.toLowerCase();
    if (k === 'h') {
      if (this.lockUiHidden) return;
      e.preventDefault();
      this.controller.setUiHidden(!this.controller.uiHidden);
    } else if (k === 'r') {
      this.onResetView();
    } else if (k >= '1' && k <= '4') {
      this.controller.setSeason(Number(k) - 1);
    }
  }

  dispose(): void {
    window.removeEventListener('keydown', this.onKeyDown);
    for (const l of this.domListeners) l.el.removeEventListener(l.type, l.fn, l.opts);
    this.domListeners.length = 0;
    this.element.remove();
  }
}
