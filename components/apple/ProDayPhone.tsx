'use client';

import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, animate, motion, useInView, useMotionValue, useReducedMotion, useTransform } from 'framer-motion';
import { Bell, Check, MapPin, Navigation, Snowflake, Wrench, Zap, type LucideIcon } from 'lucide-react';

/**
 * A professional's phone, live: a job comes in, they accept it, do it,
 * and 82% of the price lands in their wallet. Loops through three jobs.
 * The screen is laid out at 393 x 852 (iPhone points) and scaled to fit.
 */

type Job = { trade: string; job: string; area: string; km: string; price: number; customer: string; icon: LucideIcon };

const JOBS: Job[] = [
  { trade: 'Plumbing', job: 'Leaking kitchen tap', area: 'RS Puram', km: '1.2 km', price: 650, customer: 'Anitha', icon: Wrench },
  { trade: 'Electrical', job: 'Ceiling fan not spinning', area: 'Gandhipuram', km: '2.0 km', price: 480, customer: 'Suresh', icon: Zap },
  { trade: 'AC service', job: 'AC not cooling', area: 'Peelamedu', km: '2.6 km', price: 1200, customer: 'Meena', icon: Snowflake },
];

const SHARE = 0.82;
const START_BALANCE = 4860;

// Stage timings within one job, in ms
const T = { request: 900, accept: 3300, onTheWay: 3900, working: 5400, done: 7200, paid: 7700, end: 10600 };
type Stage = 'idle' | 'request' | 'accepted' | 'onTheWay' | 'working' | 'done' | 'paid';

const ease = [0.32, 0.72, 0, 1] as const;
const rupees = (n: number) => '₹' + Math.round(n).toLocaleString('en-IN');

