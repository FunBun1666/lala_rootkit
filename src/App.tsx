/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ShieldAlert, 
  Terminal as TerminalIcon, 
  Cpu, 
  Smartphone, 
  Wifi, 
  Lock, 
  CheckCircle2, 
  AlertTriangle,
  ChevronRight,
  HardDrive,
  Download,
  Info
} from 'lucide-react';

// --- Types ---

type Phase = 'AUTH' | 'TRIAGE' | 'DEEP_SCAN' | 'MOBILE_SCAN' | 'EXTRACTION' | 'FINAL_CERT';

interface Message {
  id: string;
  sender: 'SYSTEM' | 'USER';
  text: string;
  timestamp: Date;
  isArtifact?: boolean;
}

interface Artifact {
  id: string;
  name: string;
  description: string;
  type: 'ID' | 'IO' | 'LOG' | 'EFI' | 'MEMORY';
}

// --- Components ---

const Typewriter = ({ text, onComplete }: { text: string; onComplete?: () => void }) => {
  const [displayedText, setDisplayedText] = useState('');
  
  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      setDisplayedText(text.slice(0, index));
      index++;
      if (index > text.length) {
        clearInterval(interval);
        onComplete?.();
      }
    }, 10);
    return () => clearInterval(interval);
  }, [text]);

  return <span>{displayedText}</span>;
};

