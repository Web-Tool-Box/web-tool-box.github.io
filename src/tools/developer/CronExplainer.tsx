'use client';

import React, { useState, useMemo } from 'react';
import { Copy, Check, Sparkles, Calendar } from 'lucide-react';

const DOW_NAMES = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTH_NAMES = ['', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function parseCronField(field: string, minVal: number, maxVal: number): Set<number> | null {
  const result = new Set<number>();
  const parts = field.split(',');
  for (const part of parts) {
    const [rangeStr, stepStr] = part.split('/');
    const step = stepStr ? parseInt(stepStr, 10) : 1;
    if (isNaN(step) || step <= 0) return null;

    let start = minVal;
    let end = maxVal;
    if (rangeStr !== '*') {
      if (rangeStr.includes('-')) {
        const [a, b] = rangeStr.split('-').map((n) => parseInt(n, 10));
        if (isNaN(a) || isNaN(b) || a < minVal || b > maxVal || a > b) return null;
        start = a;
        end = b;
      } else {
        const single = parseInt(rangeStr, 10);
        if (isNaN(single) || single < minVal || single > maxVal) return null;
        start = single;
        end = stepStr ? maxVal : single;
      }
    }
    for (let v = start; v <= end; v += step) {
      result.add(v);
    }
  }
  return result.size > 0 ? result : null;
}

function getNextRuns(parts: string[], count = 5): string[] {
  const mins = parseCronField(parts[0], 0, 59);
  const hours = parseCronField(parts[1], 0, 23);
  const doms = parseCronField(parts[2], 1, 31);
  const months = parseCronField(parts[3], 1, 12);
  const dows = parseCronField(parts[4], 0, 6);
  if (!mins || !hours || !doms || !months || !dows) return [];

  const runs: string[] = [];
  const cursor = new Date();
  cursor.setSeconds(0, 0);
  cursor.setMinutes(cursor.getMinutes() + 1);

  const maxIterations = 60 * 24 * 60; // scan up to 60 days ahead
  for (let i = 0; i < maxIterations && runs.length < count; i++) {
    const m = cursor.getMonth() + 1;
    const dom = cursor.getDate();
    const dow = cursor.getDay();
    const h = cursor.getHours();
    const min = cursor.getMinutes();

    const dayMatches =
      parts[2] === '*' && parts[4] === '*'
        ? true
        : parts[2] === '*'
          ? dows.has(dow)
          : parts[4] === '*'
            ? doms.has(dom)
            : doms.has(dom) || dows.has(dow);

    if (months.has(m) && dayMatches && hours.has(h) && mins.has(min)) {
      runs.push(
        cursor.toLocaleString('en-US', {
          weekday: 'short',
          month: 'short',
          day: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
        })
      );
    }
    cursor.setMinutes(cursor.getMinutes() + 1);
  }
  return runs;
}

export default function CronExplainer() {
  const [cron, setCron] = useState('*/15 * * * *');
  const [copied, setCopied] = useState(false);

  const parsed = useMemo(() => {
    const parts = cron.trim().split(/\s+/);
    if (parts.length !== 5) {
      return {
        valid: false,
        message: 'Cron expression must contain exactly 5 parts (Minute Hour Day-of-Month Month Day-of-Week).',
        nextRuns: [] as string[],
      };
    }

    const [min, hour, dom, mon, dow] = parts;
    const descParts: string[] = [];

    if (min === '*') descParts.push('every minute');
    else if (min.startsWith('*/')) descParts.push(`every ${min.slice(2)} minutes`);
    else descParts.push(`at minute ${min}`);

    if (hour === '*') descParts.push('of every hour');
    else if (hour.startsWith('*/')) descParts.push(`every ${hour.slice(2)} hours`);
    else descParts.push(`at hour ${hour}:00`);

    if (dom !== '*') descParts.push(`on day ${dom} of the month`);
    if (mon !== '*') {
      const mText = mon
        .split(',')
        .map((m) => MONTH_NAMES[parseInt(m, 10)] || m)
        .join(', ');
      descParts.push(`in ${mText}`);
    }
    if (dow !== '*') {
      const dText = dow
        .split(',')
        .map((d) => {
          if (d.includes('-')) {
            const [a, b] = d.split('-');
            return `${DOW_NAMES[parseInt(a, 10)] || a}-${DOW_NAMES[parseInt(b, 10)] || b}`;
          }
          return DOW_NAMES[parseInt(d, 10)] || d;
        })
        .join(', ');
      descParts.push(`on ${dText}`);
    }

    const nextRuns = getNextRuns(parts, 5);
    return {
      valid: true,
      message: `Runs ${descParts.join(', ')}.`,
      nextRuns,
    };
  }, [cron]);

  const handleCopy = () => {
    navigator.clipboard.writeText(cron);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const presets = [
    { label: 'Every 15 Minutes', expr: '*/15 * * * *' },
    { label: 'Every Hour', expr: '0 * * * *' },
    { label: 'Daily Midnight', expr: '0 0 * * *' },
    { label: 'Weekdays 9 AM', expr: '0 9 * * 1-5' },
    { label: '1st of Month', expr: '0 0 1 * *' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2 flex-wrap text-xs">
        <span className="font-bold text-slate-500 uppercase tracking-wider">Presets:</span>
        {presets.map((p) => (
          <button
            key={p.expr}
            onClick={() => setCron(p.expr)}
            className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 font-semibold text-slate-700 dark:text-slate-300"
          >
            {p.label}
          </button>
        ))}
      </div>

      <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-3">
        <div className="flex items-center gap-3">
          <input
            type="text"
            value={cron}
            onChange={(e) => setCron(e.target.value)}
            placeholder="* * * * *"
            className="flex-1 px-4 py-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 font-mono text-base font-bold text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
          <button
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 px-4 py-3 rounded-xl font-semibold text-xs bg-indigo-600 hover:bg-indigo-700 text-white transition-all shadow-md shadow-indigo-600/20"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-300" /> : <Copy className="w-3.5 h-3.5" />}
            <span>Copy Cron</span>
          </button>
        </div>

        <div className="grid grid-cols-5 text-center text-[11px] font-mono font-bold text-slate-400">
          <div>Minute (0-59)</div>
          <div>Hour (0-23)</div>
          <div>Day (1-31)</div>
          <div>Month (1-12)</div>
          <div>Weekday (0-6)</div>
        </div>
      </div>

      <div className="p-6 rounded-2xl bg-indigo-50/70 dark:bg-indigo-950/40 border border-indigo-200/60 dark:border-indigo-800/40 space-y-2">
        <div className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400 font-bold text-xs uppercase tracking-wider">
          <Sparkles className="w-4 h-4" />
          <span>Human-Readable Schedule</span>
        </div>
        <p className="text-lg font-bold text-slate-900 dark:text-white leading-relaxed">
          {parsed.message}
        </p>
      </div>

      {parsed.nextRuns.length > 0 && (
        <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-3">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500">
            <Calendar className="w-4 h-4 text-indigo-500" />
            <span>Next 5 Upcoming Runs (Local Time)</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
            {parsed.nextRuns.map((run, idx) => (
              <div
                key={idx}
                className="px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 font-mono text-xs text-slate-700 dark:text-slate-300"
              >
                {idx + 1}. {run}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
