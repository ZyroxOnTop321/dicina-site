<?php

/* =========================
   ROBUSTESSE
   Empêche tout warning/notice PHP de venir
   polluer la réponse JSON (ex: mail() qui échoue
   en local sans serveur SMTP configuré).
========================= */

error_reporting(0);
ini_set('display_errors', '0');
ob_start();

header('Content-Type: application/json; charset=utf-8');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    ob_clean();
    echo json_encode([
        'success' => false,
        'message' => 'Méthode non autorisée.'
    ]);
    exit;
}


/* =========================
   DESTINATAIRE
========================= */

$to = 'communication@dicina.fr';


/* =========================
   RÉCUPÉRATION DES DONNÉES
========================= */

$name = trim($_POST['name'] ?? '');
$email = trim($_POST['email'] ?? '');
$phone = trim($_POST['phone'] ?? '');
$place = trim($_POST['place'] ?? '');
$subject = trim($_POST['subject'] ?? '');
$message = trim($_POST['message'] ?? '');


/* =========================
   NOMS LISIBLES DES ÉTABLISSEMENTS
   (doit correspondre aux <option value="..."> du formulaire)
========================= */

$placeLabels = [
    'ferme' => 'Ferme DICINA',
    'laiterie' => 'Laiterie du Mont-Aiguille',
    'crest' => 'Boucherie DICINA — Crest',
    'grillon' => 'Boucherie DICINA — Grillon',
    'romans' => 'Boucherie DICINA — Romans-sur-Isère',
];


/* =========================
   VALIDATION
========================= */

if (
    empty($name) ||
    empty($email) ||
    empty($place) ||
    empty($subject) ||
    empty($message)
) {
    http_response_code(400);

    ob_clean();
    echo json_encode([
        'success' => false,
        'message' => 'Veuillez remplir tous les champs obligatoires.'
    ]);

    exit;
}


if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);

    ob_clean();
    echo json_encode([
        'success' => false,
        'message' => 'L’adresse e-mail n’est pas valide.'
    ]);

    exit;
}


/* =========================
   NETTOYAGE
========================= */

$name = htmlspecialchars($name, ENT_QUOTES, 'UTF-8');
$email = filter_var($email, FILTER_SANITIZE_EMAIL);
$phone = htmlspecialchars($phone, ENT_QUOTES, 'UTF-8');
$placeLabel = $placeLabels[$place] ?? $place;
$place = htmlspecialchars($place, ENT_QUOTES, 'UTF-8');
$placeLabel = htmlspecialchars($placeLabel, ENT_QUOTES, 'UTF-8');
$subject = htmlspecialchars($subject, ENT_QUOTES, 'UTF-8');
$message = htmlspecialchars($message, ENT_QUOTES, 'UTF-8');


/* =========================
   OBJET DU MAIL
========================= */

$mailSubject = '[DICINA] ' . $placeLabel . ' — ' . $subject;


/* =========================
   CONTENU DU MAIL
========================= */

$mailBody = "Nouvelle demande depuis le site DICINA\n\n";

$mailBody .= "Établissement : " . $placeLabel . "\n";
$mailBody .= "Sujet : " . $subject . "\n\n";

$mailBody .= "Nom / Prénom : " . $name . "\n";
$mailBody .= "E-mail : " . $email . "\n";
$mailBody .= "Téléphone : " . ($phone ?: 'Non renseigné') . "\n\n";

$mailBody .= "Message :\n";
$mailBody .= $message . "\n";


/* =========================
   EN-TÊTES
========================= */

$headers = [];

$headers[] = 'From: DICINA <communication@dicina.fr>';
$headers[] = 'Reply-To: ' . $email;
$headers[] = 'MIME-Version: 1.0';
$headers[] = 'Content-Type: text/plain; charset=UTF-8';


/* =========================
   ENVOI
========================= */

$sent = mail(
    $to,
    $mailSubject,
    $mailBody,
    implode("\r\n", $headers)
);


/* =========================
   RÉPONSE
========================= */

if ($sent) {

    ob_clean();
    echo json_encode([
        'success' => true,
        'message' => 'Votre demande a bien été envoyée.'
    ]);

} else {

    http_response_code(500);

    ob_clean();
    echo json_encode([
        'success' => false,
        'message' => 'Impossible d’envoyer votre demande pour le moment.'
    ]);

}