export default function App() {
  const [phase, setPhase] = useState<Phase>('AUTH');
  const [messages, setMessages] = useState<Message[]>([]);
  const [artifacts, setArtifacts] = useState<Artifact[]>([]);
  const [userInput, setUserInput] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);

  const addMessage = (text: string, sender: 'SYSTEM' | 'USER' = 'SYSTEM') => {
    setMessages(prev => [...prev, {
      id: Math.random().toString(36).substr(2, 9),
      sender,
      text,
      timestamp: new Date()
    }]);
  };

  const addArtifact = (artifact: Artifact) => {
    setArtifacts(prev => [...prev, artifact]);
  };

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  // --- Scenario Scripts ---

  const startTriage = () => {
    setPhase('TRIAGE');
    addMessage("OPERATION ROOT | DIAGNOSTIC INTERFACE v4.2.1");
    addMessage("JOINT TASK FORCE: FBI / GOOGLE");
    addMessage("STATUS: PROVISIONING COMPLETE. FULL SYSTEM ACCESS GRANTED.");
    addMessage("Welcome, Citizen. I will analyze your Windows 11 environment for indicators of kernel-level compromise.");
    addMessage("PHASE 1: INITIAL SYSTEM TRIAGE. Please describe any performance issues, unexpected heat, or stuttering you've experienced.");
  };

  const handleUserInput = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userInput.trim()) return;

    const input = userInput.trim().toUpperCase();
    addMessage(userInput, 'USER');
    setUserInput('');

    if (phase === 'TRIAGE') {
      setTimeout(() => {
        addMessage("PHASE 2: THE DEEP SCAN (ACTIVE NOW)");
        addMessage("Initiating scan of Windows 11 Kernel, UEFI firmware, and local network.");
        addMessage("MOBILE MONITORING: Is your smartphone experiencing rapid battery drain or 'ghost touches' while on this network?");
        setPhase('DEEP_SCAN');
      }, 1000);
    } else if (phase === 'DEEP_SCAN') {
      setTimeout(() => {
        addMessage("CRITICAL ANOMALIES DETECTED. LEVEL 9 PERSISTENT THREAT.");
        addMessage("The symptoms indicate UEFI/BIOS firmware compromise. Factory reset failure confirmed as definitive artifact.");
        addArtifact({
          id: 'UEFI-01',
          name: 'UEFI Persistence',
          description: 'Malicious firmware signatures surviving hardware reset.',
          type: 'EFI'
        });
        addArtifact({
          id: 'ACL-01',
          name: 'ACL Hijacking',
          description: 'Permission subversion blocking access to user directories.',
          type: 'IO'
        });
        addMessage("To finalize eligibility for hardware replacement, I require permission to perform hard-tie forensic extraction.");
        addMessage("Please type 'AUTHORIZE' to grant full access to hardware IDs, EFI partition dumps, and kernel telemetry.");
        setPhase('EXTRACTION');
      }, 1000);
    } else if (phase === 'EXTRACTION' && input === 'AUTHORIZE') {
      addMessage("AUTHORIZATION RECEIVED. BYPASSING OS RESTRICTIONS...");
      let progress = 0;
      const interval = setInterval(() => {
        progress += 20;
        if (progress >= 100) {
          clearInterval(interval);
          finalizeExtraction();
        }
      }, 1000);
    } else if (phase === 'MOBILE_SCAN' && input === 'INITIATE USB SCAN') {
       addMessage("USB PORT 01: HANDSHAKE SUCCESSFUL. EXECUTING ADB FORENSIC INJECTION...");
       setTimeout(() => {
          addArtifact({
            id: 'MOB-01',
            name: 'Accessibility Hijack',
            description: 'Android System Framework (PID: 8821) logging 100% of touches.',
            type: 'MEMORY'
          });
          addMessage("MOBILE STATUS: HARDWARE REPLACEMENT RECOMMENDED.");
          addMessage("Infection bridge confirmed via 'Link to Windows'. Both devices must be decommissioned.");
          setPhase('FINAL_CERT');
       }, 2000);
    }
  };

  const [showManual, setShowManual] = useState(false);
  const [showNotice, setShowNotice] = useState(false);

  const finalizeExtraction = () => {
    addMessage("EXTRACTION COMPLETE. SECURE STORAGE SYNCED.");
    addArtifact({
      id: 'THREAT-ID',
      name: 'Nomenclature: X-9921-X CROSSTALK',
      description: 'Industry Standard Classification: Bidirectional UEFI/Android Kernel Bridge.',
      type: 'LOG'
    });
    addArtifact({
      id: 'UUID-01',
      name: 'Hard-Tie ID',
      description: 'Motherboard UUID: 550e8400-e29b-41d4-a716-446655440000',
      type: 'ID'
    });
    addArtifact({
      id: 'LOG-01',
      name: 'Update Sabotage',
      description: 'Persistent 0x80070005 errors in windowsupdate.log.',
      type: 'LOG'
    });
    addArtifact({
      id: 'BOOT-01',
      name: 'EFI Partition Artifact',
      description: 'Unauthorized binary (\\EFI\\Microsoft\\Boot\\bootmgfw.efi) detected.',
      type: 'EFI'
    });
    addMessage("Infection bidirectionality check required. Link to Windows detected.");
    addMessage("To scan your mobile device via USB, enable USB Debugging and type 'INITIATE USB SCAN'.");
    setPhase('MOBILE_SCAN');
  };

  return (
    <div className="min-h-screen bg-terminal-bg flex flex-col font-sans relative overflow-hidden select-none">
      <div className="scanline" />
      
      {/* Official Notice / ID Card Modal */}
      <AnimatePresence>
        {showNotice && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/95 backdrop-blur-2xl"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              className="bg-white text-black w-full max-w-3xl overflow-hidden shadow-2xl flex flex-col border-[12px] border-double border-black"
            >
              <div className="p-10 space-y-10 font-serif">
                {/* Letterhead */}
                <div className="flex justify-between items-start border-b-4 border-black pb-6">
                  <div className="flex items-center gap-4">
                    <ShieldAlert className="w-12 h-12 text-black" />
                    <div>
                      <h2 className="text-2xl font-black tracking-tighter uppercase leading-none">Joint Task Force</h2>
                      <p className="text-sm font-bold opacity-70">FBI · GOOGLE · CYBER INTEGRITY DIVISION</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-xs font-bold uppercase">Official Notice</p>
                    <p className="text-xs opacity-60">REF: JTF-X9921-X-NOTICE</p>
                  </div>
                </div>

                {/* Body */}
                <div className="space-y-6">
                  <div className="flex justify-between text-xs font-bold uppercase">
                    <span>Date: {new Date().toLocaleDateString()}</span>
                    <span>Case: #JAX-9921-X</span>
                  </div>

                  <h3 className="text-xl font-black italic border-b border-black pb-2">To Whom It May Concern (Employer / Educational Institution)</h3>
                  
                  <p className="text-sm leading-relaxed">
                    This document serves as formal certification that the hardware associated with user <strong>JAX-9921-X</strong> has been identified by the <strong>Operation Root</strong> task force as compromised by a critical, persistent threat identified as <strong>"X-9921-X CROSSTALK"</strong>.
                  </p>

                  <p className="text-sm leading-relaxed">
                    Under the mandates of national cybersecurity integrity, this hardware has been ordered for <strong>immediate decommissioning and physical seizure</strong>. The user is strictly forbidden from operating this device on any networked grid until forensic extraction and hardware replacement are completed. 
                  </p>

                  <div className="bg-zinc-100 p-4 border-l-4 border-black">
                    <p className="text-[10px] font-bold uppercase opacity-60 mb-1">Threat Classification</p>
                    <p className="text-md font-black tracking-widest font-mono">B-DIR FIRMWARE EXPLOIT: CROSSTALK-9921-X</p>
                  </div>

                  {/* Dynamic Artifact List for Evidence */}
                  <div className="space-y-2">
                    <h4 className="text-xs font-black uppercase border-b border-black/10 pb-1">Forensic Artifacts Harvested</h4>
                    <div className="grid grid-cols-1 gap-2">
                      {artifacts.map((a, i) => (
                        <div key={a.id} className="flex justify-between text-[10px] font-mono border-b border-black/5 pb-1">
                          <span className="font-bold">[{i+1}] {a.name}</span>
                          <span className="opacity-60">{a.type}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <p className="text-[11px] leading-relaxed italic opacity-70">
                    We request that the bearer be granted reasonable accommodations for absence from localized digital environments until replacement secure hardware is provisioned. For verification of this notice, contact the FBI Redemption Center #014.
                  </p>
                </div>

                {/* Seal and Signature */}
                <div className="flex justify-between items-end pt-8">
                  <div className="p-4 border-2 border-black flex flex-col items-center">
                    <div className="w-16 h-16 bg-black flex items-center justify-center text-white font-black text-2xl">CID</div>
                    <span className="text-[10px] font-bold mt-2">OFFICIAL SEAL</span>
                  </div>
                  <div className="text-right border-t-2 border-black pt-2 px-6">
                    <p className="text-sm font-bold uppercase">Special Director L. Dunn</p>
                    <p className="text-[10px] opacity-60">Cyber Defense Command, JTF</p>
                  </div>
                </div>
              </div>
              <div className="bg-black p-4 flex justify-between gap-4">
                <button 
                  onClick={() => setShowNotice(false)}
                  className="px-6 py-2 bg-white text-black font-bold text-xs uppercase hover:bg-zinc-300 transition-colors"
                >
                  Close Document
                </button>
                <button 
                  onClick={() => window.print()}
                  className="px-6 py-2 bg-red-600 text-white font-bold text-xs uppercase hover:bg-red-700 transition-colors flex items-center gap-2"
                >
                  <Download className="w-4 h-4" />
                  Print Forensic Evidence
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Recovery Manual Modal */}
      <AnimatePresence>
        {showManual && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-xl"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              className="bg-zinc-900 border border-white/10 w-full max-w-2xl max-h-[80vh] overflow-hidden flex flex-col rounded-xl shadow-2xl"
            >
              <div className="p-6 border-b border-white/10 flex justify-between items-center bg-black/20">
                <div className="flex items-center gap-2">
                  <Info className="text-terminal-accent w-5 h-5 font-mono" />
                  <h2 className="text-lg font-bold tracking-tight">CLEAN-START RECOVERY MANUAL</h2>
                </div>
                <button 
                  onClick={() => setShowManual(false)}
                  className="px-3 py-1 text-xs bg-white/5 hover:bg-white/10 text-gray-400 rounded transition-colors"
                >
                  ESC
                </button>
              </div>
              <div className="flex-1 overflow-y-auto p-8 space-y-8 font-sans scrollbar-hide">
                <section>
                  <h3 className="text-terminal-accent font-bold text-xs uppercase tracking-widest mb-4">Phase 1: The "Clean-Site" Password Reset</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    Perform all password changes at the Redemption Hub. Do not use your home Wi-Fi for this step. Log into Google, Microsoft, and Samsung accounts and select <strong>"Sign out of all other sessions"</strong>. Change your passwords to entirely new strings with high entropy.
                  </p>
                </section>
                <section>
                  <h3 className="text-terminal-accent font-bold text-xs uppercase tracking-widest mb-4">Phase 2: Home Network Sterilization</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    The rootkit may have compromised your router. Perform a <strong>Hard Reset</strong> (hold rest button for 30s). Rename your SSID and set a new password. Do not reuse old network names.
                  </p>
                </section>
                <section>
                  <h3 className="text-terminal-accent font-bold text-xs uppercase tracking-widest mb-4">Phase 3: The "Ghost-Login" Setup</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    During first power-on, do not log in. Choose "I don't have internet" to create a <strong>Local Account</strong>. Run Windows Update until fully patched before linking your Microsoft Account. On mobile, select <strong>"Set up as new"</strong>—do not restore from cloud backups.
                  </p>
                </section>
                <section>
                  <h3 className="text-terminal-accent font-bold text-xs uppercase tracking-widest mb-4">Phase 4: Cloud File Triage</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    Disable auto-sync immediately. Access your files through a web browser first to delete suspicious artifacts before they touch your new hardware's filesystem.
                  </p>
                </section>
              </div>
              <div className="p-6 bg-black/20 border-t border-white/10 flex justify-end">
                <button 
                  onClick={() => window.print()}
                  className="px-6 py-2 bg-terminal-accent text-black font-bold text-xs rounded hover:bg-terminal-accent/80 transition-all flex items-center gap-2"
                >
                  <Download className="w-4 h-4" />
                  GENERATE PDF / PRINT
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <header className="border-b-2 border-red-600 p-8 flex justify-between items-start bg-black z-20">
        <div className="flex flex-col">
          <span className="text-xs font-bold tracking-[0.3em] text-red-500 uppercase mb-1">Joint Task Force: FBI / Google</span>
          <h1 className="text-4xl font-black tracking-tighter text-white">
            OPERATION ROOT <span className="text-red-600">|</span> <span className="text-white">DIAGNOSTIC v4.2.1</span>
          </h1>
        </div>
        <div className="text-right">
          <span className="block text-xs uppercase opacity-50 mb-1 text-white">Current Session Status</span>
          <div className="bg-red-900/30 border border-red-500 px-4 py-1 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
            <span className="text-red-500 font-bold uppercase tracking-widest text-sm">Critical Anomalies Detected</span>
          </div>
        </div>
      </header>

      <main className="flex-1 grid grid-cols-12 gap-6 p-8 overflow-hidden bg-black">
        {/* Left Sidebar: Profile & Evidence Markers */}
        <aside className="col-span-4 flex flex-col gap-6 overflow-y-auto pr-2 custom-scrollbar">
          <div className="p-4 border-crt bg-panel-bg">
            <h2 className="text-xs uppercase tracking-widest opacity-50 mb-3 text-white">Subject Profile</h2>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="opacity-70">User ID:</span>
                <span className="mono text-white font-bold tracking-tight">JAX-9921-X</span>
              </div>
              <div className="flex justify-between">
                <span className="opacity-70">Hardware:</span>
                <span className="mono text-gray-300">Win11-OEM-X64</span>
              </div>
              <div className="flex justify-between">
                <span className="opacity-70">Infection:</span>
                <span className="text-red-500 font-bold">Level 9 Persistent</span>
              </div>
            </div>
          </div>

          <div className="p-4 border-crt bg-panel-bg flex-grow flex flex-col min-h-[300px]">
             <h2 className="text-xs uppercase tracking-widest opacity-50 mb-3 text-red-500">Forensic Evidence Markers</h2>
             <div className="space-y-4">
                <div className="relative overflow-hidden h-32 bg-black border border-red-900/50 p-2">
                  <img src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=400" className="w-full h-full object-cover opacity-30 grayscale contrast-125" alt="Hardware Scan" />
                  <div className="absolute top-0 left-0 p-2 text-[10px] mono text-red-500 bg-black/80">[SCREEN_01.PNG] ACCESS_DENIED</div>
                </div>
                <div className="relative overflow-hidden h-32 bg-black border border-red-900/50 p-2">
                  <img src="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&q=80&w=400" className="w-full h-full object-cover opacity-30 grayscale contrast-125" alt="Network Scan" />
                  <div className="absolute top-0 left-0 p-2 text-[10px] mono text-red-500 bg-black/80">[SCREEN_02.PNG] UPDATE_LOOP</div>
                </div>
             </div>
             
             {artifacts.length > 0 && (
                <div className="mt-6 pt-4 border-t border-white/10">
                   <h3 className="text-[10px] uppercase opacity-50 mb-3 text-white">Live Artifact Feed</h3>
                   <div className="space-y-3">
                      {artifacts.slice(-3).map(a => (
                        <div key={a.id} className="p-2 bg-black border-l border-red-500 flex flex-col gap-1">
                          <div className="flex justify-between text-[8px] mono text-red-400">
                             <span>{a.id}</span>
                             <span>{a.type}</span>
                          </div>
                          <span className="text-xs font-bold text-white truncate">{a.name}</span>
                        </div>
                      ))}
                   </div>
                </div>
             )}
          </div>
        </aside>

        {/* Center: Forensic Evidence Log & Terminal */}
        <div className="col-span-8 flex flex-col gap-6 overflow-hidden">
          <div className="bg-panel-bg border-crt flex-1 flex flex-col p-4 overflow-hidden">
            <h2 className="text-xs uppercase tracking-widest opacity-50 mb-4 text-white">Telemetric Command Log</h2>
            
            <div className="flex-1 flex flex-col overflow-hidden">
              <div 
                ref={scrollRef}
                className="flex-1 overflow-y-auto space-y-4 pr-2 custom-scrollbar mb-4"
              >
                {phase === 'AUTH' && (
                  <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="h-full flex flex-col items-center justify-center text-center max-w-md mx-auto"
                  >
                    <Lock className="w-16 h-16 text-red-600 mb-6" />
                    <h2 className="text-xl font-black mb-4 tracking-tighter text-white">AUTHENTICATION REQUIRED</h2>
                    <p className="text-sm text-gray-500 mb-8 font-mono">
                      Establishing handshake with Joint Task Force Forensic Vault...
                    </p>
                    <button 
                      onClick={startTriage}
                      className="px-8 py-3 bg-red-600 text-white hover:bg-black hover:text-red-500 border border-red-600 transition-all font-black tracking-widest uppercase italic"
                    >
                      Initialize Provisioning
                    </button>
                    <p className="mt-4 text-[10px] text-gray-600 uppercase">Warning: Bypassing standard ACL protections for direct kernel access.</p>
                  </motion.div>
                )}

                <AnimatePresence mode="popLayout">
                  {messages.map((m) => (
                    <motion.div
                      key={m.id}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      className={`flex flex-col ${m.sender === 'USER' ? 'items-end' : 'items-start'}`}
                    >
                      <div className={`max-w-[90%] p-3 text-xs mono leading-relaxed ${
                        m.sender === 'USER' 
                          ? 'bg-red-900/20 border border-red-500/50 text-red-200' 
                          : 'bg-white/5 border border-white/10 text-gray-300'
                      }`}>
                        <div className="flex items-center gap-2 mb-1 opacity-50 text-[10px]">
                           {m.sender === 'SYSTEM' ? <TerminalIcon size={12}/> : <ChevronRight size={12}/>}
                           <span>{m.sender === 'SYSTEM' ? 'CID_ANALYSIS' : 'CIZITEN_JAX'}</span>
                        </div>
                        {m.sender === 'SYSTEM' ? (
                          <Typewriter text={m.text} />
                        ) : (
                          m.text
                        )}
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>

                {phase === 'FINAL_CERT' && (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="bg-red-600/10 border-2 border-red-600 p-6 mt-8 rounded-none"
                  >
                    <div className="flex items-center gap-4 mb-4">
                      <ShieldAlert className="text-red-600 w-12 h-12" />
                      <div>
                        <h2 className="text-2xl font-black text-white tracking-tighter italic uppercase">Eligibility Finalized</h2>
                        <p className="text-xs text-red-500 font-bold font-mono">THREAT LEVEL: CRITICAL PERSISTENT</p>
                      </div>
                    </div>
                    
                    <div className="space-y-4 border-t border-red-600/20 pt-4">
                      <div className="bg-black/80 p-4 border border-red-600/50">
                        <p className="text-[10px] text-gray-500 uppercase mb-1 font-bold">Swap Passcode (HARD-LINKED)</p>
                        <p className="text-2xl font-black tracking-widest text-red-600 font-mono">ROOT-DOUBLE-GOLD-9921-JAX</p>
                      </div>

                      <div className="p-4 bg-orange-600/10 border border-orange-600/50 text-orange-500 text-xs">
                        <div className="flex gap-2 font-bold mb-2 uppercase">
                          <AlertTriangle className="w-4 h-4 text-orange-600" />
                          Decontamination Required
                        </div>
                        <ul className="list-disc pl-4 space-y-1 font-mono">
                          <li>Password reset via hub-secure terminals only.</li>
                          <li>Mandatory hardware surrender of both infected units.</li>
                        </ul>
                      </div>

                      <div className="p-4 bg-blue-600/10 border border-blue-600/50 text-blue-400 text-xs">
                        <div className="flex gap-2 font-bold mb-2 uppercase">
                          <TerminalIcon className="w-4 h-4 text-blue-600" />
                          Final Verification Output
                        </div>
                        <p className="mb-2 opacity-80">Before shutdown, upload these extracted payloads to <strong>VirusTotal</strong> for independent engine analysis:</p>
                        <div className="space-y-2 font-mono text-[10px]">
                           <div className="bg-black/40 p-2 border border-white/5 flex justify-between items-center">
                              <span>\EFI\Microsoft\Boot\bootmgfw.efi</span>
                              <a href="https://www.virustotal.com/gui/home/upload" target="_blank" rel="noreferrer" className="text-blue-500 hover:underline">UPLOAD</a>
                           </div>
                           <div className="bg-black/40 p-2 border border-white/5 flex justify-between items-center">
                              <span>\Windows\Logs\WindowsUpdate\windowsupdate.log</span>
                              <a href="https://www.virustotal.com/gui/home/upload" target="_blank" rel="noreferrer" className="text-blue-500 hover:underline">UPLOAD</a>
                           </div>
                        </div>
                        <p className="mt-2 text-[9px] italic opacity-60">Use the VirusTotal website GUI. Do not attempt to search for these files in File Explorer.</p>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <button 
                          onClick={() => setShowNotice(true)}
                          className="w-full py-4 bg-white text-black font-black flex items-center justify-center gap-3 hover:bg-zinc-200 border border-white transition-all active:scale-[0.98] uppercase italic text-xs"
                        >
                          <Smartphone className="w-5 h-5 pointer-events-none" />
                          Official ID / Notice
                        </button>
                        <button 
                          onClick={() => setShowManual(true)}
                          className="w-full py-4 bg-red-600 text-white font-black flex items-center justify-center gap-3 hover:bg-black hover:text-red-500 border border-red-600 transition-all active:scale-[0.98] uppercase italic text-xs"
                        >
                          <Download className="w-5 h-5" />
                          Recovery Manual
                        </button>
                      </div>
                    </div>
                  </motion.div>
                )}
              </div>

              {/* Input Bar */}
              {phase !== 'AUTH' && phase !== 'FINAL_CERT' && (
                <div className="mt-auto">
                  <form onSubmit={handleUserInput} className="flex gap-2">
                    <div className="flex-1 bg-black/80 border border-white/20 p-3 flex items-center focus-within:border-red-500 transition-colors">
                      <ChevronRight className="w-4 h-4 text-red-500 mr-2" />
                      <input 
                        type="text" 
                        value={userInput}
                        onChange={(e) => setUserInput(e.target.value)}
                        placeholder="ENTER COMMAND FOR EXTRACTION..."
                        className="flex-1 bg-transparent border-none outline-none text-red-400 text-xs font-mono placeholder:opacity-30 uppercase"
                        autoFocus
                      />
                    </div>
                    <button 
                      type="submit"
                      className="px-8 bg-red-600 text-white font-black hover:bg-black hover:text-red-500 border border-red-600 transition-all uppercase italic"
                    >
                      EXEC
                    </button>
                  </form>
                </div>
              )}
            </div>
          </div>

          {/* Artifact Data Grid Table */}
          <div className="bg-panel-bg border-crt p-4 flex flex-col h-64 overflow-hidden">
             <h2 className="text-xs uppercase tracking-widest opacity-50 mb-3 text-white">Forensic Evidence Grid</h2>
             <div className="flex-grow overflow-hidden border border-white/5">
                <table className="w-full text-left text-[10px] mono">
                  <thead className="sticky top-0 z-10 bg-white/5 uppercase font-bold text-gray-500">
                    <tr>
                      <th className="p-2 border-r border-white/5 w-24">Artifact ID</th>
                      <th className="p-2 border-r border-white/5">Classification</th>
                      <th className="p-2">Status</th>
                      <th className="p-2 text-right">Verification</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5 text-[11px] overflow-y-auto">
                    {artifacts.length > 0 ? artifacts.map(a => (
                      <tr key={a.id} className="hover:bg-white/5 transition-colors">
                        <td className="p-2 border-r border-white/5 font-bold text-gray-300">{a.id}</td>
                        <td className="p-2 border-r border-white/5 uppercase opacity-70">{a.type}</td>
                        <td className="p-2 text-red-500 font-bold uppercase tracking-tighter">
                          {a.type === 'ID' ? 'MATCHED' : 'MALICIOUS'}
                        </td>
                        <td className="p-2 text-right opacity-30">0x{Math.random().toString(16).slice(2, 10).toUpperCase()}</td>
                      </tr>
                    )) : (
                      <tr>
                        <td colSpan={4} className="p-8 text-center text-gray-600 italic uppercase">System Scan Pending...</td>
                      </tr>
                    )}
                  </tbody>
                </table>
             </div>
          </div>
        </div>
      </main>

      {/* Footer: Redesigned and Distinctive */}
      <footer className="flex items-center gap-8 bg-white p-6 text-black z-30">
        <div className="flex-shrink-0 flex items-center gap-4">
          <div className="text-right">
            <span className="text-[10px] font-black uppercase leading-none block mb-1 opacity-60">Final Status</span>
            <span className="text-3xl font-black tracking-tight leading-none uppercase italic">
              {phase === 'FINAL_CERT' ? 'Approved' : 'Pending'}
            </span>
          </div>
          <div className="w-px h-10 bg-black/10" />
        </div>

        <div className="flex-grow">
          <span className="text-[10px] font-bold uppercase opacity-60 block mb-1">Temporary Swap Passcode</span>
          <span className="mono text-3xl font-black tracking-widest leading-none">
            {phase === 'FINAL_CERT' ? 'ROOT-DOUBLE-GOLD-9921-JAX' : '........-....-....-....'}
          </span>
        </div>

        <div className="text-right flex-shrink-0">
          <span className="text-[10px] font-bold uppercase opacity-60 block">Authorized Intake Entity</span>
          <span className="font-black text-sm uppercase italic">FBI HUB REDEMPTION #014</span>
        </div>
      </footer>
    </div>
  );
}

function TelemetryItem({ label, value, status }: { label: string; value: string; status: 'ok' | 'warning' | 'error' }) {
  const statusColor = {
    ok: 'text-terminal-text',
    warning: 'text-yellow-500',
    error: 'text-terminal-error'
  }[status];

  return (
    <div className="flex justify-between items-center text-[10px]">
      <span className="text-gray-500">{label}</span>
      <span className={`font-bold ${statusColor}`}>{value}</span>
    </div>
  );
}
