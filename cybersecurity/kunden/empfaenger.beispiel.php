<?php
/* An wen gehen die Anfragen? Diese Datei als empfaenger.php speichern und ausfüllen.
   Sie bleibt auf dem Server: Besucher können nichts davon lesen. */
return [
    'empfaenger' => '',   // deine Adresse, dorthin gehen die Anfragen
    'absender'   => '',   // eine Adresse deiner eigenen Domain, z. B. 'webseite@example.com'

    /* Direkter Verkauf über Stripe. Bleibt etwas leer, können Kunden den Kauf trotzdem anfragen,
       und du schickst Rechnung und Dateien selbst. */
    'stripe_schluessel' => '',     // erst 'sk_test_…' zum Ausprobieren, dann 'sk_live_…'
    'preis'             => null,   // Endpreis für den Code, z. B. 149.00
    'waehrung'          => 'EUR',  // EUR oder CHF
];
