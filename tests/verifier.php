
<?php
// Verification de la structure HTML et des scripts du projet.

$html = file_get_contents(__DIR__ . '/../index.html');
$css  = file_get_contents(__DIR__ . '/../style.css');
$js   = file_get_contents(__DIR__ . '/../script.js');

if ($html === false || $css === false || $js === false) {
    exit(1);
}

if (strpos($html, 'id="btn-ajouter"') === false) exit(1);
if (strpos($js, 'ajouterTache') === false) exit(1);

echo "OK : structure et scripts verifies.\n";

exit(0);
