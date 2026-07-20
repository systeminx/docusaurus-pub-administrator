---
title: "Manage PhishAway Users"
sidebar_position: 1
last_update:
  date: 2024-05-27
---
# Manage PhishAway Users

**Users** are individuals who are included in SecureAge PhishAway protection. These individuals can be chosen to serve as administrators of the system.

Jump to:

[Understanding User Information](#Users)

[View Users' Information](#View)

[Refresh Users' Information](#Refresh)

[Remove Users' Information](#Remove)

* * *

## User Information

See the images below for analyzing user information in PhishAway Portal.

<table style="width: 93%;"><colgroup><col /></colgroup><tbody><tr><td><p><img src="/img/p-users3.png" style="width: 90%;" /></p><img src="/img/p-users1.png" style="width: 80%;" /><table style=""><colgroup><col style="width: 42px;" /> <col /></colgroup><tbody><tr><td><img src="/img/A.png" style="width: 30px;" /></td><td style="line-height: 30px;padding-left: 5px;padding-right: 10px;padding-top: 2px;padding-bottom: 2px;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #0b5cbf;"><strong>Groups</strong>: These are the groups to which this user belongs. They can be either Active Directory Groups or Dynamic Groups created within the PhishAway Portal.</td></tr><tr><td><img src="/img/B.png" style="width: 30px;" /></td><td style="line-height: 30px;padding-left: 5px;padding-right: 10px;padding-top: 2px;padding-bottom: 2px;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #0b5cbf;"><strong>Auto Protect</strong>: It safeguards groups of users by automatically scanning their emails and flagging any malicious ones.</td></tr><tr><td><img src="/img/C.png" style="width: 30px;" /></td><td style="line-height: 30px;padding-left: 5px;padding-right: 10px;padding-top: 2px;padding-bottom: 2px;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #0b5cbf;"><strong>Set Date Range</strong>: The date range for displaying the detection statistics of the user's emails.</td></tr><tr><td><img src="/img/D.png" style="width: 30px;" /></td><td style="line-height: 30px;padding-left: 5px;padding-right: 10px;padding-top: 2px;padding-bottom: 2px;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #0b5cbf;"><strong>Risk Score</strong>: The percentage representation user vulnerability to phishing attacks. Risk score status icon highlights Low, Medium, or High.</td></tr><tr><td><img src="/img/E.png" style="width: 30px;" /></td><td style="line-height: 30px;padding-left: 5px;padding-right: 10px;padding-top: 2px;padding-bottom: 2px;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #0b5cbf;"><strong>Accuracy</strong>: The accuracy of PhishAway's detection is represented as a percentage, calculated by dividing the number of correct scans by the total reported emails.</td></tr><tr><td><img src="/img/F.png" style="width: 30px;" /></td><td style="line-height: 30px;padding-left: 5px;padding-right: 10px;padding-top: 2px;padding-bottom: 2px;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #0b5cbf;"><strong>Detected Threats</strong>: A collection of emails has been identified as phishing threats by PhishAway's scan.</td></tr><tr><td><img src="/img/G.png" style="width: 30px;" /></td><td style="line-height: 30px;padding-left: 5px;padding-right: 10px;padding-top: 2px;padding-bottom: 2px;"><strong>Email Reported</strong>: A collection of emails has been reported by user.</td></tr></tbody></table></td></tr></tbody></table>

[Back to top](#top)

## View Users' Information

**To view users' information**

1.  Go to Management → Users on the main navigation bar.
    
    ![](/img/access-mgmt-users.png)
    
2.  Choose the user whose details you wish to view.
    
    ![](/img/pa-search-user2.png)
    
    The right information pane appears; you can see the groups assigned to the user and the total risk score.
    
    ![](/img/pa-users.png)
    

[Back to top](#top)

## Refresh Users' Information

**To refresh users' information**

1.  Go to Management → Users on the main navigation bar.
    
    ![](/img/access-mgmt-users.png)
    
2.  To refresh the users reflected in the grid, click Refresh on the top right of the page.
    
    ![](/img/p-users4.png)
    
    The notification panel at the bottom of the page indicates users grid was refreshed.
    

[Back to top](#top)

## Remove Users' Information

**To remove users' information**

1.  Remove the user from the Microsoft Entra ID or AD group that is used for importing users into SecureAge PhishAway.
    
2.  Follow the steps in [Refresh Users' Information](#Refresh) to update the users reflected in the grid.
    

[Back to top](#top)
