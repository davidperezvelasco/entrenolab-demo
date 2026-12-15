import {
  newId
} from "./chunk-NYFR6DZG.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-3NWPBVNG.js";

// projects/trainlab/src/app/features/sesiones/sesion-utils.ts
function totalMinutes(blocks) {
  return blocks.reduce(
    (sum, block) => sum + (Number.isFinite(block.durationMin) ? block.durationMin : 0),
    0
  );
}
function formatSessionDate(iso) {
  const date = /* @__PURE__ */ new Date(`${iso}T12:00:00`);
  if (Number.isNaN(date.getTime())) {
    return { day: "--", month: "---", weekday: "", full: iso };
  }
  const day = String(date.getDate()).padStart(2, "0");
  const month = new Intl.DateTimeFormat("es-ES", { month: "short" }).format(date).replace(".", "");
  const weekday = new Intl.DateTimeFormat("es-ES", { weekday: "long" }).format(date);
  const full = new Intl.DateTimeFormat("es-ES", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
  }).format(date);
  return {
    day,
    month: month.charAt(0).toUpperCase() + month.slice(1),
    weekday: weekday.charAt(0).toUpperCase() + weekday.slice(1),
    full: full.charAt(0).toUpperCase() + full.slice(1)
  };
}
function formatDuration(minutes) {
  if (!Number.isFinite(minutes) || minutes <= 0) return "0 min";
  if (minutes < 60) return `${minutes} min`;
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  return rest === 0 ? `${hours} h` : `${hours} h ${rest} min`;
}
function createBlock(partial = {}) {
  return __spreadValues({
    id: newId("blq"),
    exerciseId: null,
    title: "Bloque libre",
    durationMin: 10,
    notes: ""
  }, partial);
}
function cloneBlock(block) {
  return __spreadProps(__spreadValues({}, block), { id: newId("blq") });
}
function reorderBlocks(blocks, index, direction) {
  const target = index + direction;
  if (index < 0 || index >= blocks.length || target < 0 || target >= blocks.length) {
    return blocks;
  }
  const next = [...blocks];
  const [item] = next.splice(index, 1);
  next.splice(target, 0, item);
  return next;
}
function sessionTitleOrFallback(title) {
  return title.trim() || "Sesi\xF3n sin t\xEDtulo";
}
function toIsoDate(date) {
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
}
function addDaysIso(iso, days) {
  const date = /* @__PURE__ */ new Date(`${iso}T12:00:00`);
  date.setDate(date.getDate() + days);
  return toIsoDate(date);
}
function startOfWeekIso(iso) {
  const date = /* @__PURE__ */ new Date(`${iso}T12:00:00`);
  const offset = (date.getDay() + 6) % 7;
  date.setDate(date.getDate() - offset);
  return toIsoDate(date);
}
function weekDaysFor(anchorIso) {
  const start = startOfWeekIso(anchorIso);
  const today = toIsoDate(/* @__PURE__ */ new Date());
  const formatter = new Intl.DateTimeFormat("es-ES", { weekday: "short" });
  return Array.from({ length: 7 }, (_, index) => {
    const iso = addDaysIso(start, index);
    const date = /* @__PURE__ */ new Date(`${iso}T12:00:00`);
    const raw = formatter.format(date).replace(".", "");
    return {
      iso,
      weekdayShort: raw.charAt(0).toUpperCase() + raw.slice(1),
      dayNumber: String(date.getDate()).padStart(2, "0"),
      isToday: iso === today
    };
  });
}
function weekRangeLabel(anchorIso) {
  const start = startOfWeekIso(anchorIso);
  const end = addDaysIso(start, 6);
  const startDate = /* @__PURE__ */ new Date(`${start}T12:00:00`);
  const endDate = /* @__PURE__ */ new Date(`${end}T12:00:00`);
  const dayMonth = new Intl.DateTimeFormat("es-ES", { day: "numeric", month: "short" });
  const sameMonth = startDate.getMonth() === endDate.getMonth() && startDate.getFullYear() === endDate.getFullYear();
  const left = sameMonth ? String(startDate.getDate()) : dayMonth.format(startDate).replace(".", "");
  const right = `${dayMonth.format(endDate).replace(".", "")} ${endDate.getFullYear()}`;
  return `${left} \u2013 ${right}`;
}

export {
  totalMinutes,
  formatSessionDate,
  formatDuration,
  createBlock,
  cloneBlock,
  reorderBlocks,
  sessionTitleOrFallback,
  addDaysIso,
  startOfWeekIso,
  weekDaysFor,
  weekRangeLabel
};
