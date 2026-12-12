import { useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Compass,
  Eye,
  EyeOff,
  MapPin,
  Moon,
  RotateCcw,
  Sun,
  Sunset,
} from 'lucide-react';
import { CAMPUS_LOCATIONS, ZONE_GROUPS } from './data/campusLocations';
import { SchoolCanvas } from './scene/SchoolCanvas';

function formatSimTime(t: number): string {
  // Map 0 -> 12:00 (Day), 0.5 -> 17:45 (Sunset), 1.0 -> 21:30 (Night)
  const totalMinutes = Math.round(12 * 60 + t * (9.5 * 60));
  const hrs = Math.floor(totalMinutes / 60) % 24;
  const mins = totalMinutes % 60;
  return `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')} น.`;
}

function getTimePhaseLabel(t: number): string {
  if (t < 0.35) return 'กลางวัน';
  if (t < 0.65) return 'ยามเย็น';
  return 'กลางคืน';
}

export default function App() {
  const [selectedId, setSelectedId] = useState<string>('overview');
  const [flyNonce, setFlyNonce] = useState<number>(0);
  const [timeOfDay, setTimeOfDay] = useState<number>(0.08);
  const [showLabels, setShowLabels] = useState<boolean>(true);
  const [menuOpen, setMenuOpen] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 768 : true
  );

  const isNightUI = timeOfDay >= 0.62;
  const activeLocation =
    CAMPUS_LOCATIONS.find((l) => l.id === selectedId) ?? CAMPUS_LOCATIONS[0];

  const handleSelectLocation = (id: string) => {
    setSelectedId(id);
    setFlyNonce((n) => n + 1);
  };

  const panelSurface = isNightUI
    ? 'bg-slate-900/92 text-slate-100 border-slate-700/80 shadow-lg shadow-black/40'
    : 'bg-white/92 text-slate-800 border-slate-200/90 shadow-lg shadow-slate-900/10';

  const mutedText = isNightUI ? 'text-slate-400' : 'text-slate-500';

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-sky-200">
      {/* Full-Viewport 3D Interactive School Map */}
      <SchoolCanvas
        selectedLocationId={selectedId}
        flyNonce={flyNonce}
        timeOfDay={timeOfDay}
        showLabels={showLabels}
        onSelectLocation={handleSelectLocation}
      />

      {/* Top Minimal Header Bar */}
      <header className="pointer-events-none fixed top-4 left-4 right-4 z-20 flex items-center justify-between gap-4">
        <div
          className={`pointer-events-auto flex items-center gap-3 px-4 py-2.5 rounded-xl border transition-colors ${panelSurface}`}
        >
          <div className="w-8 h-8 rounded-lg bg-sky-600 text-white flex items-center justify-center shrink-0">
            <MapPin className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <h1 className="font-display text-sm sm:text-base font-bold leading-tight whitespace-nowrap">
              โรงเรียนบ้านหนองกรด
            </h1>
            <p className={`text-xs leading-tight whitespace-nowrap ${mutedText}`}>
              แผนที่ 3 มิติ · สพป. กำแพงเพชร เขต ๑
            </p>
          </div>
        </div>

        <div className="pointer-events-auto flex items-center gap-2">
          <button
            type="button"
            onClick={() => setShowLabels((s) => !s)}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-xl border text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 ${panelSurface}`}
            title={showLabels ? 'ซ่อนป้ายชื่ออาคาร' : 'แสดงป้ายชื่ออาคาร'}
          >
            {showLabels ? <Eye className="w-4 h-4 text-sky-500" /> : <EyeOff className="w-4 h-4" />}
            <span className="hidden sm:inline">
              {showLabels ? 'ซ่อนป้ายชื่อ' : 'แสดงป้ายชื่อ'}
            </span>
          </button>

          <button
            type="button"
            onClick={() => handleSelectLocation('overview')}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-xl border text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 ${panelSurface}`}
            title="กลับสู่มุมมองภาพรวม"
          >
            <RotateCcw className="w-4 h-4 text-sky-500" />
            <span className="hidden sm:inline">ภาพรวม</span>
          </button>
        </div>
      </header>

      {/* Left Menu: Campus Locations Directory */}
      <aside className="pointer-events-none fixed left-4 top-22 bottom-24 z-20 flex items-start gap-2">
        {menuOpen && (
          <nav
            aria-label="รายชื่ออาคารและสถานที่ในโรงเรียน"
            className={`pointer-events-auto w-60 max-h-full flex flex-col rounded-xl border overflow-hidden transition-colors ${panelSurface}`}
          >
            <div
              className={`px-3.5 py-2.5 border-b flex items-center justify-between ${
                isNightUI ? 'border-slate-800' : 'border-slate-100'
              }`}
            >
              <div className="flex items-center gap-2">
                <Compass className="w-4 h-4 text-sky-500 shrink-0" />
                <span className="font-display text-xs font-semibold">สถานที่ในโรงเรียน</span>
              </div>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="ย่อเมนูด้านซ้าย"
                className={`p-1 rounded-md cursor-pointer transition-colors ${
                  isNightUI ? 'hover:bg-slate-800 text-slate-400' : 'hover:bg-slate-100 text-slate-500'
                }`}
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
            </div>

            <div className="campus-scroll overflow-y-auto p-2 space-y-3">
              {ZONE_GROUPS.map((group) => {
                const items = CAMPUS_LOCATIONS.filter((l) => l.zone === group.key);
                if (items.length === 0) return null;
                return (
                  <div key={group.key}>
                    <div className={`px-2 pb-1 text-[11px] font-semibold ${mutedText}`}>
                      {group.title}
                    </div>
                    <div className="space-y-0.5">
                      {items.map((loc) => {
                        const isActive = selectedId === loc.id;
                        return (
                          <button
                            key={loc.id}
                            type="button"
                            onClick={() => handleSelectLocation(loc.id)}
                            className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-left text-xs font-medium transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 ${
                              isActive
                                ? 'bg-sky-600 text-white shadow-sm'
                                : isNightUI
                                ? 'text-slate-200 hover:bg-slate-800'
                                : 'text-slate-700 hover:bg-slate-100'
                            }`}
                          >
                            <span
                              className="w-2.5 h-2.5 rounded-full shrink-0"
                              style={{
                                backgroundColor: isActive ? '#fde047' : loc.accentColor,
                              }}
                            />
                            <span className="truncate">{loc.shortName}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </nav>
        )}

        {!menuOpen && (
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            className={`pointer-events-auto flex items-center gap-1.5 px-3 py-2 rounded-xl border text-xs font-semibold cursor-pointer transition-colors ${panelSurface}`}
          >
            <Compass className="w-4 h-4 text-sky-500" />
            <span>แผนผังอาคาร</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        )}
      </aside>

      {/* Right Control Bar: Day / Sunset / Night Time Adjustment */}
      <aside
        aria-label="แถบปรับเวลากลางวันและกลางคืน"
        className="pointer-events-none fixed right-4 top-22 z-20 flex flex-col items-end"
      >
        <div
          className={`pointer-events-auto w-48 sm:w-52 p-3.5 rounded-xl border space-y-3 transition-colors ${panelSurface}`}
        >
          <div className="flex items-center justify-between">
            <span className="font-display text-xs font-semibold">ช่วงเวลา</span>
            <span className={`text-xs tabular-nums font-medium ${mutedText}`}>
              {getTimePhaseLabel(timeOfDay)} · {formatSimTime(timeOfDay)}
            </span>
          </div>

          {/* Quick Day / Sunset / Night Buttons */}
          <div
            className={`grid grid-cols-3 gap-1 p-1 rounded-lg ${
              isNightUI ? 'bg-slate-800' : 'bg-slate-100'
            }`}
          >
            <button
              type="button"
              onClick={() => setTimeOfDay(0.08)}
              className={`flex flex-col items-center justify-center gap-0.5 py-1.5 rounded-md text-[11px] font-medium transition-colors cursor-pointer ${
                timeOfDay < 0.35
                  ? 'bg-sky-600 text-white shadow-sm'
                  : isNightUI
                  ? 'text-slate-300 hover:text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Sun className="w-3.5 h-3.5" />
              <span>กลางวัน</span>
            </button>

            <button
              type="button"
              onClick={() => setTimeOfDay(0.5)}
              className={`flex flex-col items-center justify-center gap-0.5 py-1.5 rounded-md text-[11px] font-medium transition-colors cursor-pointer ${
                timeOfDay >= 0.35 && timeOfDay < 0.65
                  ? 'bg-amber-500 text-white shadow-sm'
                  : isNightUI
                  ? 'text-slate-300 hover:text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Sunset className="w-3.5 h-3.5" />
              <span>ยามเย็น</span>
            </button>

            <button
              type="button"
              onClick={() => setTimeOfDay(0.95)}
              className={`flex flex-col items-center justify-center gap-0.5 py-1.5 rounded-md text-[11px] font-medium transition-colors cursor-pointer ${
                timeOfDay >= 0.65
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : isNightUI
                  ? 'text-slate-300 hover:text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Moon className="w-3.5 h-3.5" />
              <span>กลางคืน</span>
            </button>
          </div>

          {/* Continuous Time Slider */}
          <div className="space-y-1">
            <input
              type="range"
              min={0}
              max={1}
              step={0.01}
              value={timeOfDay}
              aria-label="เลื่อนปรับเวลา กลางวัน กลางคืน"
              onChange={(e) => setTimeOfDay(parseFloat(e.target.value))}
              className="time-slider w-full"
            />
            <div className={`flex justify-between text-[10px] ${mutedText}`}>
              <span>12:00</span>
              <span>17:45</span>
              <span>21:30</span>
            </div>
          </div>

          {timeOfDay >= 0.62 && (
            <p className="text-[11px] text-amber-300 leading-snug">
              เปิดไฟอาคารเรียน ซุ้มพระ ไฟรถ และไฟถนนรอบโรงเรียนแล้ว
            </p>
          )}
        </div>
      </aside>

      {/* Bottom Compact Selected Location Card */}
      <footer className="pointer-events-none fixed bottom-4 left-4 right-4 z-20 flex justify-center">
        <div
          className={`pointer-events-auto max-w-xl w-full px-4 py-3 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-2 transition-colors ${panelSurface}`}
        >
          <div className="min-w-0 space-y-0.5">
            <div className="flex items-center gap-2 text-xs">
              <span className="font-display font-bold text-sm truncate">
                {activeLocation.name}
              </span>
              <span aria-hidden="true" className={mutedText}>
                ·
              </span>
              <span className={`whitespace-nowrap shrink-0 ${mutedText}`}>
                {activeLocation.zoneLabel}
              </span>
            </div>
            <p className={`text-xs leading-relaxed line-clamp-2 ${mutedText}`}>
              {activeLocation.description}
            </p>
          </div>

          <div className={`text-[11px] sm:text-right shrink-0 ${mutedText}`}>
            <span>ลากหมุน 360° · ซูม · คลิกอาคาร</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
