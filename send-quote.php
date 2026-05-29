<?php
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    // Sanitize and retrieve form data
    $name = htmlspecialchars(trim($_POST['name']));
    $email = htmlspecialchars(trim($_POST['email']));
    $phone = htmlspecialchars(trim($_POST['phone']));

    // Handle multi-select checkbox values
    $services = isset($_POST['services']) ? $_POST['services'] : [];
    $selectedServices = implode(", ", array_map('htmlspecialchars', $services));

    // Email details
    $to = "jebasheelapaul@gmail.com";
    $subject = "New Quote Request";
    $message = "You have received a new quote request:\n\n"
             . "Name: $name\n"
             . "Email: $email\n"
             . "Phone: $phone\n"
             . "Services: $selectedServices\n";

    $headers = "From: nexusg.net@gmail.com" . "\r\n" .
               "Reply-To: $email" . "\r\n" .
               "X-Mailer: PHP/" . phpversion();

    // Display output
    $success = mail($to, $subject, $message, $headers);

    // HTML Output
    echo '<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Thank You</title>
    <style>
        body {
            margin: 0;
            padding: 0;
            font-family: Roboto Serif;
            background-color: #FFE500;
            display: flex;
            justify-content: center;
            align-items: center;
            height: 100vh;
            text-align: center;
        }
        .container {
            max-width: 600px;
            padding: 20px;
        }
        img {
            max-width: 150px;
            margin-bottom: 20px;
        }
        .back-link {
            display: inline-block;
            margin-top: 20px;
            text-decoration: none;
            color: #000;
            font-weight: bold;
        }
        .back-link:hover {
            text-decoration: underline;
        }
    </style>
</head>
<body>
    <div class="container">
        <img src="./Images/NEXUSG Logo.svg" alt="NexusG Logo">
        <h1>' . ($success ? 'Thank You!' : 'Oops!') . '</h1>
        <p>' . ($success ? 'Your request has been submitted successfully.' : 'Something went wrong. Please try again later.') . '</p>
        <a class="back-link" href="https://nexusg.net/">Go Back</a>
    </div>
</body>
</html>';
} else {
    echo '<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Invalid Request</title>
    <style>
        body {
            margin: 0;
            padding: 0;
            font-family: Roboto Serif;
            background-color: #FFE500;
            display: flex;
            justify-content: center;
            align-items: center;
            height: 100vh;
            text-align: center;
        }
        .container {
            max-width: 600px;
            padding: 20px;
        }
        img {
            max-width: 150px;
            margin-bottom: 20px;
        }
        .back-link {
            display: inline-block;
            margin-top: 20px;
            text-decoration: none;
            color: #000;
            font-weight: bold;
        }
        .back-link:hover {
            text-decoration: underline;
        }
    </style>
</head>
<body>
    <div class="container">
        <img src="./Images/NEXUSG Logo.svg" alt="NexusG Logo">
        <h1>Invalid Request</h1>
        <p>Please use the form to submit your quote.</p>
        <a class="back-link" href="https://nexusg.in/">Go Back</a>
    </div>
</body>
</html>';
}
?>
