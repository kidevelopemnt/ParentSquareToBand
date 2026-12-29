function forwardParentSquareToBand() {
  const BAND_ACCESS_TOKEN = 'YOUR_BAND_ACCESS_TOKEN';
  const BAND_KEY = 'YOUR_BAND_KEY';
  
  // Search for unread emails from ParentSquare
  const threads = GmailApp.search('from:parentsquare.com is:unread "Benjamin Ayers"');
  
  for (let i = 0; i < threads.length; i++) {
    const messages = threads[i].getMessages();
    
    for (let j = 0; j < messages.length; j++) {
      const message = messages[j];
      if (message.isUnread()) {
        const subject = message.getSubject();
        const body = message.getPlainBody();
        const postContent = `Announcement from Mr. Ayers\n${subject}\n\n${body}`;
        
        // Send to BAND API
        const url = 'https://band.us';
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