export default function ProDayPhone({ className = '' }: { className?: string }) {
  const reduce = useReducedMotion();
  const wrap = useRef<HTMLDivElement>(null);
  const inView = useInView(wrap, { amount: 0.35 });
  const [scale, setScale] = useState(0.8);
  const [round, setRound] = useState(0);
  const [stage, setStage] = useState<Stage>(reduce ? 'paid' : 'idle');
  const [earned, setEarned] = useState({ today: 1240, jobs: 3 });
  const [history, setHistory] = useState<{ id: string; job: string; who: string; amount: number }[]>([
    { id: 'h2', job: 'Bathroom tap fix', who: 'Lakshmi', amount: 830 },
    { id: 'h1', job: 'Switch board repair', who: 'Ramesh', amount: 410 },
  ]);

  const job = JOBS[round % JOBS.length];
  const payout = Math.round(job.price * SHARE);

  const balance = useMotionValue(START_BALANCE);
  const balanceText = useTransform(balance, (v) => rupees(v));

  // Scale the 393pt-wide screen to whatever width the frame has
  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setScale(e.contentRect.width / 393));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Run one job's timeline while the phone is on screen
  useEffect(() => {
    if (reduce || !inView) return;
    setStage('idle');
    const at = (ms: number, fn: () => void) => setTimeout(fn, ms);
    const timers = [
      at(T.request, () => setStage('request')),
      at(T.accept, () => setStage('accepted')),
      at(T.onTheWay, () => setStage('onTheWay')),
      at(T.working, () => setStage('working')),
      at(T.done, () => setStage('done')),
      at(T.paid, () => {
        setStage('paid');
        animate(balance, balance.get() + payout, { duration: 1.1, ease: 'easeOut' });
        setEarned((e) => ({ today: e.today + payout, jobs: e.jobs + 1 }));
        setHistory((h) => [{ id: 'r' + round, job: job.job, who: job.customer, amount: payout }, ...h].slice(0, 4));
      }),
      at(T.end, () => setRound((r) => r + 1)),
    ];
    return () => timers.forEach(clearTimeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [round, inView, reduce]);

  const showSheet = stage === 'request' || stage === 'accepted';
  const activeStep = stage === 'onTheWay' ? 0 : stage === 'working' ? 1 : stage === 'done' || stage === 'paid' ? 2 : -1;
  const showActive = activeStep >= 0;

  return (
    <div className={`relative rounded-[17%/7.8%] bg-[#0B0B0D] p-[3.2%] shadow-[0_50px_100px_-40px_rgba(11,21,38,0.55),0_0_0_1px_rgba(255,255,255,0.06)_inset] ${className}`}>
      <div ref={wrap} className="relative aspect-[393/852] overflow-hidden rounded-[14%/6.5%] bg-[#F2F2F7]">
        <div
          className="absolute left-0 top-0 h-[852px] w-[393px] origin-top-left font-sans text-[#0B1526]"
          style={{ transform: `scale(${scale})` }}
        >
          <StatusBar />

          {/* Dashboard */}
          <div className="px-5 pt-[62px]">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-1.5 text-[15px] font-semibold text-[#152E4B]">
                <MapPin size={16} strokeWidth={2.2} /> Saibaba Colony, Coimbatore
              </span>
              <Bell size={20} className="text-[#152E4B]" />
            </div>
            <p className="mt-5 text-[13px] text-[#6E6E73]">Wednesday, 16 December</p>
            <p className="text-[34px] font-bold leading-tight tracking-[-0.02em]">Hi, Ravi</p>

            <div className="mt-4 flex items-center justify-between rounded-[18px] bg-white px-4 py-3.5">
              <div>
                <p className="text-[16px] font-semibold">Available for jobs</p>
                <p className="text-[13px] text-[#15803D]">Online. Jobs nearby will reach you</p>
              </div>
              <span className="relative h-[31px] w-[51px] rounded-full bg-[#15803D]">
                <span className="absolute right-[2px] top-[2px] h-[27px] w-[27px] rounded-full bg-white shadow" />
              </span>
            </div>

            {/* Wallet */}
            <motion.div
              animate={stage === 'paid' && !reduce ? { scale: [1, 1.025, 1] } : { scale: 1 }}
              transition={{ duration: 0.6, ease }}
              className="mt-4 rounded-[18px] bg-white p-4"
            >
              <p className="text-[13px] text-[#6E6E73]">Wallet balance</p>
              <motion.p className="mt-0.5 text-[40px] font-bold tabular-nums leading-none tracking-[-0.02em]">
                {reduce ? rupees(START_BALANCE + payout) : balanceText}
              </motion.p>
              <div className="mt-4 grid grid-cols-3 border-t border-[#E5E5EA] pt-3">
                <Stat label="Today" value={rupees(earned.today)} highlight={stage === 'paid'} />
                <Stat label="Jobs done" value={String(earned.jobs)} highlight={stage === 'paid'} />
                <Stat label="Rating" value="4.8" />
              </div>
            </motion.div>

            {/* Active job */}
            <AnimatePresence mode="wait">
              {showActive ? (
                <motion.div
                  key={'active-' + round}
                  initial={{ opacity: 0, y: 24, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.5, ease }}
                  className="mt-4 rounded-[18px] bg-white p-4"
                >
                  <JobHeader job={job} />
                  <div className="mt-4 grid grid-cols-3 gap-1.5">
                    {['On the way', 'Working', 'Done'].map((label, i) => (
                      <div key={label}>
                        <div className="h-[4px] overflow-hidden rounded-full bg-[#E5E5EA]">
                          <motion.div
                            className={`h-full rounded-full ${activeStep === 2 ? 'bg-[#15803D]' : 'bg-[#FC7508]'}`}
                            initial={false}
                            animate={{ width: i < activeStep || activeStep === 2 ? '100%' : i === activeStep ? '55%' : '0%' }}
                            transition={{ duration: i === activeStep ? 1.4 : 0.4, ease: 'easeInOut' }}
                          />
                        </div>
                        <p className={`mt-1.5 text-[12px] ${i <= activeStep ? 'font-semibold text-[#0B1526]' : 'text-[#8E8E93]'}`}>{label}</p>
                      </div>
                    ))}
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key={'waiting-' + round}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="mt-4 flex items-center gap-3 rounded-[18px] bg-white p-4"
                >
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#15803D] opacity-50" />
                    <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#15803D]" />
                  </span>
                  <p className="text-[15px] text-[#6E6E73]">Looking for jobs near you</p>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Earlier today */}
            <p className="mt-6 px-1 text-[13px] font-semibold uppercase tracking-[0.04em] text-[#6E6E73]">Earlier today</p>
            <div className="mt-2 overflow-hidden rounded-[18px] bg-white">
              <AnimatePresence initial={false}>
                {history.slice(0, 3).map((h, i) => (
                  <motion.div
                    key={h.id}
                    layout
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.5, ease }}
                  >
                    <div className={`flex items-center justify-between px-4 py-3 ${i > 0 ? 'border-t border-[#E5E5EA]' : ''}`}>
                      <div className="min-w-0">
                        <p className="truncate text-[15px]">{h.job}</p>
                        <p className="text-[12px] text-[#8E8E93]">{h.who}</p>
                      </div>
                      <p className="text-[15px] font-semibold tabular-nums text-[#15803D]">+{rupees(h.amount)}</p>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>

          {/* Incoming job sheet */}
          <AnimatePresence>
            {showSheet && (
              <>
                <motion.div
                  key="dim"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.35 }}
                  className="absolute inset-0 bg-black/25"
                />
                <motion.div
                  key={'sheet-' + round}
                  initial={{ y: 420 }}
                  animate={{ y: 0 }}
                  exit={{ y: 420 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 30 }}
                  className="absolute inset-x-0 bottom-0 rounded-t-[28px] bg-white px-5 pb-10 pt-2.5"
                >
                  <div className="mx-auto h-[5px] w-9 rounded-full bg-[#C7C7CC]" />
                  <div className="mt-4 flex items-center justify-between">
                    <p className="text-[13px] font-semibold uppercase tracking-[0.04em] text-[#FC7508]">New job nearby</p>
                    <p className="text-[13px] tabular-nums text-[#6E6E73]">{job.km} away</p>
                  </div>
                  <div className="mt-3">
                    <JobHeader job={job} large />
                  </div>
                  <div className="mt-4 rounded-[14px] bg-[#F2F2F7] px-4 py-3">
                    <div className="flex items-baseline justify-between">
                      <span className="text-[13px] text-[#6E6E73]">Job price</span>
                      <span className="text-[15px] tabular-nums">{rupees(job.price)}</span>
                    </div>
                    <div className="mt-1 flex items-baseline justify-between">
                      <span className="text-[13px] text-[#6E6E73]">You keep 82%</span>
                      <span className="text-[20px] font-bold tabular-nums text-[#15803D]">{rupees(payout)}</span>
                    </div>
                  </div>
                  {/* time left to accept */}
                  <div className="mt-4 h-[4px] overflow-hidden rounded-full bg-[#F2F2F7]">
                    <motion.div
                      className="h-full rounded-full bg-[#FC7508]"
                      initial={{ width: '100%' }}
                      animate={{ width: '62%' }}
                      transition={{ duration: (T.accept - T.request) / 1000, ease: 'linear' }}
                    />
                  </div>
                  <motion.div
                    animate={stage === 'accepted' ? { scale: [1, 0.95, 1] } : { scale: 1 }}
                    transition={{ duration: 0.3 }}
                    className={`mt-4 flex h-[52px] items-center justify-center gap-2 rounded-[14px] text-[17px] font-semibold text-white transition-colors duration-300 ${
                      stage === 'accepted' ? 'bg-[#15803D]' : 'bg-[#152E4B]'
                    }`}
                  >
                    {stage === 'accepted' ? (
                      <>
                        <Check size={20} strokeWidth={2.6} /> Accepted
                      </>
                    ) : (
                      'Accept job'
                    )}
                  </motion.div>
                </motion.div>
              </>
            )}
          </AnimatePresence>

          {/* Payout notification */}
          <AnimatePresence>
            {stage === 'paid' && (
              <motion.div
                key={'paid-' + round}
                initial={{ y: -120, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -120, opacity: 0 }}
                transition={{ type: 'spring', stiffness: 300, damping: 28 }}
                className="absolute inset-x-3 top-[52px] flex items-center gap-3 rounded-[20px] bg-white/95 p-3.5 shadow-[0_18px_40px_-16px_rgba(11,21,38,0.35)] ring-1 ring-black/5 backdrop-blur"
              >
                <img src="/brand/roundu-mark-192.png" alt="" className="h-10 w-10 rounded-[10px]" />
                <div className="min-w-0 flex-1">
                  <div className="flex items-baseline justify-between">
                    <p className="text-[15px] font-semibold">{rupees(payout)} added to your wallet</p>
                    <p className="text-[12px] text-[#8E8E93]">now</p>
                  </div>
                  <p className="text-[13px] text-[#6E6E73]">
                    {job.trade} for {job.customer}. Paid to your bank tonight.
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Dynamic Island */}
        <span className="absolute left-1/2 top-[1.6%] h-[3.4%] w-[31%] -translate-x-1/2 rounded-full bg-[#0B0B0D]" />
      </div>
    </div>
  );
}

function JobHeader({ job, large = false }: { job: Job; large?: boolean }) {
  const Icon = job.icon;
  return (
    <div className="flex items-center gap-3">
      <span className={`grid shrink-0 place-items-center rounded-[12px] bg-[#FFF3E8] text-[#FC7508] ${large ? 'h-12 w-12' : 'h-10 w-10'}`}>
        <Icon size={large ? 22 : 19} strokeWidth={2} />
      </span>
      <div className="min-w-0 flex-1">
        <p className={`font-semibold ${large ? 'text-[19px]' : 'text-[16px]'}`}>{job.job}</p>
        <p className="flex items-center gap-1 text-[13px] text-[#6E6E73]">
          <Navigation size={12} /> {job.trade}, {job.area}
        </p>
      </div>
    </div>
  );
}

function Stat({ label, value, highlight = false }: { label: string; value: string; highlight?: boolean }) {
  return (
    <div>
      <motion.p
        key={value}
        initial={highlight ? { y: 8, opacity: 0 } : false}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.4, ease }}
        className={`text-[17px] font-semibold tabular-nums ${highlight ? 'text-[#15803D]' : ''}`}
      >
        {value}
      </motion.p>
      <p className="text-[12px] text-[#6E6E73]">{label}</p>
    </div>
  );
}

function StatusBar() {
  return (
    <div className="absolute inset-x-0 top-0 flex h-[54px] items-center justify-between px-8 pt-1 text-[#0B1526]">
      <span className="text-[16px] font-semibold tracking-[-0.01em]">9:41</span>
      <svg viewBox="0 0 68 12" className="h-[12px] w-auto" fill="currentColor" aria-hidden>
        <rect x="0" y="8" width="3" height="4" rx="1" />
        <rect x="5" y="5.5" width="3" height="6.5" rx="1" />
        <rect x="10" y="3" width="3" height="9" rx="1" />
        <rect x="15" y="0.5" width="3" height="11.5" rx="1" />
        <path d="M30 3.2a10 10 0 0 1 13 0l-1.4 1.5a8 8 0 0 0-10.2 0zM32.6 6a6 6 0 0 1 7.8 0l-1.5 1.5a4 4 0 0 0-4.8 0zM36.5 11.5l-2-2a2.6 2.6 0 0 1 4 0z" />
        <rect x="48" y="1" width="17" height="10" rx="3" fill="none" stroke="currentColor" strokeOpacity="0.4" />
        <rect x="50" y="3" width="13" height="6" rx="1.5" />
        <rect x="66" y="4" width="1.6" height="4" rx="0.8" fillOpacity="0.4" />
      </svg>
    </div>
  );
}
