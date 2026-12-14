// SPDX-License-Identifier: GPL-3.0-or-later

import TileImage from '../components/TileImage';
import { tileLabel } from '../engine/tiles';
import type { DiscardResult } from './EfficiencyMode';
import './AcceptanceTable.css';

interface AcceptanceTableProps {
  result: DiscardResult;
}

/**
 * One row per possible discard: the tiles it accepts (with copies left) and
 * its total ukeire. Every discard that ties for best is marked as best, and
 * the others show how much acceptance they give up.
 */
export default function AcceptanceTable({ result }: AcceptanceTableProps) {
  return (
    <div className="ukeire-table acceptance-table">
      {result.options.map(({ tile, value, accepted }) => {
        const isBest = value === result.bestUkeire;
        const isChosen = tile === result.chosenTile;
        return (
          <div key={tile} className={`ukeire-row ${isChosen ? 'chosen' : ''} ${isBest ? 'best' : ''}`}>
            <div className="option-tile">
              <TileImage tile={tile} width={28} height={39} incorrect={isChosen && !result.optimal} />
              <span className="tile-name">{tileLabel(tile)}</span>
            </div>
            <div className="option-accepted">
              {accepted.length === 0 && <span className="muted">—</span>}
              {accepted.map(({ tile: acceptedTile, remaining }) => (
                <div key={acceptedTile} className="accepted-tile">
                  <TileImage tile={acceptedTile} width={24} height={34} />
                  <span className="accepted-remaining">×{remaining}</span>
                </div>
              ))}
            </div>
            <div className="option-value">
              <span className="ukeire-value">{value} ukeire</span>
              {isBest ? (
                <span className="option-cost best-tag">best</span>
              ) : (
                <span className="option-cost">−{result.bestUkeire - value}</span>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
