/**
 * Public, qualitative branching exercise. No network requests or simulation.
 * All rendered data is assigned through textContent and DOM attributes.
 */

const STORAGE_KEY = 'postai-risk-in-2040:event-lab:v1';
const MAX_HISTORY = 200;
const mountedContainers = new WeakMap();
let mountNumber = 0;

const text = (value) => (typeof value === 'string' ? value : '');
const strings = (value) => (
  Array.isArray(value) ? value.filter((item) => typeof item === 'string') : []
);

function normalizeEvents(source) {
  const seen = new Set();
  return (Array.isArray(source) ? source : []).flatMap((item) => {
    if (!item || !text(item.id) || seen.has(item.id)) return [];
    seen.add(item.id);
    return [{
      id: item.id,
      title: text(item.title) || item.id,
      timeWindow: text(item.time_window),
      scenarioIds: strings(item.scenario_ids),
      publicBrief: text(item.public_brief),
      decision: text(item.decision),
      observables: strings(item.observables),
      assumptionNote: text(item.assumption_note),
      branches: (Array.isArray(item.branches) ? item.branches : [])
        .filter((branch) => branch && text(branch.label) && text(branch.consequence))
        .map((branch) => ({
          label: branch.label,
          consequence: branch.consequence,
        })),
    }];
  });
}

function normalizeRecord(record) {
  if (!record || !text(record.eventId) || !text(record.branchLabel)
    || !text(record.consequence) || !text(record.timestamp)
    || !Number.isFinite(Date.parse(record.timestamp))) return null;
  return {
    eventId: record.eventId,
    eventTitle: text(record.eventTitle) || record.eventId,
    timeWindow: text(record.timeWindow),
    scenarioIds: strings(record.scenarioIds),
    scenarioTitles: strings(record.scenarioTitles),
    publicBrief: text(record.publicBrief),
    decision: text(record.decision),
    observables: strings(record.observables),
    branchLabel: record.branchLabel,
    consequence: record.consequence,
    assumptionNote: text(record.assumptionNote),
    timestamp: record.timestamp,
  };
}

function formatTime(value) {
  try {
    return new Intl.DateTimeFormat('zh-CN', {
      timeZone: 'Asia/Shanghai',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    }).format(new Date(value)) + '（北京时间）';
  } catch {
    return value + '（UTC）';
  }
}

function markdownText(value) {
  const punctuation = new Set('\\*_{}[]()#+-.!|<>'.split(''));
  punctuation.add(String.fromCharCode(96));
  return Array.from(text(value).replace(/\r?\n/g, ' '))
    .map((character) => (punctuation.has(character) ? '\\' + character : character))
    .join('');
}

/**
 * @param {Element} container The element exclusively owned by this module.
 * @param {Array} events The events array from data/events.json.
 * @param {Array} scenarios The scenarios array from data/scenarios.json.
 * @returns {{ destroy: Function, reset: Function, exportMarkdown: Function }}
 */
