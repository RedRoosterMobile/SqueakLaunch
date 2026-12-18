export let language = 'en';

export function setLanguage(value) {
  language = value === 'de' ? 'de' : 'en';
}

export function t(english, german = messages[english]) {
  return language === 'de' && typeof german === 'string' ? german : english;
}

export const germanHints = [
  'Wähle ▲ (Taste 1). Klicke auf das Feld, auf dem die Maus direkt unter der Rakete vorbeiläuft. Drücke dann Start (Leertaste).',
  'Beide Mäuse landen auf derselben Außenbahn. Mit denselben Pfeilen kannst du beide durchs Labyrinth lotsen.',
  'Die Katze patrouilliert rechts. Die Abkürzung führt direkt zu ihr. Findest du einen sichereren Weg?',
  'Pfeile lenken auch Katzen um. In der kleinen Nische lässt sich bestimmt gut dösen.',
  'Dieses Labyrinth kennst du schon. Diesmal schleicht drinnen eine Katze herum. Halte sie auf, bevor sie deinen Pfeilen folgt.',
  'Drei Mäuse, zwei Katzen, zwei Raketen. Beschäftige die Katzen und halte die Wege frei.',
  'Zwei Mäuse können am selben Pfeil abbiegen, auch wenn sie aus entgegengesetzten Richtungen kommen.',
  'Behalte die Katzen auf beiden Bahnen im Auge. Zeigt ein Pfeil auf ein Hindernis, dreht sich das Tier im Uhrzeigersinn.',
  'Sechs Mäuse wollen in die Mitte. Kannst du beide Katzen vor den Kreuzungen umkehren lassen?',
];

const messages = {
  'First Launch': 'Erster Start',
  'The Long Way In': 'Der lange Weg',
  'Whisker Watch': 'Auf leisen Pfoten',
  'Cat Detour': 'Katzenumleitung',
  'Guarded Core': 'Bewachte Mitte',
  'Rush Hour': 'Stoßzeit',
  'Double Take': 'Doppelt hält besser',
  Corkscrew: 'Korkenzieher',
  'Four Corners': 'Vier Ecken',
  'PLAY MODE': 'SPIELMODUS',
  PLAYTEST: 'TESTLAUF',
  PLACEMENT: 'PLANUNG',
  RUNNING: 'LÄUFT',
  PAUSED: 'PAUSE',
  WON: 'GEWONNEN',
  LOST: 'VERLOREN',
  UNSAVED: 'UNGESPEICHERT',
  EDITING: 'BEARBEITUNG',
  Untitled: 'Ohne Titel',
  'My Level': 'Mein Level',
  Resume: 'Weiter',
  'LIFTOFF!': 'ABGEHOBEN!',
  'MISSION FAILED': 'MISSION GESCHEITERT',
  'Next Level ▶': 'Nächstes Level ▶',
  'Build your own ✎': 'Eigenes Level bauen ✎',
  Replay: 'Noch mal spielen',
  'Retry (keep arrows)': 'Mit Pfeilen neu starten',
  'Clear Arrows & Retry': 'Ohne Pfeile neu starten',
  '◀ Back to Editor': '◀ Zurück zum Editor',
  '★ Your draft (testing)': '★ Dein Entwurf (Test)',
  'A cat caught a mouse!': 'Eine Katze hat eine Maus gefangen!',
  'A cat got into a rocket!': 'Eine Katze ist in eine Rakete gelangt!',
  'CHOMP!': 'HAPS!',
  'HIJACKED!': 'GEKAPERT!',
  'Unknown direction.': 'Unbekannte Richtung.',
  'Arrows can only go on empty floor tiles.': 'Pfeile passen nur auf freie Bodenfelder.',
  'Reset to edit arrows.': 'Zum Ändern der Pfeile bitte zurücksetzen.',
  'Reset — arrows kept. Adjust them and press Start.': 'Zurückgesetzt. Passe deine Pfeile an und drücke Start.',
  'Arrows cleared.': 'Pfeile gelöscht.',
  'Reset first to change arrows.': 'Setze das Level zurück, um Pfeile zu ändern.',
  'Level over — press Reset to try again.': 'Level beendet. Drücke „Zurücksetzen“ für einen neuen Versuch.',
  'Arrows are locked while running. Press R to reset.': 'Die Pfeile sind gesperrt. Drücke R zum Zurücksetzen.',
  'Arrow removed and refunded.': 'Pfeil entfernt und zurück in den Vorrat gelegt.',
  'Fix the listed problems before testing.': 'Behebe vor dem Testen die aufgeführten Probleme.',
  'Playtesting your draft. Use "Back to Editor" to keep editing.': 'Du testest deinen Entwurf. Mit „Zurück zum Editor“ kannst du weiterarbeiten.',
  'New blank level.': 'Neues leeres Level.',
  'Only valid levels can be exported — see the problems listed.': 'Behebe vor dem Export die aufgeführten Probleme.',
  'Start a new level? Your unsaved draft will be lost.': 'Neues Level erstellen? Dein ungespeicherter Entwurf geht verloren.',
  'Importing will replace your unsaved draft.': 'Der Import ersetzt deinen ungespeicherten Entwurf.',
  '✔ Valid level — ready to test or export.': '✔ Level gültig. Du kannst es testen oder exportieren.',
  'Draft is incomplete (editing is fine):': 'Dein Entwurf ist noch unvollständig. Du kannst weiterarbeiten.',
  '● Unsaved changes (export to save)': '● Ungespeicherte Änderungen (zum Speichern exportieren)',
  'Export Level': 'Level exportieren',
  'Import Level': 'Level importieren',
  Close: 'Schließen',
  Cancel: 'Abbrechen',
  Import: 'Importieren',
  Copy: 'Kopieren',
  'Download JSON': 'JSON herunterladen',
  'Copy this JSON or download it as a file. You can import it again later.': 'Kopiere den JSON-Text oder lade ihn als Datei herunter. Du kannst das Level später wieder importieren.',
  'Download started.': 'Download gestartet.',
  'Copied to clipboard!': 'In die Zwischenablage kopiert!',
  'Clipboard unavailable — the text is selected; press Ctrl/Cmd+C to copy it.': 'Zwischenablage nicht verfügbar. Kopiere den markierten Text mit Strg/Cmd+C.',
  'Paste level JSON below or choose a .json file. Your draft is only replaced if the level is valid.': 'Füge den JSON-Text ein oder wähle eine .json-Datei. Nur ein gültiges Level ersetzt deinen Entwurf.',
  'File loaded — press Import to validate and load it.': 'Datei gelesen. Klicke zum Prüfen und Laden auf „Importieren“.',
  'Could not read that file.': 'Datei konnte nicht gelesen werden.',
  'Paste some JSON or choose a file first.': 'Füge zuerst JSON ein oder wähle eine Datei.',
};

export const directions = { up: 'oben', right: 'rechts', down: 'unten', left: 'links' };
for (const [dir, name] of Object.entries(directions)) {
  messages[`No ${dir} arrows left.`] = `Keine Pfeile nach ${name} mehr übrig.`;
}

export function victoryText(mice, arrows) {
  return t(
    `${mice === 1 ? 'The mouse is' : `All ${mice} mice are`} safe — solved with ${arrows} arrow${arrows === 1 ? '' : 's'}.`,
    `${mice === 1 ? 'Die Maus ist' : `Alle ${mice} Mäuse sind`} in Sicherheit! Gelöst mit ${arrows} ${arrows === 1 ? 'Pfeil' : 'Pfeilen'}.`,
  );
}
