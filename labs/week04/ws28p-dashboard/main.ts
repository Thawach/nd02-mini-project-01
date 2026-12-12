import './style.css';
import { BoardSession, CAP, MSG_BOARD_INFO, decodeBoardInfo, MSG_SFX_CMD, SFX_PRESET, encodeSfxPlay, encodeSfxStop, type BoardInfoView } from './sdk/index';
import { MSG_BATTERY, decodeBatteryStatus } from './codecs/battery';
import { MSG_IMU, decodeImu, accelMagnitude } from './codecs/imu';
import { MSG_KEY_EVENT, decodeKeyEvent, keyLabel, keyEvLabel } from './codecs/key';
import { MSG_TIME_SYNC, encodeTimeSync } from './codecs/time';
import { hasCapability, shakeStep, commandAllowed } from './logic';

function el<T extends HTMLElement = HTMLElement>(id: string): T {
  const node = document.getElementById(id);
  if (!node) throw new Error(`Missing element: ${id}`);
  return node as T;
}
const button = (id: string) => el<HTMLButtonElement>(id);
const input = (id: string) => el<HTMLInputElement>(id);
const text = (id: string, value: string) => { el(id).textContent = value; };
const board = new BoardSession(); // The only connection/session owner.
let info: BoardInfoView | null = null;
let busy = false, transitioning = false, generation = 0;
let armed = false, shakes = 0, threshold = 18;
let lastImu = 0, lastBattery = 0, lastInfo = 0, lastRender = 0;
let decodeErrorAt = -Infinity;
const auto = input('auto-beep');
const has = (bit: number) => hasCapability(info?.caps ?? null, bit);
const ready = () => board.status === 'open' && board.ready && !transitioning;
const canCommand = () => commandAllowed(ready(), busy, info?.hwModel ?? null);
const ws28p = () => info?.hwModel.toLowerCase() === 'ws28p';
function push(id: string, message: string, limit: number) {
  const list = el(id), li = document.createElement('li');
  li.textContent = message; list.prepend(li);
  while (list.children.length > limit) list.lastElementChild?.remove();
}
function log(message: string) { push('log', `${new Date().toISOString()} | ${message}`, 60); }
function clearKeys() { el('keys').replaceChildren(); text('last-key', 'Waiting for event'); }
function resetMotion() {
  armed = false; shakes = 0; lastImu = 0; lastRender = 0;
  for (const id of ['ax','ay','az','magnitude']) text(id, '—');
  for (const id of ['mx','my','mz']) el<HTMLMeterElement>(id).value = 0;
  text('imu-age','Waiting for telemetry');
  text('shake-state','Shakes: 0 · Waiting for sample');
}
function clearDevice() {
  info = null; auto.checked = false; resetMotion(); clearKeys();
  lastInfo = 0; lastBattery = 0;
  text('battery','—'); el<HTMLProgressElement>('battery-bar').value = 0;
  text('battery-age','Waiting for telemetry'); text('rtc','—'); text('rtc-state','Waiting for BoardInfo');
  text('command-state','No command sent');
}
function paint() {
  text('connection', `${board.status} | ready=${board.ready} | ${board.transport ?? '—'} | ${board.message ?? '—'}`);
  button('connect').disabled = transitioning || busy || !board.serialSupported || board.status === 'open' || board.status === 'picking';
  button('disconnect').disabled = transitioning || busy || board.status !== 'open';
  text('identity',info ? `${info.hwModel || 'Unknown'} | ${info.fwVersion || 'Unknown firmware'}` : 'Waiting for BoardInfo');
  text('capabilities',info ? `Runtime caps: 0x${info.caps.toString(16).toUpperCase().padStart(2,'0')} | ${info.features.join(', ') || 'None'}` : 'Capabilities: —');
  text('warning', !board.serialSupported ? 'Use Chrome/Edge on localhost or HTTPS.' : info && !ws28p() ? 'Not WS28P: device commands are disabled.' : ready() && !info ? 'Waiting for live BoardInfo; commands are disabled.' : '');
  el('battery-panel').hidden = !has(CAP.BATT);
  el('imu-panel').hidden = !has(CAP.IMU);
  el('rtc-panel').hidden = !has(CAP.RTC);
  el('button-panel').hidden = !has(CAP.BTN);
  el('speaker-panel').hidden = !ws28p(); // Speaker has no dedicated CAP bit.
  for (const id of ['beep','chime','stop']) button(id).disabled = !canCommand();
  button('sync').disabled = !canCommand() || !has(CAP.RTC);
  input('volume').disabled = !canCommand();
  input('threshold').disabled = !ready() || !has(CAP.IMU);
  button('reset-shakes').disabled = !ready() || !has(CAP.IMU);
  auto.disabled = !ready() || !ws28p() || !has(CAP.IMU) || !lastImu || Date.now()-lastImu > 2000;
  if (auto.disabled) auto.checked = false;
}
async function connect() {
  if (button('connect').disabled) return;
  generation++; transitioning = true; clearDevice(); paint();
  try { await board.connectSerial(); log(`Connection: ${board.status}`); }
  catch (error) { log(`Connect error: ${String(error)}`); }
  finally { transitioning = false; paint(); }
}
async function disconnect(reason = 'User disconnect') {
  if (transitioning) return;
  generation++; transitioning = true; busy = false; clearDevice(); paint();
  try { await board.disconnect(); log(reason); }
  catch (error) { log(`Disconnect error: ${String(error)}`); }
  finally { transitioning = false; paint(); }
}
async function send(label: string, msgType: number, encode: () => Uint8Array) {
  if (!canCommand()) { log(`${label}: skipped (not ready or busy)`); return; }
  if (msgType === MSG_TIME_SYNC && !has(CAP.RTC)) return;
  const g = generation;
  busy = true; text('command-state', `${label}: waiting for ACK`); paint();
  try {
    const rc = await board.writeAcked(msgType, encode());
    if (g !== generation) return;
    const result = `${label}: rc=${rc} (${rc === 0 ? 'ACK success' : 'rejected'})`;
    text('command-state', result); log(result);
  } catch (error) {
    if (g !== generation) return;
    const result = `${label}: ${String(error)}; outcome unconfirmed, no retry`;
    text('command-state', result); log(result);
  } finally {
    if (g === generation) { busy = false; paint(); }
  }
}
function play(label: string, preset: number) {
  const volume = Number(input('volume').value);
  return send(`${label} (volume=${volume})`, MSG_SFX_CMD, () => encodeSfxPlay(preset, { volume, loops: 1 }));
}
board.onChange(() => {
  if (board.status === 'idle' || board.status === 'error') clearDevice();
  paint();
});
board.subscribe(frame => {
  if (transitioning || board.status !== 'open') return;
  try {
    if (frame.msgType === MSG_BOARD_INFO) {
      const next = decodeBoardInfo(frame.payload);
      const changed = !info || info.hwModel !== next.hwModel || info.caps !== next.caps || info.uuid !== next.uuid;
      if (changed) { clearDevice(); log(`BoardInfo: ${next.hwModel}, ${next.fwVersion}, caps=0x${next.caps.toString(16)}`); }
      info = next; lastInfo = Date.now();
      if (has(CAP.RTC)) {
        const date = new Date(next.unixNs / 1e6);
        text('rtc', next.unixNs > 0 && Number.isFinite(date.getTime()) ? date.toISOString() : 'Time not available');
        text('rtc-state', `synced=${next.synced}`);
      }
      paint(); return;
    }
    if (!ready() || !info) return;
    if (frame.msgType === MSG_BATTERY && has(CAP.BATT)) {
      const b = decodeBatteryStatus(frame.payload);
      lastBattery = Date.now(); text('battery', `${b.pct}% · ${b.mv} mV`);
      el<HTMLProgressElement>('battery-bar').value = b.pct;
    } else if (frame.msgType === MSG_IMU && has(CAP.IMU)) {
      const { accel } = decodeImu(frame.payload), mag = accelMagnitude(accel);
      if (![accel.x,accel.y,accel.z,mag].every(Number.isFinite)) return;
      const now = Date.now();
      if (lastImu && now - lastImu > 2000) { armed = false; auto.checked = false; }
      lastImu = now;
      const step = shakeStep(armed, mag, threshold); armed = step.armed;
      if (step.triggered) {
        shakes++; log(`Shake #${shakes}: ${mag.toFixed(2)} m/s², threshold=${threshold}`);
        if (auto.checked) {
          if (canCommand()) void play('Shake Beep', SFX_PRESET.BEEP);
          else log('Shake Beep skipped: command busy or not ready');
        }
      }
      // Detect on every decoded sample; redraw motion at most ~10 times/s.
      if (now - lastRender >= 100 || step.triggered) {
        lastRender = now;
        for (const [axis,v] of [['x',accel.x],['y',accel.y],['z',accel.z]] as const) {
          text(`a${axis}`, `${v.toFixed(2)} m/s²`); el<HTMLMeterElement>(`m${axis}`).value = Math.max(-40,Math.min(40,v));
        }
        text('magnitude',mag.toFixed(2)); text('shake-state',`Shakes: ${shakes} · ${armed ? 'Armed' : 'Waiting for rearm'}`);
      }
    } else if (frame.msgType === MSG_KEY_EVENT && has(CAP.BTN)) {
      const k = decodeKeyEvent(frame.payload);
      const line = `${keyLabel(k.key)} · ${keyEvLabel(k.event)} · hold ${k.holdMs} ms · t=${k.timestampMs}`;
      text('last-key',line); push('keys',line,12); log(`Key: ${line}`);
    }
  } catch (error) {
    if (Date.now() - decodeErrorAt >= 1000) { decodeErrorAt = Date.now(); log(`Decode error: ${String(error)}`); }
  }
});
button('connect').onclick = () => { void connect(); };
button('disconnect').onclick = () => { void disconnect(); };
button('beep').onclick = () => { void play('Beep',SFX_PRESET.BEEP); };
button('chime').onclick = () => { void play('Chime',SFX_PRESET.CHIME); };
button('stop').onclick = () => { auto.checked = false; void send('Stop',MSG_SFX_CMD,encodeSfxStop); };
button('sync').onclick = () => { void send('TimeSync',MSG_TIME_SYNC,() => encodeTimeSync()); };
button('clear-keys').onclick = clearKeys;
button('clear-log').onclick = () => { el('log').replaceChildren(); };
input('threshold').oninput = () => { threshold = Number(input('threshold').value); armed = false; text('threshold-value',String(threshold)); };
input('volume').oninput = () => text('volume-value',input('volume').value);
button('reset-shakes').onclick = () => { shakes = 0; armed = false; text('shake-state','Shakes: 0 · Waiting for rearm'); };
// Original SDK does not surface serial read-loop exit. On any serial removal,
// conservatively invalidate this dashboard connection (even an unrelated port).
const serial = (navigator as Navigator & { serial?: EventTarget }).serial;
serial?.addEventListener('disconnect', () => { if (board.status === 'open') void disconnect('USB removal: session invalidated'); });
setInterval(() => {
  if (!ready()) return;
  const now = Date.now();
  if (has(CAP.IMU)) {
    const stale = !lastImu || now-lastImu > 2000;
    text('imu-age', lastImu ? `${stale?'STALE':'Live'} · last sample ${(now-lastImu)/1000 < 0 ? '0' : ((now-lastImu)/1000).toFixed(1)} s ago` : 'Waiting for telemetry');
    if (stale) { auto.checked = false; armed = false; auto.disabled = true; }
    else auto.disabled = !ws28p();
  }
  if (has(CAP.BATT)) text('battery-age', lastBattery ? `${now-lastBattery>25000?'STALE':'Received'} · ${((now-lastBattery)/1000).toFixed(1)} s ago` : 'Waiting for telemetry (may take ~10 s)');
  if (has(CAP.RTC) && info) text('rtc-state', `synced=${info.synced} · last BoardInfo ${((now-lastInfo)/1000).toFixed(1)} s ago`);
}, 500);
clearDevice(); paint();
