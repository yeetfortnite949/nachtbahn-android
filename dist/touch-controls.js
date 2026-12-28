(function () {
  const style = document.createElement('style');
  style.textContent = `
    #nb-touch {
      position: fixed; inset: 0; pointer-events: none; z-index: 99999;
      display: flex; justify-content: space-between; align-items: flex-end;
      padding: 20px 28px; box-sizing: border-box;
      user-select: none; -webkit-user-select: none; touch-action: none;
    }
    #nb-touch.hidden { display: none; }
    .nb-cluster { display: flex; gap: 14px; pointer-events: auto; align-items: flex-end; }
    .nb-btn {
      width: 72px; height: 72px; border-radius: 50%;
      background: rgba(255,255,255,0.14); border: 2px solid rgba(255,255,255,0.4);
      color: #fff; font: 700 18px system-ui, sans-serif;
      display: flex; align-items: center; justify-content: center;
      backdrop-filter: blur(4px); touch-action: none;
    }
    .nb-btn.tall { height: 92px; border-radius: 20px; width: 66px; }
    .nb-btn.active { background: rgba(255,255,255,0.42); transform: scale(0.94); }
    #nb-toggle {
      position: fixed; top: 12px; right: 14px; z-index: 100000;
      width: 38px; height: 38px; border-radius: 50%;
      background: rgba(0,0,0,0.35); border: 1px solid rgba(255,255,255,0.3);
      color: #fff; font-size: 16px; display: flex; align-items: center; justify-content: center;
      touch-action: none;
    }
  `;
  document.head.appendChild(style);

  const toggle = document.createElement('div');
  toggle.id = 'nb-toggle';
  toggle.textContent = '🎮';
  document.body.appendChild(toggle);

  const root = document.createElement('div');
  root.id = 'nb-touch';
  root.innerHTML = `
    <div class="nb-cluster">
      <div class="nb-btn" data-keys="a,ArrowLeft" data-codes="KeyA,ArrowLeft">◀</div>
      <div class="nb-btn" data-keys="d,ArrowRight" data-codes="KeyD,ArrowRight">▶</div>
    </div>
    <div class="nb-cluster">
      <div class="nb-btn tall" data-keys="s,ArrowDown" data-codes="KeyS,ArrowDown">BRK</div>
      <div class="nb-btn tall" data-keys="w,ArrowUp" data-codes="KeyW,ArrowUp">GAS</div>
    </div>
  `;
  document.body.appendChild(root);

  let manualHide = false;
  function updateVisibility() {
    const pads = navigator.getGamepads ? Array.from(navigator.getGamepads()).some(Boolean) : false;
    root.classList.toggle('hidden', manualHide || pads);
  }
  toggle.addEventListener('pointerdown', e => {
    e.preventDefault();
    manualHide = !manualHide;
    updateVisibility();
  });
  window.addEventListener('gamepadconnected', updateVisibility);
  window.addEventListener('gamepaddisconnected', updateVisibility);

  function fire(type, keys, codes) {
    keys.forEach((key, i) => {
      const ev = new KeyboardEvent(type, { key, code: codes[i], bubbles: true, cancelable: true });
      window.dispatchEvent(ev);
      document.dispatchEvent(ev);
    });
  }

  root.querySelectorAll('.nb-btn').forEach(btn => {
    const keys = btn.dataset.keys.split(',');
    const codes = btn.dataset.codes.split(',');
    const down = e => { e.preventDefault(); btn.classList.add('active'); fire('keydown', keys, codes); };
    const up = e => { e.preventDefault(); btn.classList.remove('active'); fire('keyup', keys, codes); };
    btn.addEventListener('pointerdown', down);
    btn.addEventListener('pointerup', up);
    btn.addEventListener('pointercancel', up);
    btn.addEventListener('pointerleave', up);
  });
})();