export function mountEventLab(container, events, scenarios) {
  if (!container || container.nodeType !== 1) {
    throw new TypeError('mountEventLab需要一个DOM元素作为container。');
  }
  mountedContainers.get(container)?.destroy();

  const doc = container.ownerDocument;
  const view = doc.defaultView;
  const prefix = 'event-lab-' + (++mountNumber);
  const eventData = normalizeEvents(events);
  const eventById = new Map(eventData.map((event) => [event.id, event]));
  const scenarioTitles = new Map(
    (Array.isArray(scenarios) ? scenarios : [])
      .filter((scenario) => scenario && text(scenario.id))
      .map((scenario) => [scenario.id, text(scenario.title) || scenario.id]),
  );
  const usedScenarioIds = new Set(eventData.flatMap((event) => event.scenarioIds));
  const objectUrls = new Set();
  let destroyed = false;
  let history = [];
  let storage = null;
  let storageMessage = '';
  let filterValue = '';
  let showAllHistory = false;
  let activeId = eventData[0]?.id || '';
  let itemButtons = new Map();

  try {
    storage = view.localStorage;
    const saved = storage.getItem(STORAGE_KEY);
    if (saved) {
      if (saved.length > 2000000) throw new Error('Stored history is too large');
      const parsed = JSON.parse(saved);
      if (parsed.version !== 1 || !Array.isArray(parsed.entries)) {
        throw new Error('Unsupported history format');
      }
      history = parsed.entries.map(normalizeRecord).filter(Boolean).slice(-MAX_HISTORY);
      if (history.length !== Math.min(parsed.entries.length, MAX_HISTORY)) {
        storageMessage = '已跳过不完整的旧记录。';
      }
      const recent = [...history].reverse().find((record) => eventById.has(record.eventId));
      if (recent) activeId = recent.eventId;
    }
  } catch {
    storageMessage = '暂时无法读取本机记录，本页从空白练习开始。';
  }

  function element(tag, className, content) {
    const node = doc.createElement(tag);
    if (className) node.className = className;
    if (content !== undefined) node.textContent = content;
    return node;
  }

  function button(className, label, action) {
    const node = element('button', className, label);
    node.type = 'button';
    node.addEventListener('click', action);
    return node;
  }

  const root = element('section', 'event-lab');
  root.setAttribute('aria-labelledby', prefix + '-title');
  const header = element('header', 'event-header');
  const title = element('h2', 'event-title', '公开分支练习｜定性后果');
  title.id = prefix + '-title';
  const privacy = element('p', 'event-privacy');
  privacy.id = prefix + '-privacy';
  header.append(
    element('p', 'event-eyebrow', '2040 / EVENT LAB'),
    title,
    element('p', 'event-intro',
      '选择公开事件，再查看不同分支的原始后果。这里不计算概率或评分，也没有运行轨道、经济或物理模拟。'),
    privacy,
  );

  const toolbar = element('div', 'event-toolbar');
  const filterLabel = element('label', 'event-filter-label', '按场景筛选');
  filterLabel.htmlFor = prefix + '-filter';
  const filter = element('select', 'event-filter');
  filter.id = prefix + '-filter';
  const allOption = element('option', '', '全部公开事件');
  allOption.value = '';
  filter.append(allOption);
  for (const id of usedScenarioIds) {
    const option = element('option', '', id + ' · ' + (scenarioTitles.get(id) || '相关场景'));
    option.value = id;
    filter.append(option);
  }
  const count = element('p', 'event-count');
  toolbar.append(filterLabel, filter, count);

  const layout = element('div', 'event-layout');
  const sidebar = element('nav', 'event-sidebar');
  sidebar.setAttribute('aria-label', '公开事件选择');
  const list = element('ul', 'event-list');
  sidebar.append(list);
  const main = element('article', 'event-main');
  main.setAttribute('aria-labelledby', prefix + '-event-heading');
  layout.append(sidebar, main);

  const historySection = element('section', 'event-history');
  historySection.setAttribute('aria-labelledby', prefix + '-history-title');
  const historyHeader = element('div', 'event-history-header');
  const historyTitle = element('h3', 'event-section-title', '本机选择记录');
  historyTitle.id = prefix + '-history-title';
  const actions = element('div', 'event-actions');
  const exportButton = button('event-export', '导出 Markdown 复盘', exportMarkdown);
  const resetButton = button('event-reset', '重置练习', reset);
  resetButton.title = '清空此练习的本机选择记录，取消筛选并回到第一个事件';
  actions.append(exportButton, resetButton);
  historyHeader.append(historyTitle, actions);
  const historySummary = element('p', 'event-history-note');
  const historyList = element('ol', 'event-history-list');
  const moreButton = button('event-history-toggle', '', () => {
    showAllHistory = !showAllHistory;
    renderHistory();
  });
  moreButton.setAttribute('aria-controls', prefix + '-history-list');
  historyList.id = prefix + '-history-list';
  historySection.append(historyHeader, historySummary, historyList, moreButton);

  const status = element('p', 'event-status');
  status.setAttribute('role', 'status');
  status.setAttribute('aria-live', 'polite');
  status.setAttribute('aria-atomic', 'true');
  root.append(header, toolbar, layout, historySection, status);
  container.replaceChildren(root);

  function announce(message) {
    status.textContent = message;
  }

  function renderPrivacy() {
    privacy.textContent = '此练习模块不上传选择记录。记录仅尝试保存在当前浏览器，'
      + '最多保留最近' + MAX_HISTORY + '条；可重置或导出。'
      + (storageMessage ? ' ' + storageMessage : '');
  }

  function persistHistory() {
    try {
      if (!storage) storage = view.localStorage;
      storage.setItem(STORAGE_KEY, JSON.stringify({ version: 1, entries: history }));
      storageMessage = '当前选择已保存到本机。';
    } catch {
      storageMessage = '浏览器未允许保存，新选择仅在当前页面临时保留；关闭或刷新后可能丢失。';
    }
    renderPrivacy();
  }

  function filteredEvents() {
    return filterValue
      ? eventData.filter((event) => event.scenarioIds.includes(filterValue))
      : eventData;
  }

  function latestRecord(eventId) {
    for (let index = history.length - 1; index >= 0; index -= 1) {
      if (history[index].eventId === eventId) return history[index];
    }
    return null;
  }

  function updateActiveButtons() {
    for (const [id, node] of itemButtons) {
      const active = id === activeId;
      node.classList.toggle('event-item-active', active);
      node.setAttribute('aria-pressed', String(active));
    }
  }

  function renderList() {
    const filtered = filteredEvents();
    itemButtons = new Map();
    const fragment = doc.createDocumentFragment();
    for (const event of filtered) {
      const item = element('li', 'event-list-entry');
      const node = button('event-item', '', () => {
        activeId = event.id;
        updateActiveButtons();
        renderEvent();
        announce('已切换至 ' + event.id + '，' + event.title + '。');
      });
      node.append(
        element('span', 'event-item-id', event.id),
        element('span', 'event-item-title', event.title),
        element('span', 'event-item-time', event.timeWindow),
      );
      itemButtons.set(event.id, node);
      item.append(node);
      fragment.append(item);
    }
    list.replaceChildren(fragment);
    count.textContent = '显示 ' + filtered.length + ' / ' + eventData.length + ' 个公开事件';
    updateActiveButtons();
  }

  function renderEvent() {
    const event = eventById.get(activeId);
    main.replaceChildren();
    if (!event) {
      const empty = element('h3', 'event-empty', '当前没有可显示的事件。');
      empty.id = prefix + '-event-heading';
      main.append(empty);
      return;
    }

    const meta = element('div', 'event-meta');
    meta.append(element('span', 'event-tag', event.id));
    for (const id of event.scenarioIds) {
      meta.append(element('span', 'event-tag', id + ' · ' + (scenarioTitles.get(id) || '相关场景')));
    }
    const heading = element('h3', 'event-heading', event.title);
    heading.id = prefix + '-event-heading';
    main.append(
      meta,
      heading,
      element('p', 'event-time', '虚构危机时间：' + (event.timeWindow || '未标注')),
      element('p', 'event-brief', event.publicBrief),
      element('h4', 'event-section-title', '你的决定'),
      element('p', 'event-decision', event.decision),
      element('h4', 'event-section-title', '观察哪些证据'),
    );
    const observables = element('ul', 'event-observables');
    for (const observation of event.observables) {
      observables.append(element('li', '', observation));
    }
    main.append(observables);

    const branchGroup = element('fieldset', 'event-branch-group');
    branchGroup.append(element('legend', 'event-section-title', '选择一个分支，查看定性后果'));
    const branches = element('div', 'event-branches');
    const outcome = element('section', 'event-outcome');
    outcome.setAttribute('aria-labelledby', prefix + '-outcome-title');
    outcome.hidden = true;
    const outcomeTitle = element('h4', 'event-section-title', '公开定性后果');
    outcomeTitle.id = prefix + '-outcome-title';
    const chosenLabel = element('p', 'event-outcome-label');
    const consequence = element('p', 'event-consequence');
    const assumption = element('p', 'event-assumption');
    outcome.append(
      outcomeTitle,
      chosenLabel,
      consequence,
      element('h5', 'event-section-title', '假设与边界'),
      assumption,
    );
    const placeholder = element('p', 'event-choice-hint',
      '每次更换选择都会保留一条记录；可以比较不同分支，无正确答案或分数。');
    const branchButtons = [];

    function matchesCurrentRecord(record, branch) {
      return record?.branchLabel === branch.label
        && record.consequence === branch.consequence
        && record.assumptionNote === event.assumptionNote
        && record.publicBrief === event.publicBrief
        && record.decision === event.decision
        && JSON.stringify(record.observables) === JSON.stringify(event.observables);
    }

    function showBranch(index) {
      const branch = event.branches[index];
      if (!branch) return;
      branchButtons.forEach((node, buttonIndex) => {
        const selected = buttonIndex === index;
        node.classList.toggle('event-branch-selected', selected);
        node.setAttribute('aria-pressed', String(selected));
      });
      chosenLabel.textContent = '你的选择：' + branch.label;
      consequence.textContent = branch.consequence;
      assumption.textContent = event.assumptionNote || '此公开事件未补充额外假设说明。';
      outcome.hidden = false;
    }

    function chooseBranch(index) {
      const branch = event.branches[index];
      const previous = latestRecord(event.id);
      showBranch(index);
      if (matchesCurrentRecord(previous, branch)) {
        announce('当前选择仍为“' + branch.label + '”，未重复添加记录。');
        return;
      }
      history.push({
        eventId: event.id,
        eventTitle: event.title,
        timeWindow: event.timeWindow,
        scenarioIds: [...event.scenarioIds],
        scenarioTitles: event.scenarioIds.map((id) => scenarioTitles.get(id) || id),
        publicBrief: event.publicBrief,
        decision: event.decision,
        observables: [...event.observables],
        branchLabel: branch.label,
        consequence: branch.consequence,
        assumptionNote: event.assumptionNote,
        timestamp: new Date().toISOString(),
      });
      history = history.slice(-MAX_HISTORY);
      persistHistory();
      renderHistory();
      announce('已记录 ' + event.id + ' 的选择：“' + branch.label + '”。'
        + '定性后果：' + branch.consequence);
    }

    event.branches.forEach((branch, index) => {
      const node = button('event-branch', '', () => chooseBranch(index));
      node.setAttribute('aria-pressed', 'false');
      node.setAttribute('aria-controls', prefix + '-outcome');
      node.append(
        element('span', 'event-branch-marker', String.fromCharCode(65 + index)),
        element('span', 'event-branch-label', branch.label),
      );
      branchButtons.push(node);
      branches.append(node);
    });
    outcome.id = prefix + '-outcome';
    branchGroup.append(branches);
    if (!event.branches.length) {
      placeholder.textContent = '此事件没有可用的公开分支。';
    }
    main.append(branchGroup, placeholder, outcome);
    const previous = latestRecord(event.id);
    if (previous) {
      const index = event.branches.findIndex((branch) => matchesCurrentRecord(previous, branch));
      if (index !== -1) showBranch(index);
    }
  }

  function renderHistory() {
    exportButton.disabled = history.length === 0;
    const covered = new Set(history.filter((record) => eventById.has(record.eventId))
      .map((record) => record.eventId)).size;
    historySummary.textContent = history.length
      ? '已记录 ' + history.length + ' 次选择，涉及 ' + covered + ' 个当前公开事件。'
        + '按最近到最早显示；记录保留选择时的文本，当前事件可能已修订。'
      : '还没有选择记录。选择一个事件分支，即可开始本机复盘。';
    const records = [...history].reverse();
    const visible = showAllHistory ? records : records.slice(0, 6);
    const fragment = doc.createDocumentFragment();
    for (const record of visible) {
      const item = element('li', 'event-history-entry');
      const details = element('details', 'event-history-detail');
      const summary = element('summary', 'event-history-summary');
      const timestamp = element('time', 'event-history-time', formatTime(record.timestamp));
      timestamp.dateTime = record.timestamp;
      summary.append(
        element('span', 'event-history-choice',
          record.eventId + ' · ' + record.eventTitle + ' — ' + record.branchLabel),
        timestamp,
      );
      details.append(
        summary,
        element('p', 'event-consequence', record.consequence),
        element('p', 'event-assumption', record.assumptionNote || '未记录额外假设说明。'),
      );
      item.append(details);
      fragment.append(item);
    }
    historyList.replaceChildren(fragment);
    moreButton.hidden = history.length <= 6;
    moreButton.textContent = showAllHistory ? '收起较早记录' : '显示全部 ' + history.length + ' 条记录';
    moreButton.setAttribute('aria-expanded', String(showAllHistory));
  }

  function reset() {
    if (destroyed) return;
    history = [];
    filterValue = '';
    filter.value = '';
    activeId = eventData[0]?.id || '';
    showAllHistory = false;
    let removed = true;
    try {
      if (!storage) storage = view.localStorage;
      storage.removeItem(STORAGE_KEY);
      storageMessage = '本机选择记录已清空。';
    } catch {
      removed = false;
      storageMessage = '本页已重置，但浏览器未允许清除旧记录；刷新后旧记录可能恢复。';
    }
    renderPrivacy();
    renderList();
    renderEvent();
    renderHistory();
    announce(removed ? '练习已重置，本机选择记录已清空。' : storageMessage);
  }

  function buildMarkdown() {
    const lines = [
      '# 2040未来风险挑战：公开分支练习复盘',
      '',
      '- 导出时间：' + markdownText(formatTime(new Date().toISOString())),
      '- 内容性质：公开分支练习与定性后果，不是物理、轨道或经济模拟结果。',
      '- 记录范围：当前浏览器保留的最近' + MAX_HISTORY + '条以内选择。',
      '- 数据说明：此模块不上传选择记录；下列文本保留选择时的公开内容。',
      '',
      '## 选择记录（按记录顺序）',
      '',
    ];
    history.forEach((record, index) => {
      lines.push(
        '### ' + (index + 1) + '. ' + markdownText(record.eventId + ' · ' + record.eventTitle),
        '',
        '- 选择时间：' + markdownText(formatTime(record.timestamp)),
        '- 虚构危机时间：' + markdownText(record.timeWindow),
        '- 相关场景：' + record.scenarioIds.map((id, scenarioIndex) => (
          markdownText(id + ' · ' + (record.scenarioTitles[scenarioIndex] || id))
        )).join('；'),
        '- 我的选择：' + markdownText(record.branchLabel),
        '',
        '**公开情境**',
        '',
        markdownText(record.publicBrief),
        '',
        '**需要决定什么**',
        '',
        markdownText(record.decision),
        '',
        '**原始定性后果**',
        '',
        markdownText(record.consequence),
        '',
        '**观察哪些证据**',
        '',
        ...record.observables.map((value) => '- ' + markdownText(value)),
        '',
        '**假设与边界**',
        '',
        markdownText(record.assumptionNote || '未记录额外假设说明。'),
        '',
      );
    });
    lines.push(
      '## 继续复盘',
      '',
      '1. 这次选择优先保护了什么，又把代价交给了谁？',
      '2. 需要补充哪些证据，才愿意将它转为真实行动？',
      '3. 如果关键假设改变，哪些选择需要重新讨论？',
      '',
    );
    return lines.join('\n');
  }

  function exportMarkdown() {
    if (destroyed || !history.length) return;
    let url;
    try {
      const blob = new view.Blob([buildMarkdown()], { type: 'text/markdown;charset=utf-8' });
      url = view.URL.createObjectURL(blob);
      objectUrls.add(url);
      const link = element('a', '');
      link.href = url;
      link.download = 'postai-2040-event-review.md';
      link.hidden = true;
      root.append(link);
      link.click();
      link.remove();
      view.setTimeout(() => {
        view.URL.revokeObjectURL(url);
        objectUrls.delete(url);
      }, 1000);
      announce('已生成 Markdown 复盘并触发浏览器下载；保存位置由浏览器决定。');
    } catch {
      if (url) {
        view.URL.revokeObjectURL(url);
        objectUrls.delete(url);
      }
      announce('当前浏览器未能生成下载文件，选择记录仍保留在本页。');
    }
  }

  filter.addEventListener('change', () => {
    filterValue = filter.value;
    const filtered = filteredEvents();
    if (!filtered.some((event) => event.id === activeId)) {
      activeId = filtered[0]?.id || '';
    }
    renderList();
    renderEvent();
    announce('筛选后显示 ' + filtered.length + ' 个公开事件。');
  });

  renderPrivacy();
  renderList();
  renderEvent();
  renderHistory();

  const api = {
    reset,
    exportMarkdown,
    destroy() {
      destroyed = true;
      for (const url of objectUrls) view.URL.revokeObjectURL(url);
      objectUrls.clear();
      root.remove();
      if (mountedContainers.get(container) === api) mountedContainers.delete(container);
    },
  };
  mountedContainers.set(container, api);
  return api;
}
