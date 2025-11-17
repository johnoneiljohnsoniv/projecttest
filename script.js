const queues = [
  {
    id: 'Aurora-17 » Thermal',
    window: '19:05 - 19:22 UTC',
    status: 'Scheduled',
  },
  {
    id: 'Aurora-17 » Spectral sweep',
    window: '19:24 - 19:55 UTC',
    status: 'In-flight',
  },
  {
    id: 'Umbra-02 » Bus voltages',
    window: '20:10 - 20:25 UTC',
    status: 'Streaming',
  },
];

const observers = [
  {
    name: 'Atacama Deep Sky',
    detail: 'Chile · 92% clear · 3.4s latency',
    status: 'Ready',
  },
  {
    name: 'Namib Desert Array',
    detail: 'Namibia · thin clouds · 5.1s latency',
    status: 'Caution',
  },
  {
    name: 'Sarepta Arctic Dome',
    detail: 'Norway · polar night · 4.2s latency',
    status: 'Ready',
  },
  {
    name: 'Desert Moonlight',
    detail: 'Nevada · offline for calibration',
    status: 'Offline',
  },
];

const timelineEvents = [
  {
    time: '18:54 UTC',
    label: 'Network director approved time-critical window',
    meta: 'Signed by C. Ahmed',
  },
  {
    time: '18:42 UTC',
    label: 'Aurora-17 thermal anomaly warning ingested',
    meta: 'Alert from Fleet AI',
  },
  {
    time: '18:28 UTC',
    label: 'Observer telemetry bundle updated',
    meta: 'Thermal overlay added for 4 stations',
  },
];

const coverage = [
  { block: '19:00', confidence: 82 },
  { block: '20:00', confidence: 65 },
  { block: '21:00', confidence: 93 },
  { block: '22:00', confidence: 74 },
  { block: '23:00', confidence: 58 },
  { block: '00:00', confidence: 88 },
];

function mountQueue() {
  const template = document.querySelector('#queueItemTemplate');
  const target = document.querySelector('#queue');
  queues.forEach((item) => {
    const node = template.content.cloneNode(true);
    node.querySelector('.item-name').textContent = item.id;
    node.querySelector('.meta').textContent = item.window;
    const badge = node.querySelector('.badge');
    badge.textContent = item.status;
    badge.dataset.status = item.status;
    target.appendChild(node);
  });
}

function mountObservers() {
  const template = document.querySelector('#observerTemplate');
  const target = document.querySelector('#observerList');
  observers.forEach((item) => {
    const node = template.content.cloneNode(true);
    node.querySelector('.item-name').textContent = item.name;
    node.querySelector('.meta').textContent = item.detail;
    const pill = node.querySelector('.status-pill');
    pill.textContent = item.status;
    pill.dataset.status = item.status;
    if (item.status === 'Ready') pill.style.color = 'var(--success)';
    if (item.status === 'Caution') pill.style.color = 'var(--accent)';
    if (item.status === 'Offline') pill.style.color = 'var(--text-dim)';
    target.appendChild(node);
  });
}

function mountTimeline() {
  const template = document.querySelector('#timelineTemplate');
  const target = document.querySelector('#timeline');
  timelineEvents.forEach((item) => {
    const node = template.content.cloneNode(true);
    node.querySelector('.time').textContent = item.time;
    node.querySelector('.item-name').textContent = item.label;
    node.querySelector('.meta').textContent = item.meta;
    target.appendChild(node);
  });
}

function mountCoverage() {
  const target = document.querySelector('#coverageChart');
  coverage.forEach((item) => {
    const column = document.createElement('div');
    column.className = 'chart-bar';
    column.style.height = `${item.confidence * 1.2}px`;

    const value = document.createElement('strong');
    value.textContent = `${item.confidence}%`;
    const label = document.createElement('span');
    label.textContent = item.block;
    label.style.fontSize = '0.8rem';
    label.style.color = 'var(--text-dim)';
    label.style.textAlign = 'center';

    column.appendChild(value);
    column.appendChild(label);
    target.appendChild(column);
  });
}

function wirePresetButton() {
  const button = document.querySelector('#loadPreset');
  button.addEventListener('click', () => {
    const textarea = document.querySelector('textarea');
    textarea.value = 'Requesting thermal overlay during shadow transit. Prioritize Atacama + Sarepta for phase sync.';
    button.textContent = 'Preset applied';
    setTimeout(() => (button.textContent = 'Load preset'), 2500);
  });
}

function init() {
  mountQueue();
  mountObservers();
  mountTimeline();
  mountCoverage();
  wirePresetButton();
}

document.addEventListener('DOMContentLoaded', init);
