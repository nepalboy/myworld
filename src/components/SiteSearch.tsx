import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { latestStories, projects } from '../data/projects';
import './SiteSearch.css';

interface SearchItem {
  title: string;
  description: string;
  url: string;
  category: string;
  date?: string;
  tags: string[];
  icon?: string;
  difficulty?: string;
}

const AI_PRIMERS = [
  'Which mountains has Ravi climbed?',
  'What is MedicSec about?',
  'Tell me about his book The Hope',
  'San Diego soccer stories',
  'His immigration journey',
];

const POPULAR_SEARCHES = [
  'Everest',
  'Kilimanjaro',
  'Black Mountain',
  'MedicSec',
  'immigration',
  'San Diego soccer',
  'Medium hikes',
];

const MAX_RESULTS = 8;

// Live AI search agent (nepalboy/site-agent on Cloudflare Workers).
const AI_ENDPOINT = 'https://site-agent.ravi-dhungel.workers.dev/ask';

interface AiResult { title: string; description: string; url: string; }

function normalize(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

/** Canonical key so the same page listed as a project and a story appears once. */
function dedupeKey(url: string): string {
  return url
    .replace(/^https?:\/\/(www\.)?nepaliboy\.com/i, '')
    .replace(/\/$/, '')
    .toLowerCase();
}


/** Searchable tags from hike difficulty/info, so "medium" finds medium hikes. */
function hikeTags(hikeInfo?: {
  difficulty: string;
  expectedTime: string;
  parking: string;
  distance?: string;
  elevationGain?: string;
}): string[] {
  if (!hikeInfo) return [];
  const d = hikeInfo.difficulty.toLowerCase();
  return [
    d,
    `${d} difficulty`,
    `${d} hike`,
    `${d} hikes`,
    'hike',
    'hikes',
    'hiking',
    'difficulty',
    hikeInfo.expectedTime,
    hikeInfo.parking,
    hikeInfo.distance ?? '',
    hikeInfo.elevationGain ?? '',
  ].filter(Boolean);
}

function buildIndex(): SearchItem[] {
  const byKey = new Map<string, SearchItem>();

  // Stories first: they carry the category and date shown in results.
  for (const story of latestStories) {
    byKey.set(dedupeKey(story.url), {
      title: story.title,
      description: story.description,
      url: story.url,
      category: story.category === 'travel' ? 'Travel' : 'Others',
      date: story.date,
      tags: [story.category, ...hikeTags(story.hikeInfo)],
      difficulty: story.hikeInfo?.difficulty,
    });
  }

  // Then merge project tags/icons in, adding projects that are not stories.
  for (const project of projects) {
    const key = dedupeKey(project.url);
    const existing = byKey.get(key);
    if (existing) {
      existing.tags = [...new Set([...existing.tags, ...project.tags, ...hikeTags((project as { hikeInfo?: Parameters<typeof hikeTags>[0] }).hikeInfo)])];
      existing.difficulty = existing.difficulty ?? (project as { hikeInfo?: { difficulty: string } }).hikeInfo?.difficulty;
      existing.icon = project.icon;
    } else {
      byKey.set(key, {
        title: project.title,
        description: project.description,
        url: project.url,
        category: 'Project',
        tags: [...project.tags, ...hikeTags((project as { hikeInfo?: Parameters<typeof hikeTags>[0] }).hikeInfo)],
        icon: project.icon,
        difficulty: (project as { hikeInfo?: { difficulty: string } }).hikeInfo?.difficulty,
      });
    }
  }

  return [...byKey.values()];
}

const SEARCH_INDEX = buildIndex();

/** True when every character of `needle` appears in order inside `haystack`. */
function isSubsequence(needle: string, haystack: string): boolean {
  let i = 0;
  for (const ch of haystack) {
    if (ch === needle[i]) i += 1;
    if (i === needle.length) return true;
  }
  return needle.length === 0;
}

/** Small typo tolerance: edit distance of at most 1. */
function withinOneEdit(a: string, b: string): boolean {
  if (Math.abs(a.length - b.length) > 1) return false;
  let i = 0;
  let j = 0;
  let edits = 0;
  while (i < a.length && j < b.length) {
    if (a[i] === b[j]) {
      i += 1;
      j += 1;
    } else {
      edits += 1;
      if (edits > 1) return false;
      if (a.length > b.length) i += 1;
      else if (b.length > a.length) j += 1;
      else {
        i += 1;
        j += 1;
      }
    }
  }
  return edits + (a.length - i) + (b.length - j) <= 1;
}

function tokenScore(token: string, item: SearchItem): number {
  const title = normalize(item.title);
  const tags = item.tags.map(normalize);
  const meta = normalize(`${item.category} ${item.date ?? ''}`);
  const description = normalize(item.description);
  const titleWords = title.split(' ');
  const tagWords = tags.flatMap((tag) => tag.split(' '));

  if (title === token) return 120;
  if (titleWords.includes(token)) return 90;
  if (title.startsWith(token)) return 80;
  if (titleWords.some((word) => word.startsWith(token))) return 70;
  if (title.includes(token)) return 60;
  if (tags.some((tag) => tag === token)) return 55;
  if (tagWords.some((word) => word.startsWith(token))) return 45;
  if (meta.split(' ').includes(token)) return 35;
  if (description.includes(token)) return 25;
  // Fuzzy fallbacks: one-typo words, then in-order characters (e.g. "kili").
  if (
    token.length >= 4 &&
    [...titleWords, ...tagWords].some((word) => withinOneEdit(token, word))
  ) {
    return 30;
  }
  if (token.length >= 3 && isSubsequence(token, title.replace(/ /g, ''))) {
    return 15;
  }
  return 0;
}

function search(query: string): SearchItem[] {
  const normalizedQuery = normalize(query);
  if (!normalizedQuery) return [];
  const tokens = normalizedQuery.split(' ');

  return SEARCH_INDEX.map((item) => {
    const scores = tokens.map((token) => tokenScore(token, item));
    // Every word in the query must match somewhere (AND search).
    if (scores.some((score) => score === 0)) return null;
    let score = scores.reduce((sum, value) => sum + value, 0);
    const title = normalize(item.title);
    if (title.includes(normalizedQuery)) score += 50;
    if (normalize(item.description).includes(normalizedQuery)) score += 10;
    return { item, score };
  })
    .filter((entry): entry is { item: SearchItem; score: number } => entry !== null)
    .sort((a, b) => b.score - a.score || a.item.title.localeCompare(b.item.title))
    .slice(0, MAX_RESULTS)
    .map((entry) => entry.item);
}

function isSameTabUrl(url: string): boolean {
  // Internal hash routes and pages on nepaliboy.com stay in this tab;
  // everything else (Blogspot, MedicSec, Amazon, ...) opens in a new tab.
  return (
    url.startsWith('#/') ||
    url.startsWith('/') ||
    /^https?:\/\/(www\.)?nepaliboy\.com(\/|$)/i.test(url)
  );
}

function openResult(item: SearchItem) {
  if (isSameTabUrl(item.url)) {
    window.location.assign(item.url);
  } else {
    window.open(item.url, '_blank', 'noopener,noreferrer');
  }
}

export default function SiteSearch() {
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [aiAnswer, setAiAnswer] = useState('');
  const [aiResults, setAiResults] = useState<AiResult[]>([]);
  const [aiLoading, setAiLoading] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listboxId = useId();

  const results = useMemo(() => search(query), [query]);
  const hasQuery = query.trim().length > 0;
  const showPanel = isOpen;

  useEffect(() => {
    function onPointerDown(event: MouseEvent) {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', onPointerDown);
    return () => document.removeEventListener('mousedown', onPointerDown);
  }, []);

  function handleKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (event.key === 'Escape') {
      setIsOpen(false);
      inputRef.current?.blur();
    } else if (event.key === 'Enter') {
      const target = results[activeIndex] ?? results[0];
      if (target) {
        event.preventDefault();
        openResult(target);
        setIsOpen(false);
      }
    } else if (event.key === 'ArrowDown' && results.length > 0) {
      event.preventDefault();
      setIsOpen(true);
      setActiveIndex((index) => (index + 1) % results.length);
    } else if (event.key === 'ArrowUp' && results.length > 0) {
      event.preventDefault();
      setActiveIndex((index) => (index - 1 + results.length) % results.length);
    }
  }

  function clearSearch() {
    setQuery('');
    setActiveIndex(0);
    setIsOpen(true);
    inputRef.current?.focus();
  }

  async function askAi(primer?: string) {
    const question = (primer ?? query).trim();
    if (primer) setQuery(primer);
    if (!question || aiLoading) return;
    setAiLoading(true);
    setAiAnswer('');
    setAiResults([]);
    try {
      const res = await fetch(AI_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question }),
      });
      const data = await res.json();
      setAiAnswer(data.answer || data.error || 'No answer right now.');
      setAiResults(data.results || []);
    } catch {
      setAiAnswer('The AI search agent is unavailable right now.');
    } finally {
      setAiLoading(false);
    }
  }

  function runPopularSearch(term: string) {
    setQuery(term);
    setActiveIndex(0);
    setIsOpen(true);
    inputRef.current?.focus();
  }

  return (
    <div className="site-search" ref={rootRef}>
      {hasQuery && (
        <button
          type="button"
          className="site-search-clear"
          aria-label="Clear search"
          onClick={clearSearch}
        >
          ×
        </button>
      )}

      <button
        type="button"
        className="site-search-agent-badge"
        onClick={() => { setIsOpen(true); inputRef.current?.focus(); }}
        aria-label="Ask Everest, Ravi's Muse AI agent"
        title="Ask Everest — Ravi's Muse AI agent"
      >
        <img src="/everest-avatar.jpg" alt="" />
        <span>Ask Everest</span>
      </button>
      {showPanel && (
        <div className="site-search-panel">
          {(
            <div className="site-search-ai">
              <div className="site-search-ai-header">
                <img
                  className="site-search-ai-avatar"
                  src="/everest-avatar.jpg"
                  alt="Everest, Ravi's Muse AI agent"
                />
                <div>
                  <div className="site-search-ai-title">Ask Everest</div>
                  <div className="site-search-ai-subtitle">
                    Ravi's Muse AI agent · answers from this site's content
                  </div>
                </div>
              </div>
      <input
        ref={inputRef}
        className="site-search-input site-search-panel-input"
        type="search"
        value={query}
        placeholder="Ask Everest…"
        aria-label="Search Nepaliboy.com"
        role="combobox"
        aria-expanded={showPanel}
        aria-controls={listboxId}
        aria-activedescendant={
          showPanel && results[activeIndex]
            ? `${listboxId}-option-${activeIndex}`
            : undefined
        }
        autoComplete="off"
        onChange={(event) => {
          setQuery(event.target.value);
          setAiAnswer('');
          setAiResults([]);
          setActiveIndex(0);
          setIsOpen(true);
        }}
        onFocus={() => setIsOpen(true)}
        onKeyDown={handleKeyDown}
      />
              <div className="site-search-chips">
                {AI_PRIMERS.map((primer) => (
                  <button
                    key={primer}
                    type="button"
                    className="site-search-chip"
                    onClick={() => askAi(primer)}
                    disabled={aiLoading}
                  >
                    {primer}
                  </button>
                ))}
              </div>
              <button
                type="button"
                className="site-search-ai-button"
                onClick={() => askAi()}
                disabled={aiLoading || !hasQuery}
              >
                {aiLoading ? 'Asking Everest…' : hasQuery ? `Ask AI: “${query.trim()}”` : 'Type a question, then Ask AI'}
              </button>
              {aiAnswer && <p className="site-search-ai-answer">{aiAnswer}</p>}
              {aiResults.length > 0 && (
                <ul className="site-search-results">
                  {aiResults.map((item) => (
                    <li key={item.url}>
                      <a
                        className="site-search-result"
                        href={item.url}
                        onClick={() => setIsOpen(false)}
                        {...(isSameTabUrl(item.url)
                          ? {}
                          : { target: '_blank', rel: 'noopener noreferrer' })}
                      >
                        <span className="site-search-result-title">{item.title}</span>
                        <span className="site-search-result-description">
                          {item.description}
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
          {hasQuery && results.length > 0 && (
            <ul className="site-search-results" role="listbox" id={listboxId}>
              {results.map((item, index) => {
                const sameTab = isSameTabUrl(item.url);
                return (
                  <li key={item.url} role="presentation">
                    <a
                      id={`${listboxId}-option-${index}`}
                      role="option"
                      aria-selected={index === activeIndex}
                      className={`site-search-result${index === activeIndex ? ' is-active' : ''}`}
                      href={item.url}
                      {...(sameTab
                        ? {}
                        : { target: '_blank', rel: 'noopener noreferrer' })}
                      onMouseEnter={() => setActiveIndex(index)}
                      onClick={() => setIsOpen(false)}
                    >
                      <span className="site-search-result-title">
                        {item.icon ? `${item.icon} ` : ''}
                        {item.title}
                      </span>
                      <span className="site-search-result-meta">
                        {item.category}
                        {item.difficulty ? ` · ${item.difficulty} difficulty` : ''}
                        {item.date ? ` · ${item.date}` : ''}
                      </span>
                      <span className="site-search-result-description">
                        {item.description}
                      </span>
                    </a>
                  </li>
                );
              })}
            </ul>
          )}

          {hasQuery && results.length === 0 && (
            <div className="site-search-empty">
              <p>
                No results for “{query.trim()}”. Try one of these:
              </p>
              <PopularSearches onPick={runPopularSearch} />
            </div>
          )}

          {!hasQuery && (
            <div className="site-search-empty">
              <p>Popular searches</p>
              <PopularSearches onPick={runPopularSearch} />
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function PopularSearches({ onPick }: { onPick: (term: string) => void }) {
  return (
    <div className="site-search-chips">
      {POPULAR_SEARCHES.map((term) => (
        <button
          key={term}
          type="button"
          className="site-search-chip"
          onClick={() => onPick(term)}
        >
          {term}
        </button>
      ))}
    </div>
  );
}
