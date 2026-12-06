// German texts of the site. German is the source language: every other dictionary has exactly
// this shape (`satisfies Dictionary`) and is translated from it. Texts are plain data because the
// root loader passes them to the page; placeholders such as {phone} are filled in by fill().

export const de = {
  common: {
    callNumber: "{phone} anrufen",
  },
  errors: {
    notFoundTitle: "Seite nicht gefunden",
    errorTitle: "Fehler",
    notFoundHeading: "Diese Seite gibt es nicht.",
    errorHeading: "Die Seite konnte nicht geladen werden.",
    help: "{home} oder {call}.",
    home: "Zur Startseite",
  },
};
