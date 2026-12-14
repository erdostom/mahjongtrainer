// SPDX-License-Identifier: GPL-3.0-or-later

import Hand from '../components/Hand';
import { tileLabel } from '../engine/tiles';
import type { DiscardResult } from './EfficiencyMode';
import AcceptanceTable from './AcceptanceTable';
import './AcceptanceModal.css';

interface AcceptanceModalProps {
  result: DiscardResult;
  onClose: () => void;
}

export default function AcceptanceModal({ result, onClose }: AcceptanceModalProps) {
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" role="dialog" aria-modal="true" aria-label="Acceptance analysis" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h3 className="modal-title">Acceptance analysis</h3>
          <button className="modal-close" onClick={onClose} aria-label="Close analysis">
            ✕
          </button>
        </div>
        <p className="modal-subtitle">
          {result.optimal ? (
            <>
              Your discard (<span className="best-label">{tileLabel(result.chosenTile)}</span>) was best.
            </>
          ) : (
            <>
              Your discard (<span className="chosen-label">{tileLabel(result.chosenTile)}</span>) vs best (
              <span className="best-label">{tileLabel(result.bestTile)}</span>).
            </>
          )}
        </p>

        <Hand tiles={result.handTiles} drawnIndex={result.drawnIndex} disabled />

        <AcceptanceTable result={result} />
      </div>
    </div>
  );
}
