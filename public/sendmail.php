<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");

$site_owners_email = 'info@kavyaproductions.com';

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $name = isset($_POST['name']) ? strip_tags(trim($_POST['name'])) : '';
    $email = isset($_POST['email']) ? filter_var(trim($_POST['email']), FILTER_SANITIZE_EMAIL) : '';
    $subject = isset($_POST['_subject']) ? trim($_POST['_subject']) : 'New Website Form Submission';
    
    $phone = isset($_POST['phone']) ? trim($_POST['phone']) : '';
    $service = isset($_POST['service']) ? trim($_POST['service']) : '';
    $concept = isset($_POST['concept']) ? trim($_POST['concept']) : '';
    $message = isset($_POST['message']) ? trim($_POST['message']) : '';

    $email_content = "You have received a new message from your website form.\n\n";
    if (!empty($name)) $email_content .= "Name: $name\n";
    if (!empty($email)) $email_content .= "Email: $email\n";
    if (!empty($phone)) $email_content .= "Phone: $phone\n";
    if (!empty($service)) $email_content .= "Service requested: $service\n";
    if (!empty($concept)) $email_content .= "Production concept: $concept\n";
    if (!empty($message)) $email_content .= "Message:\n$message\n";

    // Standard headers to prevent spam
    $headers  = "MIME-Version: 1.0" . "\r\n";
    $headers .= "Content-type: text/plain; charset=utf-8" . "\r\n";
    
    // To prevent spam, the From address should be a verified email on your server.
    // Since Hostinger mail is info@kavyaproductions.com, we use it as the Sender.
    $from_email = 'info@kavyaproductions.com';
    $headers .= "From: Kavya Productions <" . $from_email . ">\r\n";
    
    // Reply-To ensures that when you click "Reply", it replies to the person who filled the form
    if (!empty($email) && filter_var($email, FILTER_VALIDATE_EMAIL)) {
        if (!empty($name)) {
            $headers .= "Reply-To: " . $name . " <" . $email . ">\r\n";
        } else {
            $headers .= "Reply-To: " . $email . "\r\n";
        }
    }
    
    $headers .= "X-Mailer: PHP/" . phpversion();
    // Return-Path is often required for bounce handling.
    $headers .= "Return-Path: " . $from_email . "\r\n";

    if (mail($site_owners_email, $subject, $email_content, $headers)) {
        echo json_encode(["status" => "success", "message" => "Message sent successfully."]);
    } else {
        http_response_code(500);
        echo json_encode(["status" => "error", "message" => "Failed to send message."]);
    }
} else {
    http_response_code(405);
    echo json_encode(["status" => "error", "message" => "Invalid request method."]);
}
?>
