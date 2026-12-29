function forwardParentSquareToBand() {
  const scriptProperties = PropertiesService.getScriptProperties();

  const BAND_ACCESS_TOKEN = scriptProperties.getProperty('BAND_ACCESS_TOKEN');;
  const BAND_KEY = scriptProperties.getProperty('BAND_KEY');
  
  const threads = GmailApp.search('from:parentsquare.com is:unread "posted in Fightin\' Roo Band"');

  for (let i = 0; i < threads.length; i++) {
    const messages = threads[i].getMessages();

    for (let j = 0; j < messages.length; j++) {
      const message = messages[j];

      if (message.isUnread()) {
        const subject = message.getSubject();
        const body = message.getPlainBody();
        let announcement_from = '';

        if (body.includes('Ayers posted in Fightin\' Roo Band')) {
          announcement_from = 'Mr. Ayers';
        } else if (body.includes('Good posted in Fightin\' Roo Band')) {
          announcement_from = 'Mr. Good';
        } else if (body.includes('Kleven posted in Fightin\' Roo Band')) {
          announcement_from = 'Mr. Kleven';
        } else {
          // Fallback if none of the names above are found
          announcement_from = 'Band Staff';
        }

        console.log(`Announcement from ${announcement_from}`);

        const postContent = `Announcement from ${announcement_from}\n${subject}\n\n${body}`;

        const url = 'https://openapi.band.us/v2.2/band/post/create';
        const payload = {
          'access_token': BAND_ACCESS_TOKEN,
          'band_key': BAND_KEY,
          'content': postContent
        };

        const options = {
          'method': 'post',
          'payload': payload
        };

        UrlFetchApp.fetch(url, options);

        // Mark as read so it doesn't post twice
        message.markRead();
      }
    }
  }
}