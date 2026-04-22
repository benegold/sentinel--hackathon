import React, { useState, useRef, useEffect } from 'react';
import TerminalLine from '../components/terminal/TerminalLine';
import { useSidebar } from '../context/SidebarContext';

const TerminalPage = () => {
  const { isExpanded } = useSidebar();
  const leftMargin = isExpanded ? '16rem' : '5rem';
  const [history, setHistory] = useState([
    { type: 'system', text: 'SENTINEL_SHELL v2.0.4-BETA' },
    { type: 'system', text: 'Connected to SENTINEL_HUB | Node_ID: 0xFF12' },
    { type: 'system', text: 'Type "help" for available commands.' },
    { type: 'system', text: '---' },
  ]);
  const [input, setInput] = useState('');
  const [commandHistory, setCommandHistory] = useState([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const inputRef = useRef(null);
  const containerRef = useRef(null);

  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight;
    }
  }, [history]);

  // Focus input on mount and when clicking anywhere in the terminal
  useEffect(() => {
    inputRef.current?.focus();
    const handleClick = () => inputRef.current?.focus();
    document.addEventListener('click', handleClick);
    return () => document.removeEventListener('click', handleClick);
  }, []);

  const processCommand = (cmd) => {
    const trimmed = cmd.trim().toLowerCase();
    const args = trimmed.split(/\s+/);
    const command = args[0];

    setCommandHistory((prev) => [cmd, ...prev.slice(0, 49)]);
    setHistoryIndex(-1);

    // Handle commands
    switch (command) {
      case 'help':
        addOutput('system', 'Available commands:');
        addOutput('system', '  help                 - Show this help');
        addOutput('system', '  clear                - Clear terminal screen');
        addOutput('system', '  nodes                - List all monitored nodes');
        addOutput('system', '  status [node]        - Show system or node status');
        addOutput('system', '  scan [node]          - Initiate diagnostic scan');
        addOutput('system', '  uptime               - Show system uptime');
        addOutput('system', '  telemetry            - Show live metrics');
        addOutput('system', '  archive [limit]      - Show recent anomaly logs');
        addOutput('system', '  exit                 - Logout from terminal');
        break;

      case 'clear':
        setHistory([]);
        break;

      case 'nodes':
        addOutput('system', '┌─────────────────┬──────────────┬────────────┐');
        addOutput('system', '│ NODE NAME       │ HEALTH       │ ANOMALIES  │');
        addOutput('system', '├─────────────────┼──────────────┼────────────┤');
        addOutput('system', '│ ALPHA-CORE-01   │ CRITICAL     │ 12         │');
        addOutput('system', '│ DELTA-PROC-77   │ STABLE       │ 0          │');
        addOutput('system', '│ SIGMA-GATE-09   │ WARNING      │ 2          │');
        addOutput('system', '│ EPSILON-VOID-X  │ SYNCING      │ 0          │');
        addOutput('system', '│ ZETA-LINK-55    │ STABLE       │ 0          │');
        addOutput('system', '└─────────────────┴──────────────┴────────────┘');
        addOutput('system', 'Total nodes: 1,402 | Critical: 1 | Warning: 1');
        break;

      case 'status':
        if (args[1]) {
          addOutput('system', `Fetching status for node "${args[1]}"...`);
          addOutput('system', `Node: ${args[1].toUpperCase()}`);
          addOutput('system', 'Health: UNKNOWN (node not found in registry)');
        } else {
          addOutput('system', 'System Status:');
          addOutput('system', '  Uptime: 99.9%');
          addOutput('system', '  Active sessions: 847');
          addOutput('system', '  Pending anomalies: 03');
          addOutput('system', '  Last full scan: 2024-05-20 14:22:11 UTC');
        }
        break;

      case 'scan':
        addOutput('system', 'Initiating diagnostic scan...');
        setTimeout(() => {
          addOutput('system', 'Scan completed. Results:');
          addOutput('system', '  ✓ Connectivity: PASS');
          addOutput('system', '  ✗ Freshness Latency: FAIL (stale > 2h)');
          addOutput('system', '  ⚠ Cardinality Match: WARN (78%)');
          addOutput('system', '  ✓ Schema Integrity: PASS');
        }, 500);
        break;

      case 'uptime':
        addOutput('system', 'System Uptime: 99.9%');
        addOutput('system', 'Last restart: 2024-05-01 00:00:00 UTC');
        addOutput('system', 'Time since boot: 19d 14h 22m');
        break;

      case 'telemetry':
        addOutput('system', 'Live Telemetry Snapshot:');
        addOutput('system', '  Throughput: 1.84 GB/s');
        addOutput('system', '  Avg Latency: 72 ms');
        addOutput('system', '  Error Rate: 0.03%');
        addOutput('system', '  Active streams: 1,402');
        break;

      case 'archive': {
        const limit = args[1] ? parseInt(args[1]) : 5;
        addOutput('system', `Last ${limit} anomaly events:`);
        addOutput('system', '  [14:22:01] CRITICAL: Unauthorized packet injection (ALPHA-CORE-01)');
        addOutput('system', '  [14:18:45] INFO: AUTH_HANDSHAKE successful (USER_ID_0xFF12)');
        addOutput('system', '  [14:15:10] CRITICAL: Unexpected shutdown (SYS_KERNEL_7)');
        addOutput('system', '  [14:02:11] INFO: DNS_QUERIES_SYNC completed (GATEWAY_NORTH)');
        addOutput('system', '  [13:55:00] WARNING: Capacity threshold 85% (STORAGE_UNIT_D)');
        break;
      }

      case 'exit':
        addOutput('system', 'Terminating session...');
        setTimeout(() => {
          localStorage.removeItem('auth');
          window.location.href = '/login';
        }, 500);
        break;

      case '':
        // ignore empty command
        break;

      default:
        addOutput('error', `Command not found: ${cmd}. Type "help" for available commands.`);
    }
  };

  const addOutput = (type, text) => {
    setHistory((prev) => [...prev, { type, text }]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    // Add user input to history
    setHistory((prev) => [...prev, { type: 'input', text: `> ${input}` }]);
    processCommand(input);
    setInput('');
  };

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      const newIndex = historyIndex + 1;
      if (newIndex < commandHistory.length) {
        setHistoryIndex(newIndex);
        setInput(commandHistory[newIndex]);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex > 0) {
        const newIndex = historyIndex - 1;
        setHistoryIndex(newIndex);
        setInput(commandHistory[newIndex]);
      } else if (historyIndex === 0) {
        setHistoryIndex(-1);
        setInput('');
      }
    }
  };

  return (
    <>
      <header
        className="fixed top-0 right-0 h-16 bg-[#050505]/40 backdrop-blur-md border-b border-cyan-500/10 flex items-center justify-between px-8 z-40 transition-all duration-300"
        style={{ left: leftMargin }}
      >
        <div className="flex items-center gap-8">
          <span className="hidden md:block font-black italic text-cyan-400 font-mono tracking-tighter text-sm">
            SENTINEL_HUB
          </span>
          <nav className="flex items-center gap-6 font-mono text-[11px]">
            <span className="text-cyan-400 border-b-2 border-cyan-400 pb-1">Terminal</span>
          </nav>
        </div>
        <div className="flex items-center gap-6">
          <div className="text-[10px] font-mono text-cyan-400/60 flex items-center gap-2">
            <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
            SYSTEM_UPTIME: 99.9%
          </div>
          <div className="flex items-center gap-4">
            <span className="material-symbols-outlined text-cyan-400 text-lg cursor-pointer">notifications_active</span>
            <span className="material-symbols-outlined text-slate-400 text-lg cursor-pointer">dns</span>
          </div>
          <div className="flex items-center gap-3 pl-4 border-l border-cyan-500/10">
            <div className="text-right">
              <p className="text-[10px] font-mono text-cyan-400">0xFF12</p>
              <p className="text-[8px] text-slate-500">ADMIN_LEVEL_4</p>
            </div>
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDU60fVMJkztZBc4VzjiCwYMiBR9MAOsSll2oVNfhlJAw6ovaF3wKljEFlF0SJCzOFany0pVwM-Tfa6ZdOkcZxhWH89TOjp3vIIfEmuZzjxQD75U1nX69w_YLgeDQJ_Dg9d5NeAr7IeDx5IXrzyYNaUPi9GGmjiHvmSrrwXkg5aA-3iDASJLo1fQetD-o8pKxn0E1K2ziKHSS3W15JdIbIK7dO39ooOCVViLGKoSElfd5DyPQmrPmmixAK65GL4akFjCO9Ms_ZZbzg"
              alt="User"
              className="w-8 h-8 grayscale contrast-125 border border-cyan-500/30"
            />
          </div>
        </div>
      </header>

      <main className="pt-24 px-8 pb-12" style={{ marginLeft: leftMargin }}>
        <div className="mb-8">
          <h1 className="text-4xl font-headline font-bold italic tracking-[0.1em] text-gradient-cyan uppercase">
            TERMINAL
          </h1>
          <p className="font-mono text-cyan-400 mt-2 tracking-[0.2em] text-sm opacity-80 uppercase">
            SENTINEL_SHELL // COMMAND LINE INTERFACE
          </p>
        </div>

        <div className="glass-panel overflow-hidden">
          {/* Terminal Output Area */}
          <div
            ref={containerRef}
            className="h-[60vh] overflow-y-auto p-6 font-mono text-sm space-y-1 bg-[#050505]/80"
          >
            {history.map((entry, idx) => (
              <TerminalLine key={idx} type={entry.type} text={entry.text} />
            ))}
          </div>

          {/* Input Line */}
          <form onSubmit={handleSubmit} className="border-t border-cyan-500/20 p-4 flex items-center gap-3 bg-[#050505]/40">
            <span className="text-cyan-400 font-mono text-sm">$</span>
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              className="flex-1 bg-transparent border-none outline-none text-cyan-100 font-mono text-sm focus:ring-0 placeholder:text-slate-600"
              placeholder="Enter command..."
              autoFocus
            />
            <button type="submit" className="text-cyan-400 hover:text-cyan-300 transition-colors">
              <span className="material-symbols-outlined text-sm">arrow_forward</span>
            </button>
          </form>
        </div>

        <div className="mt-4 text-[10px] font-mono text-slate-500 text-center">
          Type 'help' for available commands. Use ↑/↓ to navigate command history.
        </div>
      </main>
    </>
  );
};

export default TerminalPage;