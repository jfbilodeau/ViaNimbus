import React from 'react';
import { GameEvent } from '../types/game';
import '../styles/EventsPanel.css';

interface EventsPanelProps {
  events: GameEvent[];
}

export const EventsPanel: React.FC<EventsPanelProps> = ({ events }) => {
  return (
    <div className="events-panel">
      <h3>Monthly Events</h3>
      {events.length === 0 ? (
        <p className="empty-state">No events this month</p>
      ) : (
        <div className="events-list">
          {events.map(event => (
            <div key={event.id} className="event-item">
              <h4>{event.title}</h4>
              <p>{event.description}</p>
              <div className="event-effects">
                {event.effects.budgetDelta !== undefined && (
                  <span className={`effect ${event.effects.budgetDelta > 0 ? 'positive' : 'negative'}`}>
                    Budget: ${event.effects.budgetDelta > 0 ? '+' : ''}{event.effects.budgetDelta}
                  </span>
                )}
                {event.effects.demandDelta !== undefined && (
                  <span className={`effect ${event.effects.demandDelta > 0 ? 'positive' : 'negative'}`}>
                    Demand: {event.effects.demandDelta > 0 ? '+' : ''}{event.effects.demandDelta} users
                  </span>
                )}
                {event.effects.costDelta !== undefined && (
                  <span className="effect negative">
                    Cost: +${event.effects.costDelta}
                  </span>
                )}
                {event.effects.incidentChance !== undefined && (
                  <span className="effect warning">
                    Incident Risk: {(event.effects.incidentChance * 100).toFixed(0)}%
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
