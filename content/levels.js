/* The learning path: 8 levels, each building on the one before.
   - Lessons are written in the other content files; this file only sets the ORDER and adds a one-sentence "big idea".
   - To move a lesson, move its id here. A lesson not listed here won't appear in the guide. */
GUIDE.setLevels([
  { title: "How Your Devices Work",
    intro: "The big ideas behind everything else. No clicking skills needed.",
    lessons: {
      "f-welcome": "Each lesson is short, cut into small parts, and nothing you click can break anything.",
      "f-devices": "Your computer and your iPhone are both computers, and they work in the same basic way.",
      "f-keep-visit": "Some things are kept inside your computer; others, like your email, are places you visit over the internet.",
      "s-internet": "The internet is the road to websites, and Wi-Fi connects your devices to that road.",
      "f-aol-door": "Your AOL shortcut is a door to AOL's website. Your emails live at AOL, so you can open them from any computer or phone.",
      "f-file-journey": "To use a file on another computer: download it, email it to yourself, then open that email on the other computer.",
    } },

  { title: "Using the Controls",
    intro: "How to point, click, and find your way around the screen.",
    lessons: {
      "m1-clicking": "Click (or tap) to choose something, double-click to open it, and type to fill in a box.",
      "m1-adventure": "Every click takes you to a new page, and the Back button always takes you back.",
      "m1-elements": "Almost every screen is made of the same few things: buttons, boxes to type in, links, menus, and pictures.",
      "m2-desktop": "The desktop is your computer's home screen, and the bar along the bottom (the taskbar) is always there to help.",
      "m2-start": "The Start button opens a list of everything on your computer.",
      "m2-windows": "Each app opens in its own window, which you can shrink, enlarge, or close with the buttons in its top-right corner.",
    } },

  { title: "Files on Your Computer",
    intro: "Where your downloads and saved things are kept, and how to find them.",
    lessons: {
      "m2-files": "Files are like sheets of paper, and folders are like the folders in a filing cabinet.",
      "m2-fileexplorer": "File Explorer (the yellow folder) lets you look through everything kept on your computer. Downloads is where new files go.",
    } },

  { title: "The Web & Your Email",
    intro: "Visiting websites, and using your AOL Mail.",
    lessons: {
      "m3-browser": "Chrome is the window you use to visit websites.",
      "m3-addresses": "Every website has an address. Typing it yourself is the safest way to get to the right place.",
      "m3-tabs": "Tabs let you have more than one website open at once, like folders on a desk.",
      "m3-aol": "AOL Mail is a website where your email lives. Here's how to read, write, and send attachments.",
      "m1-zones": "Most websites are laid out the same way: a menu at the top, the main part in the middle, and help at the bottom.",
      "m1-landmarks": "Sign In is almost always at the top-right, and Contact Us is almost always at the very bottom.",
      "m3-search": "To find anything on the internet, type a few words into Google.",
      "s-accounts": "Each website gives you an account with a username and password. A texted code is only for you to type in, never to tell anyone.",
    } },

  { title: "Staying Safe",
    intro: "Simple habits that protect you from tricks and scams.",
    lessons: {
      "m6-passwords": "Use a different password for each important account, and keep them written in your notebook.",
      "m6-scams": "Be careful with surprise emails that rush you, scare you, or ask for information.",
      "m6-phonescams": "If a call or text surprises you, rushes you, and asks for money or a code, it's a scam. Hang up.",
      "m6-popups": "Some pop-up boxes are normal, but any pop-up that tells you to call a number is a scam.",
      "m6-family-scams": "A voice that sounds like family isn't proof. Hang up and call them yourself, and use a family code word.",
      "m6-romance": "If someone you've never met in person asks you for money, it's a scam, no matter the story.",
      "m6-shopping-safe": "Type the store's address yourself, check stores you don't know, and pay with a credit card if you can.",
    } },

  { title: "Your iPhone",
    intro: "Calls, texts, FaceTime, and the rest of your iPhone. (An iPad works almost the same way.)",
    lessons: {
      "m4-homescreen": "The Home Screen is where all your apps live. Swipe up from the bottom to get back to it.",
      "m4-gestures": "Tap, swipe, and pinch are the ways you talk to your iPhone with your finger.",
      "m4-apps-multitask": "Phone, Messages, and FaceTime are separate apps. Leaving an app doesn't close it, and a call keeps going until you tap the red End button.",
      "m4-calls": "Make a call from Favorites, recent calls, Contacts, or the Keypad. The red button is the only one that hangs up.",
      "m4-phone": "Put family in your Favorites, and let calls from numbers you don't know go to voicemail.",
      "m4-texting": "Texts live in the Messages app: type in the box at the bottom and tap the up arrow to send. The + button adds photos.",
      "m4-facetime": "FaceTime is a video call between Apple devices. Start one from a text conversation by tapping the video camera.",
      "m4-camera": "The Camera app takes pictures; the Photos app keeps them. The Share button sends a picture by text or email.",
      "m4-notifications": "Notifications are little messages from your apps. You can choose which apps may send them.",
      "m4-apps-vs-web": "Many companies have both an app and a website. They're two doors into the same place.",
      "m4-controlcenter": "Swipe down from the top-right corner for quick switches like Wi-Fi and the flashlight.",
      "m4-settings": "The Settings app is where you change how your iPhone works, like making the words bigger.",
      "m4-appstore": "The App Store is the safe place to get new apps.",
    } },

  { title: "Everyday Tasks",
    intro: "Bills, banking, doctors, shopping, and more. Every lesson teaches a pattern that works for any company.",
    lessons: {
      "m5-pattern": "Almost every website works the same way: Sign In, find your task in the menu, review, then confirm.",
      "m5-printing": "To print on your computer, hold Ctrl and tap P. On your iPhone, use the Share button.",
      "m5-videocalls": "For any video call: click the link, allow the camera and microphone, then Join.",
      "m5-banking": "Your bank's website shows your balance, lets you pay bills, and its app can deposit checks.",
      "m5-utilities": "Every utility website works the same: Log In, go to Billing, pay, and confirm.",
      "m5-healthcare": "Your doctor's portal (myUCLAhealth) lets you message your doctor, see results, and request refills.",
      "m5-government": "Social Security and Medicare websites end in .gov, and you sign in with Login.gov or ID.me.",
      "m5-shopping": "Shopping online: search, add to cart, review, then place your order.",
      "m5-grocery": "Pick a store, fill your cart, choose a delivery time, then review and place the order.",
      "m5-food": "Restaurant delivery works just like grocery delivery. Always check the total before ordering.",
      "m5-tickets": "Your tickets live in the Ticketmaster app. Open it at the door and show the barcode.",
      "m5-travel": "Booking travel: search, choose, fill in your details, and review before you book.",
    } },

  { title: "Fixing Problems & Getting Help",
    intro: "What to do when something goes wrong, and how to ask for help.",
    lessons: {
      "m6-troubleshoot": "Most problems are fixed by refreshing, closing and reopening, or restarting.",
      "m6-frozen": "If something freezes, wait a minute, then close it. If that fails, restart.",
      "m2-settings": "The search box finds any setting. Just type what you want to change.",
      "m6-storage": "When your device is full, delete old photos, videos, and apps you don't use.",
      "m6-help": "It's always okay to ask for help. A screenshot shows family exactly what you see.",
      "m6-planning": "You can choose, ahead of time, which family members are allowed to help with your accounts.",
    } },
]);
