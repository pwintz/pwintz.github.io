# Progress history for Racing Near the Speed of Light: design

Date: 2026-12-28.
Status: approach 1 chosen by the user on 2026-12-28 ("Let's try 1"); design approved the same day; implemented, not yet committed.

## Intent

The game (`assets/ts/src/relativistic_flight.ts`, `collections/_pages/relativistic_flight.html`) keeps only the five fastest finished runs for each map and settings.
The user wants a record over time, to see whether they are improving and how fast.

## Decided by the user

- Every run is kept, whether or not it finishes.
- The time at each gate is recorded, so that incomplete runs can be compared.
- The graph compares the time that runs took over a stretch between two chosen gates (approach 1).

## Approaches

1. **Pick a stretch (chosen).** One point per run: its time between two chosen gates. Every point measures the same thing. A run appears only if it covered the whole stretch.
2. **Gap to the best run at the last gate reached.** Every run appears on one graph, but quitting early looks like improvement.
3. **A table of gate-to-gate times.** Shows where time is lost, but hides the trend and is wide on maps with several laps.

All three use the same recorded data, so 2 or 3 could be added later.

## Recording

- A run starts at the first thrust and is dated then. It is saved once it passes the first gate after the start line, and again at each later gate, so restarting, changing maps, or closing the page loses nothing.
- Each gate's time is the race clock (rest frame) when the ship passes it.
- After a crash sends the ship back, passing a gate again replaces its time and removes the times of all later gates. Times therefore always increase along a run, and the crash's cost falls on the stretch where it happened. Until a gate is passed again, its earlier time stands.
- If the physics settings or game speed change during a run, the gates already passed are kept and recording stops.
- Each map has one history for its standard settings and one for each combination of custom settings, matching the lists of best times. Runs with custom settings are recorded without pressing "Save this run", which still controls only the best times.
- Each run also stores the map's number of gates. Runs whose number differs from the current course are left out of the graph.

### Runs saved before this feature

- The first time a map's history is opened, it is filled from that map's best times, dated by the timestamp in each run's id.
- Gate times are found by following the run's ghost recording through the course. If they can't all be found in order (for example, after a crash), only the finish time is kept, and the run appears only for Start to Finish.
- Dates may be wrong for runs loaded from a file or carried over from the game's first version.

## The Progress panel

A panel below the settings, for the current map and settings.

```
Progress    From [Start v]  To [Finish v]    Across [Run number v]    [Clear history]
31 of 42 runs   First 1:28.40   Best 1:01.15   Typical 1:06.90   Last 10 runs: 2.30 s faster

Time | •
     | ━┓ •   •
     |  ┗━━┓•    •  •
     |     ┗━━━━┓ •    •
     |          ┗━━━━━━━━
     +--------------------- run
```

- **From** and **To** list the start, every gate of every lap, and the finish, numbered as on the game's display (gate 1 is the start line). The solar system tour lists its stops by name. **To** offers only gates after **From**. Both return to Start and Finish when the map changes.
- **Dots** are runs. A step line shows the best time so far, and another line shows the typical time: the median of the latest 10 runs over the stretch, drawn from the fifth run on.
- **Across** switches the horizontal axis between run number and date. Run numbers count every recorded run, so they don't change with the stretch.
- **Last 10 runs** compares the typical time now with the typical time 10 runs earlier, and shows "—" until there are 15 runs over the stretch.
- Runs far slower than the rest, such as those with crashes, are marked at the top edge so they don't flatten the graph.
- Pointing at a run shows its time, number, and date.
- With no runs yet, the panel says that times appear after the first gates are passed. If no run covers the stretch, it suggests a shorter one.
- The panel updates at each gate, and has a pin button and "?" help like the other panels.

## Storage

- The history stays in this browser's local storage, under its own key prefix. That prefix must not begin with the best-times prefix (`relativistic-flight-v2-`), which "Share" scans.
- "Clear best times" leaves the history alone. "Clear history" asks first, clears only the current map and settings, and doesn't refill from the best times.
- "Share" and "Load" don't include the history.
- If storage is full or unavailable, the game still works and the panel says that new runs aren't being saved.

## Non-goals

- Comparing with other players, syncing between devices, or exporting the history.
- Showing gate times or gaps during the race.
- Recording runs that never pass the first gate after the start line.

## Anti-goals

- A pause or stutter in the game when a gate is passed.
- A graph in which quitting early looks like improvement.

## Left to the builder

- The recording rules, statistics, and ghost replay go in modules without storage or page access, next to `runs.ts`, with unit tests: crashes, changed settings, stretches, medians, and recovery from ghosts.
- The storage format, chart drawing, and exact cutoff for very slow runs.
- Colors follow the site's color style guide. The graph has no caption.
- Update the page's "Race clocks and best times" section to describe the history.
