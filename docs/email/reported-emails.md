---
title: "Reported Emails"
sidebar_position: 3
last_update:
  date: 2025-08-14
---
# Reported Emails

**To view reported emails in PhishAway Portal**

1.  Go to **Emails** → **Reported** on the main navigation bar.
    
    ![](/img/pub-phishaway4.png)
    
    This is where you can view reported emails.
    

# Investigate Reported Emails

The Administrator is responsible for thoroughly reviewing each reported email to ascertain its safety or malicious intent. Upon confirmation of the email's status, whether safe or malicious, a notification email will be sent to the reported user. Grouped the same email can offer the administrator additional insight, as multiple reports of the same email as malicious increase the likelihood of its malicious nature. After confirming the status of a grouped email, notification emails will be sent to all users who reported it.

See the images below for analyzing email content in PhishAway Portal.

![](/img/investigate1.png)

<table style=""><colgroup><col style="width: 42px;" /> <col /></colgroup><tbody><tr><td><img src="/img/A.png" style="width: 30px;" /></td><td style="line-height: 30px;padding-left: 5px;padding-right: 10px;padding-top: 2px;padding-bottom: 2px;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #0b5cbf;"><strong>Scan result</strong>: Indicates the overall safety status of the email after it has been analyzed by SecureAge PhishAway.</td></tr><tr><td><img src="/img/B.png" style="width: 30px;" /></td><td style="line-height: 30px;padding-left: 5px;padding-right: 10px;padding-top: 2px;padding-bottom: 2px;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #0b5cbf;"><p><strong>Subject</strong>: Shows the subject line of the email.</p><p><strong>Sender</strong>: Displays the email address of the sender.</p><p><b>Sent Date</b>: The date the email was sent.</p><p><strong>Recipients</strong>: Lists the intended recipients of the email.</p><p><strong>Return Path</strong>: Indicates the return path of the email, which is used in email authentication and can sometimes differ from the sender’s address, revealing potential spoofing.</p><p><strong>Received</strong>: Shows the number of email servers through which the email passed. This can help in tracing the email's journey across the internet.</p></td></tr><tr><td><img src="/img/C.png" style="width: 30px;" /></td><td style="line-height: 30px;padding-left: 5px;padding-right: 10px;padding-top: 2px;padding-bottom: 2px;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #0b5cbf;"><p>An email header is like a digital passport accompanying an email on its journey. It contains an array of technical details that give insight into the email's origin, path, and authenticity.</p><p>The header includes information about the sender and recipient's email addresses, the servers the email passed through (listed under 'Received'), timestamps of the email's journey, authentication details like SPF (Sender Policy Framework), DKIM (DomainKeys Identified Mail), and DMARC (Domain-based Message Authentication, Reporting, and Conformance) records.</p></td></tr></tbody></table>

[Back to top](#top)

## Analyze emails and label them as safe or malicious.

**To analyze emails and label them as safe or malicious.**

1.  Go to **Emails** →**Reported** tab on the main navigation bar.
    
    ![](/img/pub-phishaway4.png)
    
    This is where you can view detected emails.
    
2.  Select an email.
    
    The right information pane appears and you can see the details of the Detected email.
    
3.  Evaluate the email information on the right information pane.
    
    On the **Review This Email As** drop-down menu at the top right, classify email as **Safe** or **Malicious**, depending on their content and sender.
    
    ![](/img/pub-phishaway37.png)
    
4.  Confirm whether the email is safe or malicious, and click **Yes** when prompted.
    
    The notification panel at the bottom of the page indicates the selected email is safe or malicious.
    

[Back to top](#top)
