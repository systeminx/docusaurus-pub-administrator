---
title: "Configure Email Sender Notification"
sidebar_position: 3
last_update:
  date: 2025-08-12
---
# Configure Email Sender Notification

Administrators will receive email notifications to review any reported emails. To enable these notifications, you need to configure PhishAway with your organization's email server and specify a sender email address. PhishAway users will receive notifications from the same configured email sender when their reported emails are received.

## Use Simple Mail Transfer Protocol (SMTP) to send emails

PhishAway Portal lets you personalize your email settings to suit your requirements. One essential setting you can configure is **SMTP** (Simple Mail Transfer Protocol), which dictates how PhishAway communicates with your email server. You should use this setting to manage email notifications or ensure PhishAway can efficiently send emails through your chosen email server.

**To use Simple Mail Transfer Protocol (SMTP) to send emails**

1.  Go to **Settings** → **Email Notification** on the main navigation bar.
    
    ![](/img/pub-phishaway34.png)
    
2.  Fill in the details: 
    
    <table style="width: 85%;"><colgroup><col /> <col /></colgroup><thead><tr><th>Item</th><th>Description</th></tr></thead><tbody><tr><td style="font-weight: normal;">Server</td><td style="font-weight: normal;">Enter the address of your SMTP server. This server is responsible for sending out your email notifications.</td></tr><tr><td style="font-weight: normal;">Port</td><td style="font-weight: normal;">Specifies the connection port for your SMTP server. Generally, port 25 and 587 can be used to send emails.</td></tr><tr><td style="font-weight: normal;">Encryption Type</td><td style="font-weight: normal;"><p>Select the appropriate <b>Encryption Type</b> that your SMTP server requires.</p><p>STARTTLS is suitable for scenarios where you want to enhance the security of email communications without relying on end-to-end encryption. It's a good option when you're sending emails to recipients with unknown or varying security configurations.</p><p>Consider using SSL/ TLS when you have control over both your email server and the recipient's email server. This is particularly important for sensitive information or confidential emails, such as financial data or personal information.</p></td></tr><tr><td style="font-weight: normal;"><p>Email</p></td><td style="font-weight: normal;">Provide your full email address in the <b>Email</b> field. This is the address from which PhishAway will send notifications.</td></tr><tr><td style="font-weight: normal;">Password</td><td style="font-weight: normal;">Enter your email account password in the <b>Password</b> field. This ensures the secure transmission of email notifications.</td></tr></tbody></table>
    
3.  Click Apply.
    
    The notification panel at the bottom of the page indicates the **SMTP** was configured successfully.
    

[Back to top](#top)
