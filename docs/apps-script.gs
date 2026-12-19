/**
 * RSVP + Wishes backend for Royal Lily Wedding (Google Apps Script).
 *
 * Setup (per client Google Sheet):
 *   1. Create a Google Sheet -> Extensions -> Apps Script.
 *   2. Paste this file, replacing default code, and Save.
 *   3. Deploy -> New deployment -> Type: "Web app"
 *        Execute as: Me
 *        Who has access: Anyone
 *   4. Copy the Web app URL (/exec) and set `SHEETS_CONFIG.endpoint` in `src/data/weddingContent.ts`.
 *   5. Share the Google Sheet link directly with the client so they can track guests & wishes in real time.
 */

var RSVP_HEADERS = ['Received', 'Name', 'Attendance', 'Guests', 'Message', 'Page'];
var WISH_HEADERS = ['Received', 'Name', 'Message', 'Page'];
var SHOW_WISHES = true;
var MAX_WISHES = 30;

function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);
    var data = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var now = new Date();

    if (data.type === 'rsvp') {
      var name = clean_(data.name, 80);
      if (!name) return json_({ ok: false, error: 'Name is required.' });
      var attendance = data.attendance === 'attending' ? 'attending' : 'declined';
      var guests =
        attendance === 'attending'
          ? Math.max(1, Math.min(20, parseInt(data.guests, 10) || 1))
          : 0;
      sheet_(ss, 'RSVP', RSVP_HEADERS).appendRow([
        now,
        name,
        attendance,
        guests,
        clean_(data.message, 500),
        clean_(data.page, 200),
      ]);
      return json_({ ok: true });
    }

    if (data.type === 'wish') {
      var wishName = clean_(data.name, 60);
      var wish = clean_(data.message, 400);
      if (!wishName || !wish) {
        return json_({ ok: false, error: 'Name and message are required.' });
      }
      sheet_(ss, 'Wishes', WISH_HEADERS).appendRow([
        now,
        wishName,
        wish,
        clean_(data.page, 200),
      ]);
      return json_({ ok: true });
    }

    return json_({ ok: false, error: 'Unknown request type.' });
  } catch (err) {
    return json_({ ok: false, error: 'Server error.' });
  } finally {
    try {
      lock.releaseLock();
    } catch (ignore) {}
  }
}

function doGet(e) {
  if (!SHOW_WISHES || !e || !e.parameter || e.parameter.action !== 'wishes') {
    return json_([]);
  }
  var sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Wishes');
  if (!sh || sh.getLastRow() < 2) return json_([]);
  var rows = sh.getRange(2, 1, sh.getLastRow() - 1, 3).getValues();
  var out = rows
    .reverse()
    .slice(0, MAX_WISHES)
    .map(function (r) {
      return {
        date: Utilities.formatDate(
          new Date(r[0]),
          Session.getScriptTimeZone(),
          'yyyy-MM-dd'
        ),
        name: String(r[1]),
        message: String(r[2]),
      };
    });
  return json_(out);
}

function sheet_(ss, name, headers) {
  var sh = ss.getSheetByName(name);
  if (!sh) {
    sh = ss.insertSheet(name);
    sh.appendRow(headers);
    sh.setFrozenRows(1);
  }
  return sh;
}

function clean_(v, max) {
  var s = String(v == null ? '' : v)
    .replace(/[\u0000-\u001f]+/g, ' ')
    .trim()
    .slice(0, max);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(
    ContentService.MimeType.JSON
  );
}
