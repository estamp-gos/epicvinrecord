const fs = require('fs');
const path = require('path');

const files = [
  'index.html',
  'license-plate-lookup/index.html',
  'price/index.html',
  'sample-vehicle-history-report/index.html',
  'vin-decoder/index.html'
];

files.forEach(relPath => {
  const filePath = path.join(__dirname, '..', relPath);
  let content = fs.readFileSync(filePath, 'utf8');
  const originalLen = content.length;

  // 1. Domain replacements (escaped and unescaped)
  content = content.replace(/https:\\\/\\\/epicvinrecord\.com\\\//g, 'https:\\/\\/epicvinpro.store\\/');
  content = content.replace(/https:\\\/\\\/epicvinrecord\.com/g, 'https:\\/\\/epicvinpro.store');
  content = content.replace(/https:\/\/epicvinrecord\.com\//g, 'https://epicvinpro.store/');
  content = content.replace(/https:\/\/epicvinrecord\.com/g, 'https://epicvinpro.store');
  content = content.replace(/https:\/\/www\.epicvinrecord\.com\//g, 'https://epicvinpro.store/');
  content = content.replace(/https:\/\/www\.epicvinrecord\.com/g, 'https://epicvinpro.store');
  content = content.replace(/https:\/\/epicvin\.uk/g, 'https://epicvinpro.store');
  content = content.replace(/info@epicvinrecord\.com/g, 'info@epicvinpro.store');

  // 2. Cookie domain and session domain
  content = content.replace(/domain=\.epicvinrecord\.com;/g, 'domain=.epicvinpro.store;');
  content = content.replace(/data-state_cookie_domain="epicvinrecord\.com"/g, 'data-state_cookie_domain="epicvinpro.store"');
  content = content.replace(/window\.sessionDomain = 'epicvinrecord\.com';/g, "window.sessionDomain = 'epicvinpro.store';");

  // 3. Logo image replacements
  content = content.replace(/img2\/epicvin-logos\/logo\.png/g, 'img2/epicvinpro-logos/epicvinpro-logo.png');
  content = content.replace(/alt="EpicVINrecord UK Logo"/g, 'alt="EpicVin Pro Logo"');
  content = content.replace(/alt="EpicVINrecord Logo"/g, 'alt="EpicVin Pro Logo"');

  // 4. Structured data & titles
  content = content.replace(/EpicVINrecord - Vehicle History Reports & VIN Check/g, 'EpicVin Pro - Vehicle History Reports & VIN Check');
  content = content.replace(/<title>License Plate Lookup \| EpicVINrecord<\/title>/g, '<title>License Plate Lookup | EpicVin Pro</title>');
  content = content.replace(/<title>Vehicle History Report Pricing \| EpicVINrecord<\/title>/g, '<title>Vehicle History Report Pricing | EpicVin Pro</title>');
  content = content.replace(/<title>VIN Decoder \| EpicVINrecord<\/title>/g, '<title>VIN Decoder | EpicVin Pro</title>');
  content = content.replace(/<title>Sample Vehicle History Report \| EpicVINrecord<\/title>/g, '<title>Sample Vehicle History Report | EpicVin Pro</title>');

  // 5. Packages
  content = content.replace(/'EpicVIN Basic Report'/g, "'EpicVin Pro Basic Report'");
  content = content.replace(/'EpicVIN Standard Report'/g, "'EpicVin Pro Standard Report'");
  content = content.replace(/'EpicVIN Premium Report'/g, "'EpicVin Pro Premium Report'");

  // 6. User-facing text replacements
  content = content.replace(/Check your vehicle history report with EpicVIN\./g, 'Check your vehicle history report with EpicVin Pro.');
  content = content.replace(/How to find my car's usage history with EpicVINrecord Vehicle History\?/g, "How to find my car's usage history with EpicVin Pro Vehicle History?");
  content = content.replace(/Quick walkthrough of EpicVIN:/g, 'Quick walkthrough of EpicVin Pro:');
  content = content.replace(/What is an EpicVINrecord Vehicle History Report\?/g, 'What is an EpicVin Pro Vehicle History Report?');
  content = content.replace(/Every day EpicVINrecord provides millions of customers/g, 'Every day EpicVin Pro provides millions of customers');
  content = content.replace(/EpicVINrecord reports are available only to the vehicle owner\./g, 'EpicVin Pro reports are available only to the vehicle owner.');
  content = content.replace(/Do EpicVINrecord reports have information on every vehicle\?/g, 'Do EpicVin Pro reports have information on every vehicle?');
  content = content.replace(/EpicVINrecord boasts an absolutely massive amount of data/g, 'EpicVin Pro boasts an absolutely massive amount of data');
  content = content.replace(/EpicVINrecord provides reports for vehicles/g, 'EpicVin Pro provides reports for vehicles');
  content = content.replace(/EpicVINrecord drastically reduces your chances/g, 'EpicVin Pro drastically reduces your chances');
  content = content.replace(/At EpicVINrecord you can use the VIN number/g, 'At EpicVin Pro you can use the VIN number');
  content = content.replace(/Get EpicVINrecord/g, 'Get EpicVin Pro');
  content = content.replace(/alt="Mobile version of EpicVIN"/g, 'alt="Mobile version of EpicVin Pro"');
  content = content.replace(/Share EpicVINrecord/g, 'Share EpicVin Pro');
  content = content.replace(/text=Check%20your%20vehicle%20history%20with%20EpicVIN/g, 'text=Check%20your%20vehicle%20history%20with%20EpicVin%20Pro');
  content = content.replace(/subject=Check%20out%20EpicVIN/g, 'subject=Check%20out%20EpicVin%20Pro');
  content = content.replace(/an EpicVINrecord Vehicle History Report/g, 'an EpicVin Pro Vehicle History Report');
  content = content.replace(/EpicVINrecord is an approved NMVTIS data provider\./g, 'EpicVin Pro is an approved NMVTIS data provider.');
  content = content.replace(/What Customers Say About EpicVINrecord/g, 'What Customers Say About EpicVin Pro');
  content = content.replace(/EpicVINrecord through the eyes of our customers/g, 'EpicVin Pro through the eyes of our customers');
  content = content.replace(/from your EpicVINrecord report\./g, 'from your EpicVin Pro report.');
  content = content.replace(/EpicVINrecord is now where I choose to go/g, 'EpicVin Pro is now where I choose to go');
  content = content.replace(/"EpicVINrecord delivered/g, '"EpicVin Pro delivered');
  content = content.replace(/I put EpicVINrecord in my/g, 'I put EpicVin Pro in my');
  content = content.replace(/"EpicVINrecord was extremely/g, '"EpicVin Pro was extremely');
  content = content.replace(/"I found EpicVINrecord features/g, '"I found EpicVin Pro features');
  content = content.replace(/About EpicVIN/g, 'About EpicVin Pro');
  content = content.replace(/epicvinrecord Vehicle History Reports\. All Rights Reserved\./g, 'EpicVin Pro Vehicle History Reports. All Rights Reserved.');
  content = content.replace(/epicvinrecord VIN Reports\. All Rights Reserved\./g, 'EpicVin Pro VIN Reports. All Rights Reserved.');
  content = content.replace(/acceptance of epicvinrecord's/g, "acceptance of EpicVin Pro's");
  content = content.replace(/operated by epicvinrecord/g, 'operated by EpicVin Pro');

  // 7. Structured JSON "name": "EpicVIN"
  content = content.replace(/"name": "EpicVIN"/g, '"name": "EpicVin Pro"');

  // Write updated file
  fs.writeFileSync(filePath, content, 'utf8');
  console.log(`Updated ${relPath} (diff bytes: ${content.length - originalLen})`);
});

