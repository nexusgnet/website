<?php
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    // Retrieve form data
    $logo_text = htmlspecialchars(trim($_POST['logo_text']));
    $business_card_text = htmlspecialchars(trim($_POST['business_card_text']));
    $business_card_tagline = htmlspecialchars(trim($_POST['business_card_tagline']));
    $sign_board_address = htmlspecialchars(trim($_POST['sign_board_address']));
    $brochure_text = htmlspecialchars(trim($_POST['brochure_text']));
    $name = htmlspecialchars(trim($_POST['additional_name']));
    $phone = htmlspecialchars(trim($_POST['additional_phone']));
    $email = htmlspecialchars(trim($_POST['additional_email']));
    $additional_notes = htmlspecialchars(trim($_POST['additional_notes']));

    // Admin email
    $adminEmail = "jebasheelapaul@gmail.com";

    // Email subject and message for admin
    $adminSubject = "New Wizard Form Submission by $name";
    $adminMessage = "
    A new submission has been received:

    Logo Text: $logo_text
    Business Card Text: $business_card_text
    Business Card Tagline: $business_card_tagline
    Sign Board Address: $sign_board_address
    Brochure Text: $brochure_text
    Name: $name
    Phone: $phone
    Email: $email
    Additional Notes: $additional_notes
    ";

    // Send email to admin
    $adminHeaders = "From: $email\r\n" .
                    "Reply-To: $email\r\n" .
                    "Content-Type: text/plain; charset=UTF-8\r\n";
    mail($adminEmail, $adminSubject, $adminMessage, $adminHeaders);

    // Email subject and message for user
    $userSubject = "Your Submission is Received!";
    $userMessage = "
    Dear $name,

    Thank you for submitting your request. Here are the details of your submission:

    Logo Text: $logo_text
    Business Card Text: $business_card_text
    Business Card Tagline: $business_card_tagline
    Sign Board Address: $sign_board_address
    Brochure Text: $brochure_text
    Additional Notes: $additional_notes

    Our team will get in touch with you shortly.

    Best regards,
    NexusG Team
    ";

    // Send email to user
    $userHeaders = "From: nexusg.net@gmail.com\r\n" .
                   "Reply-To: nexusg.net@gmail.com\r\n" .
                   "Content-Type: text/plain; charset=UTF-8\r\n";
    mail($email, $userSubject, $userMessage, $userHeaders);

    // Return success response
    echo json_encode(['status' => 'success', 'message' => 'Your submission has been successfully received.']);
    exit;
} else {
    // Invalid request method
    echo json_encode(['status' => 'error', 'message' => 'Invalid request method.']);
    exit;
}
?>
