<?php

$url =  $_SERVER['SERVER_NAME']; // Variable for URL to conditionaly loading mail configs

// Import PHPMailer classes into the global namespace
// These must be at the top of your script, not inside a function
use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\SMTP;
use PHPMailer\PHPMailer\Exception;

require 'PHPMailer/src/Exception.php';
require 'PHPMailer/src/PHPMailer.php';
require 'PHPMailer/src/SMTP.php';


// Instantiation and passing `true` enables exceptions
$mail = new PHPMailer(true);

try {

if($url == "localhost"){
// Comment following 'Server Settings' to work without SMTP credentials. Note: It will only work in Production    
//Server settings
    $mail->SMTPDebug = 0;                               // Enable verbose debug output
    //$mail->SMTPDebug = SMTP::DEBUG_SERVER;            // Enable verbose debug output
    $mail->isSMTP();                                    // Send using SMTP
    $mail->Host       = 'smtp.gmail.com';               // Set the SMTP server to send through
    $mail->SMTPAuth   = true;                           // Enable SMTP authentication
    $mail->Username   = 'renjithnks@gmail.com';         // SMTP username
    $mail->Password   = '';                // SMTP password
    $mail->SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS; // Enable TLS encryption; `PHPMailer::ENCRYPTION_SMTPS` encouraged
    $mail->Port       = 587;                            // TCP port to connect to, use 465 for `PHPMailer::ENCRYPTION_SMTPS` above

//Recipients
    $mail->setFrom('renjithnks@gmail.com', 'radixhr.com');
    $mail->addAddress('admin@radixhr.com', 'RadixHR Admin'); // Add a recipient
    $mail->addAddress('info@radixapps.com', 'RadixHR Info'); // Add a recipient
    $mail->addAddress('renjithnks@gmail.com', 'radixhr.com'); // Add a recipient
    //$mail->addAddress('ellen@example.com');                // Name is optional
    //$mail->addReplyTo('info@example.com', 'Information');
    //$mail->addCC('cc@example.com');
    //$mail->addBCC('bcc@example.com');

// Attachments
    //$mail->addAttachment('/var/tmp/file.tar.gz');         // Add attachments
    //$mail->addAttachment('/tmp/image.jpg', 'new.jpg');    // Optional name
}
else {
//Recipients
    $mail->setFrom('renjithnks@gmail.com', 'radixhr.com');
    $mail->addAddress('admin@radixhr.com', 'RadixHR Admin'); // Add a recipient
    $mail->addAddress('info@radixapps.com', 'RadixHR Info'); // Add a recipient
    $mail->addAddress('renjithnks@gmail.com', 'radixhr.com'); // Add a recipient
}

    // Content
    $mail->isHTML(true);                                  // Set email format to HTML
    
// Fields in the form
$bdname 							= $_POST['bdname']; 
$bdcompanyname = $_POST['bdcompanyname']; 
$bdmobile 					= $_POST['bdmobile']; 
$bdtelephone 		= $_POST['bdtelephone']; 
$bdemail 						= $_POST['bdemail']; 
    
	
$mail->Subject = 'Enquiry for Product Demo'; 
$mail->Body    = 
"<html> 
<body>
<h3 style='margin-bottom:20px;'>You have an enquiry for Product Demo. Details is as follows:</h3>
<table cellspacing='0' cellpadding='0'>
<tr>
<td style='background-color:#f5f5f5;padding:5px;width:150px;border:1px solid #cecece;'>Name</td>
<td style='background-color:#f5f5f5;padding:5px;width:350px;border:1px solid #cecece;'>$bdname</td>
</tr>
<tr>
<td style='background-color:#f5f5f5;padding:5px;width:150px;border:1px solid #cecece;'>Company Name</td>
<td style='background-color:#f5f5f5;padding:5px;width:350px;border:1px solid #cecece;'>$bdcompanyname</td>
</tr>
<tr>
<td style='background-color:#f5f5f5;padding:5px;width:150px;border:1px solid #cecece;'>Mobile</td>
<td style='background-color:#f5f5f5;padding:5px;width:350px;border:1px solid #cecece;'>$bdmobile</td>
</tr>
<tr>
<td style='background-color:#f5f5f5;padding:5px;width:150px;border:1px solid #cecece;'>Telephone</td>
<td style='background-color:#f5f5f5;padding:5px;width:350px;border:1px solid #cecece;'>$bdtelephone</td>
</tr>
<tr>
<td style='background-color:#f5f5f5;padding:5px;width:150px;border:1px solid #cecece;'>E-mail</td>
<td style='background-color:#f5f5f5;padding:5px;width:350px;border:1px solid #cecece;'>$bdemail</td>
</tr>
</table>
	</body>
	</html>";
$mail->AltBody = 'This is the body in plain text for non-HTML mail clients';
$mail->send();
echo 'Your Message has been sent';
} catch (Exception $e) {
echo "Message could not be sent. Mailer Error: {$mail->ErrorInfo}";
}
?>