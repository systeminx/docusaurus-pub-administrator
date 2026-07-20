---
title: "Planning the Installation"
sidebar_position: 1
last_update:
  date: 2025-08-08
---
# Planning the Installation

## Installation Package

Installation Package contains the installer, and the config.ini file as the configuration file. A sample of the installation package is shown below.

![](/img/configuration.png)

## Configuring the Installation Package

**To configure the PhishAway Installation Package**

1.  Navigate to the installer folder and double-click on config.ini file.
    
2.  Under \[Config\], specify the following fields:
    
    <table style="width: 100%;margin-left: 0;margin-right: auto;"><colgroup><col /> <col /></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td>ServerUrl</td><td>Indicates the URL of the server that PhishAway must connect to. If your setup requires PhishAway to communicate with a specific server, please provide that server’s URL here to ensure proper connectivity.</td></tr><tr><td>SafeLabel</td><td rowspan="2"><p rowspan="2">Customize the wording of the "Safe" and "Malicious" labels displayed in Outlook. You can align the labels with your organization's terminology or preferences.</p><p rowspan="2"><img src="/img/configuration2.png" /></p></td></tr><tr><td>MaliciousLabel</td></tr><tr><td>DefaultHideTaskPane</td><td><p>Controls the visibility of the PhishAway's taskpane in Outlook. Set the value to 0 if you want the taskpane to remain visible. To have the taskpane hidden by default, set the value to 1. When set to 1, the taskpane will always be hidden but can be accessed by clicking the <b>Show Scan Result</b> button in the ribbon.</p><p><img src="/img/configuration3.png" style="width: 70%;" /></p></td></tr></tbody></table>
    
    ![](/img/configuration1.png)
    
3.  Save and close the updated conf.ini file.
    
4.  Install the PhishAway software.
