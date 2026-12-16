/* Added Dec 2026: topics suggested by the Cyber-Seniors free guides, written fresh for Celine.
   - iPhone Camera & Photos (Level 6)
   - Family-emergency ("grandparent") scams, online friends who ask for money, shopping safely (Level 5)
   - Planning ahead: letting family help with your accounts (Level 8)
   Each <h4> starts a new one-screen part. Sources: FTC consumer advice, Apple Support, UCLA Health. */
GUIDE.addModule({
  id: "more",
  title: "More Lessons",
  intro: `Photos, more scams to know, and planning ahead.`,
  lessons: [

    /* ───────────────────────── CAMERA & PHOTOS ───────────────────────── */
    { id: "m4-camera", title: "Your iPhone Camera & Photos",
      html: `
<p>Your iPhone has two apps for pictures. They work as a pair:</p>
<div class="steps">
  <div class="step"><div class="step-num">&#128247;</div><div class="step-content"><strong>Camera</strong> &mdash; a gray icon with a black camera. This is for <strong>taking</strong> pictures and videos.</div></div>
  <div class="step"><div class="step-num">&#127804;</div><div class="step-content"><strong>Photos</strong> &mdash; a white icon with a colorful flower. This is for <strong>looking at</strong>, sharing, and deleting the pictures you've taken.</div></div>
</div>
<p>Every picture you take with Camera is kept in Photos automatically. You never have to save it.</p>
<div class="asher-note" data-pose="selfie">Camera <strong>takes</strong> the picture. Photos <strong>keeps</strong> it. Think of a camera and a photo album.</div>

<h4>Opening the Camera</h4>
<p>There are two ways:</p>
<div class="steps">
  <div class="step"><div class="step-num">1</div><div class="step-content"><strong>From the Home Screen:</strong> tap the gray <strong>Camera</strong> icon.</div></div>
  <div class="step"><div class="step-num">2</div><div class="step-content"><strong>From the Lock Screen</strong> (the screen you see when you first pick up your phone): <strong>swipe left</strong> with one finger. The camera opens right away, without unlocking. Handy when something is happening fast!</div></div>
</div>
<div class="tip-box"><div class="box-label">Good to know</div><p>When the camera is opened from the Lock Screen, you can take pictures, but you can't look through your older photos until you unlock the phone. That keeps your pictures private if someone else picks up your phone.</p></div>

<h4>Taking a picture</h4>
<div class="steps">
  <div class="step"><div class="step-num">1</div><div class="step-content">Point the back of the phone at what you want. The screen shows what the picture will look like.</div></div>
  <div class="step"><div class="step-num">2</div><div class="step-content">Make sure the word <strong>Photo</strong> is chosen (it's just above the big button).</div></div>
  <div class="step"><div class="step-num">3</div><div class="step-content">Tap the <strong>big white circle</strong> at the bottom. That's the shutter button. You'll hear a click.</div></div>
</div>
<div class="tip-box"><div class="box-label">Tips for a good picture</div><p>&#9679; Hold the phone with <strong>two hands</strong>, and keep still for a moment after you tap.<br>&#9679; Tap on a person's face on the screen to make it sharp.<br>&#9679; You can also press either <strong>volume button</strong> on the side of the phone to take the picture.</p></div>

<div class="spot" data-hint="It's the biggest button, at the bottom in the middle.">
  <div class="spot-head">Can you spot it?</div>
  <div class="spot-q">The Camera is open. Which button takes the picture?</div>
  <div class="phone-frame dark">
    <div class="pf-viewfinder" aria-hidden="true">&#127803;</div>
    <div class="pf-modes"><span>Video</span><strong>Photo</strong></div>
    <div class="pf-camrow">
      <button class="spot-decoy pf-thumb" data-say="That little square shows the last picture you took. Tapping it opens the picture."><span>&#127804;</span></button>
      <button class="spot-target pf-shutter" aria-label="Shutter button"></button>
      <button class="spot-decoy pf-flip" data-say="That switches between the back camera and the front camera (for a selfie).">&#128260;</button>
    </div>
  </div>
  <div class="spot-msg yes">Yes! The <strong>big white circle</strong> in the middle takes the picture.</div>
  <div class="spot-msg hint"></div>
  <div class="spot-actions"><button class="bar-btn" data-action="spot-show">Show me</button></div>
</div>

<h4>Videos and selfies</h4>
<p><strong>To take a video:</strong> swipe the words above the white button until <strong>Video</strong> is chosen. The button turns <strong>red</strong>. Tap it once to start recording, and tap it again to stop.</p>
<p><strong>To take a picture of yourself (a "selfie"):</strong> tap the button with the <strong>two curved arrows</strong> (bottom-right). Now the screen shows you, using the little camera on the front of the phone. Tap the white button as usual. Tap the curved arrows again to switch back.</p>
<div class="asher-note" data-pose="cheer">Try a selfie and text it to me, Mom. I'd love that!</div>

<h4>Finding your pictures: the Photos app</h4>
<div class="steps">
  <div class="step"><div class="step-num">1</div><div class="step-content">Open the <strong>Photos</strong> app (the colorful flower).</div></div>
  <div class="step"><div class="step-num">2</div><div class="step-content">Tap <strong>Library</strong> at the bottom. You'll see all your pictures as little squares, with the <strong>newest at the bottom</strong>.</div></div>
  <div class="step"><div class="step-num">3</div><div class="step-content">Tap any square to see that picture big. <strong>Swipe left or right</strong> to see the next one. <strong>Pinch</strong> (spread two fingers apart) to zoom in.</div></div>
  <div class="step"><div class="step-num">4</div><div class="step-content">To go back to all the little squares, tap the <strong>&lt;</strong> arrow at the top-left, or swipe down on the picture.</div></div>
</div>
<div class="tip-box"><div class="box-label">Quick shortcut</div><p>Right after taking a picture, tap the <strong>little square in the bottom-left corner</strong> of the Camera. It opens the picture you just took.</p></div>

<h4>Sending a picture to someone</h4>
<p>Every picture has a <strong>Share button</strong>: a square with an arrow pointing up out of it (<strong>&#11014;&#65039; in a box</strong>). It's the same Share button you use to print.</p>
<div class="steps">
  <div class="step"><div class="step-num">1</div><div class="step-content">In Photos, open the picture you want to send.</div></div>
  <div class="step"><div class="step-num">2</div><div class="step-content">Tap the <strong>Share</strong> button (bottom-left).</div></div>
  <div class="step"><div class="step-num">3</div><div class="step-content">Choose how to send it: tap <strong>Messages</strong> to text it, or <strong>Mail</strong> to email it. To print it, scroll down and tap <strong>Print</strong>.</div></div>
  <div class="step"><div class="step-num">4</div><div class="step-content">Type who it's for, then send, just like a regular text or email.</div></div>
</div>
<div class="asher-note" data-pose="text">Sending a picture never removes it from your phone. You still have your copy.</div>

<h4>Deleting a picture (and getting it back)</h4>
<div class="steps">
  <div class="step"><div class="step-num">1</div><div class="step-content">Open the picture in Photos.</div></div>
  <div class="step"><div class="step-num">2</div><div class="step-content">Tap the <strong>trash can</strong> (bottom-right), then tap <strong>Delete Photo</strong>.</div></div>
</div>
<div class="key-concept"><div class="box-label">Deleted by mistake? Don't worry.</div><p>Deleted pictures wait in a folder called <strong>Recently Deleted</strong> for about <strong>30 days</strong> before they're really gone. To get one back: in Photos, tap <strong>Collections</strong> at the bottom, scroll down to <strong>Recently Deleted</strong>, open the picture, and tap <strong>Recover</strong>.</p></div>

<div class="quiz"><div class="quiz-header">Think it through</div><h3>You took a nice picture of the garden and want Asher to see it. Which app do you open first?</h3><div class="quiz-options"><button class="quiz-option" data-correct="true">Photos &mdash; find the picture, then tap the Share button.</button><button class="quiz-option" data-correct="false">Camera &mdash; take the picture again and hope it sends.</button><button class="quiz-option" data-correct="false">Settings.</button></div><div class="quiz-feedback correct-fb">Exactly. Camera <strong>takes</strong> pictures; Photos <strong>keeps and shares</strong> them. Open the picture in Photos, tap Share, then Messages or Mail.</div><div class="quiz-feedback incorrect-fb">Your picture is already saved in the <strong>Photos</strong> app. Open it there, tap the Share button, then choose Messages or Mail.</div></div>` },

    /* ───────────────────────── FAMILY-EMERGENCY SCAMS ───────────────────────── */
    { id: "m6-family-scams", title: "\"Grandma, I'm in Trouble!\": Family Emergency Scams",
      html: `
<p>This is one of the cruelest scams, and it's aimed at people who love their family. It goes like this:</p>
<div class="warning-box"><div class="box-label">How the call sounds</div>
<p>The phone rings. A frightened voice says: <em>"Grandma? It's me. I've been in a car accident... I'm in jail... please don't tell Mom. I need money right now."</em> Sometimes a second person gets on the line, pretending to be a lawyer or a police officer.</p></div>
<p>The story is always an emergency, it always needs money <strong>fast</strong>, and it always asks you to keep it a <strong>secret</strong>.</p>
<div class="asher-note" data-pose="think">If I'm ever really in trouble, Mom, I would never ask you to keep it from the family.</div>

<h4>"But it sounded exactly like him!"</h4>
<p>Today, scammers can use computer programs to <strong>copy a person's voice</strong>. They only need a few seconds of someone talking, taken from a video posted online or a voicemail greeting. Then the computer can make that voice say anything.</p>
<p>So a voice that sounds just like your grandchild, or like Ari, Anijke, or me, <strong>doesn't prove</strong> it's really us. Caller ID can be faked too, so the call can even look like it's coming from a family member's number.</p>
<div class="key-concept"><div class="box-label">The big idea</div><p>A familiar voice is not proof. <strong>Checking</strong> is proof.</p></div>

<h4>What to do: hang up and check</h4>
<div class="steps">
  <div class="step"><div class="step-num">1</div><div class="step-content"><strong>Don't send anything</strong> while you're on that call. No money, no gift cards, no bank details.</div></div>
  <div class="step"><div class="step-num">2</div><div class="step-content"><strong>Hang up.</strong> It is not rude. A real emergency can wait two minutes.</div></div>
  <div class="step"><div class="step-num">3</div><div class="step-content"><strong>Call that person yourself</strong>, using the number already saved in your phone (Favorites or Contacts), not a number the caller gave you.</div></div>
  <div class="step"><div class="step-num">4</div><div class="step-content">If you can't reach them, <strong>call someone else in the family</strong>. Ari, Anijke, or Asher will help you sort it out, even if the caller said "don't tell anyone."</div></div>
</div>

<h4>The family code word</h4>
<p>A <strong>code word</strong> is a secret word that only your family knows. If someone calls with an emergency, ask: <em>"What's our code word?"</em> A scammer can copy a voice, but they can't know your secret word.</p>
<div class="tip-box"><div class="box-label">Choosing one</div><p>&#9679; Pick it <strong>together, in person</strong>, with Ari, Anijke, and Asher.<br>&#9679; Make it something nobody could guess: not a pet's name, birthday, or street.<br>&#9679; <strong>Never</strong> write it in an email, a text, or on Facebook. Keep it in your head (or in your notebook, at home).</p></div>
<div class="asher-note" data-pose="pointup">Let's pick ours next time I'm over. Don't text it to me!</div>

<h4>The money warning signs</h4>
<p>No matter how real the story sounds, these are <strong>always</strong> signs of a scam:</p>
<div class="warning-box"><div class="box-label">Only scammers ask you to...</div>
<p>&#127873; Buy <strong>gift cards</strong> and read them the numbers on the back.<br>
&#128176; <strong>Wire</strong> money, or send it with <strong>Zelle</strong>, Venmo, or Cash App to someone you don't know.<br>
&#129689; Put cash into a <strong>Bitcoin machine</strong> (cryptocurrency).<br>
&#128230; Hand cash to a <strong>"courier"</strong> who comes to your door, or mail cash.</p></div>
<p>Once money is sent these ways, it is almost impossible to get back.</p>
<div class="tip-box"><div class="box-label">If it already happened</div><p>Don't be embarrassed; these scammers fool careful people every day. Call your bank right away using the number on your card, then call family. You can also call AARP's free Fraud Watch helpline (it's on the <a href="#/help">Help &amp; Resources page</a>).</p></div>

<div class="quiz"><div class="quiz-header">Think it through</div><h3>A crying voice that sounds just like your grandson says he's in jail and needs $2,000 in gift cards for bail. "Please don't tell Mom!" What do you do?</h3><div class="quiz-options"><button class="quiz-option" data-correct="true">Hang up, then call him (or his parent) using the number saved in my phone.</button><button class="quiz-option" data-correct="false">Go buy the gift cards quickly. It's his voice, so it must be him.</button><button class="quiz-option" data-correct="false">Keep it a secret like he asked.</button></div><div class="quiz-feedback correct-fb">That's exactly right. A real grandson will be fine for the two minutes it takes you to check, and gift cards for bail are always a scam.</div><div class="quiz-feedback incorrect-fb">Voices can be copied by computers now, and "gift cards" plus "don't tell anyone" are two big scam signs. Hang up and call him, or his parents, using the number already in your phone.</div></div>` },

    /* ───────────────────────── ROMANCE / ONLINE FRIENDS ───────────────────────── */
    { id: "m6-romance", title: "Online \"Friends\" Who Ask for Money",
      html: `
<p>Some scammers don't rush. They spend <strong>weeks or months</strong> becoming your friend first, and only then ask for money. These are called <strong>romance scams</strong> or <strong>friendship scams</strong>.</p>
<p>They often start with a message out of the blue: on Facebook, in a game, by email, or a "wrong number" text like <em>"Hi Linda, are we still on for lunch?"</em> When you reply to say it's the wrong number, they're friendly and keep chatting.</p>
<div class="asher-note" data-pose="think">A friendly stranger is lovely in person. Online, a stranger who becomes very close very fast is a warning sign.</div>

<h4>The signs</h4>
<div class="warning-box"><div class="box-label">Be suspicious if the new friend...</div>
<p>&#128172; Writes to you <strong>every day</strong>, with lots of compliments and attention.<br>
&#9992;&#65039; Says they're far away: working on an oil rig, in the military overseas, a doctor abroad.<br>
&#128249; Always has an excuse <strong>not to video call</strong> or meet in person.<br>
&#129296; Asks you to keep your friendship <strong>private</strong>, or to move the chat to a different app.<br>
&#128176; Eventually has an emergency, a medical bill, a plane ticket, a customs fee, or an "investment" they want to share with you.</p></div>

<h4>The one rule that always works</h4>
<div class="key-concept"><div class="box-label">The rule</div><p>If someone you have <strong>never met in person</strong> asks you for money, it is a scam. <strong>No matter what the story is.</strong> Even if they sent you money first. Even if it's been months.</p></div>
<p>The same goes for gift cards, wire transfers, Zelle, and Bitcoin: only scammers ask you to pay that way.</p>

<h4>What to do</h4>
<div class="steps">
  <div class="step"><div class="step-num">1</div><div class="step-content"><strong>Stop writing back.</strong> You don't owe them an explanation.</div></div>
  <div class="step"><div class="step-num">2</div><div class="step-content"><strong>Tell someone you trust</strong> about the new friend. If family members are worried, listen to them; it's very hard to see a scam from the inside.</div></div>
  <div class="step"><div class="step-num">3</div><div class="step-content">On your iPhone, you can <strong>block</strong> the person: open the conversation, tap their name or picture at the top, then scroll down and tap <strong>Block Caller</strong>.</div></div>
</div>
<div class="asher-note" data-pose="phone">You'll never get in trouble for asking me "is this person real?" I'd much rather you ask.</div>` },

    /* ───────────────────────── SHOPPING SAFELY ───────────────────────── */
    { id: "m6-shopping-safe", title: "Shopping Safely Online",
      html: `
<p>Shopping online is mostly safe, especially at stores you already know, like Amazon, Ralphs, or Vons. The trouble usually starts with <strong>fake stores</strong>: websites that look real, take your money, and send nothing (or junk).</p>
<p>Fake stores usually find you through <strong>ads</strong> on Facebook or in your email, showing something you'd like at an <strong>unbelievably low price</strong>.</p>
<div class="asher-note" data-pose="shrug">A $300 coat for $29? If the price is too good to be true, it is.</div>

<h4>Before you buy: three checks</h4>
<div class="steps">
  <div class="step"><div class="step-num">1</div><div class="step-content"><strong>Go there yourself.</strong> Instead of tapping an ad, type the store's address (like <strong>amazon.com</strong>) or search for it on Google. This is the same "type it yourself" rule you use for your bank.</div></div>
  <div class="step"><div class="step-num">2</div><div class="step-content"><strong>Check the store's name.</strong> Never heard of it? Search Google for the store's name plus the word <strong>scam</strong> or <strong>reviews</strong>, and see what other people say.</div></div>
  <div class="step"><div class="step-num">3</div><div class="step-content"><strong>Look at how they want to be paid.</strong> A store that only takes gift cards, Zelle, wire transfers, or Bitcoin is a scam. Every real store takes regular cards.</div></div>
</div>

<h4>Paying, and keeping a record</h4>
<div class="tip-box"><div class="box-label">Pay with a credit card if you can</div><p>A <strong>credit card</strong> gives you the most protection. If you're charged twice, or your order never arrives, you can call the card company and <strong>dispute</strong> the charge (ask them to take it back).</p></div>
<p>After you order, the store sends you a <strong>confirmation email</strong>. Keep it in your AOL Mail; don't delete it until your order arrives safely. It's your receipt.</p>
<div class="warning-box"><div class="box-label">Watch out for fake "delivery problem" texts</div><p>Scammers know people shop online, so they send texts like <em>"Your package couldn't be delivered, tap here."</em> Don't tap. To check on an order, open the store's own app or website, or the confirmation email you got when you ordered.</p></div>

<div class="quiz"><div class="quiz-header">Think it through</div><h3>A Facebook ad shows a beautiful cashmere sweater for $19 from a store you've never heard of. What's the safest thing to do?</h3><div class="quiz-options"><button class="quiz-option" data-correct="true">Search the store's name plus "scam" before buying, and skip it if anything seems off.</button><button class="quiz-option" data-correct="false">Tap the ad and buy it right away before the sale ends.</button><button class="quiz-option" data-correct="false">Buy it with a gift card so your bank account is safe.</button></div><div class="quiz-feedback correct-fb">Smart. A super-low price from a store you don't know is a classic fake-store sign. A quick search usually tells you everything.</div><div class="quiz-feedback incorrect-fb">"Hurry, sale ends soon" is a pressure trick, and gift cards are only ever asked for by scammers. Search the store's name plus "scam" first.</div></div>` },

    /* ───────────────────────── PLANNING AHEAD ───────────────────────── */
    { id: "m6-planning", title: "Planning Ahead: Letting Family Help With Your Accounts",
      html: `
<p>Most of your important things now live <strong>online</strong>: your email, your photos, your bank, your doctor's messages. That's convenient, but it means that if you're ever sick, in the hospital, or simply locked out, family may not be able to help unless it's set up ahead of time.</p>
<p>This lesson is about a few simple settings that let you <strong>choose</strong> who can help. None of them give anyone your passwords, and you can change your mind at any time.</p>
<div class="asher-note" data-pose="present">You don't need to do any of this alone, Mom. We can set it up together in one visit.</div>

<h4>1. A "Recovery Contact" for your iPhone</h4>
<p>Your iPhone is tied to your <strong>Apple Account</strong>. If you ever forget that password, a <strong>Recovery Contact</strong> (someone you trust) can help you get back in.</p>
<p>They <strong>can't see anything</strong> in your account. All they can do is give you a special code if you ever get locked out.</p>
<div class="steps">
  <div class="step"><div class="step-num">1</div><div class="step-content">Open <strong>Settings</strong>, then tap <strong>your name</strong> at the very top.</div></div>
  <div class="step"><div class="step-num">2</div><div class="step-content">Tap <strong>Sign-In &amp; Security</strong>, then <strong>Recovery Contacts</strong>.</div></div>
  <div class="step"><div class="step-num">3</div><div class="step-content">Tap <strong>Add Recovery Contact</strong> and choose Ari, Anijke, or Asher. Follow the steps on the screen.</div></div>
</div>

<h4>2. A "Legacy Contact" for your photos and messages</h4>
<p>This one is about someday, far in the future. A <strong>Legacy Contact</strong> is a person who will be allowed to get your <strong>photos, messages, and notes</strong> from your Apple Account after you pass away. Without one, those pictures can be very hard for family to get.</p>
<div class="steps">
  <div class="step"><div class="step-num">1</div><div class="step-content">Open <strong>Settings</strong> &rarr; tap <strong>your name</strong> &rarr; <strong>Sign-In &amp; Security</strong> &rarr; <strong>Legacy Contact</strong>.</div></div>
  <div class="step"><div class="step-num">2</div><div class="step-content">Tap <strong>Add Legacy Contact</strong>, choose a family member, and follow the steps.</div></div>
  <div class="step"><div class="step-num">3</div><div class="step-content">Your iPhone makes an <strong>access key</strong>. Send it to that person, and you can also print a copy to keep with your important papers.</div></div>
</div>
<div class="tip-box"><div class="box-label">Good to know</div><p>A Legacy Contact can't see anything while you're alive, and can't get your passwords or payment information, even later.</p></div>

<h4>3. Sharing your myUCLAhealth with family</h4>
<p>You can let a family member see your UCLA health information and messages, so they can help with appointments and refills. This is called <strong>proxy access</strong>. They use their own myUCLAhealth account, not yours.</p>
<div class="steps">
  <div class="step"><div class="step-num">1</div><div class="step-content">Sign in to <strong>myUCLAhealth</strong>.</div></div>
  <div class="step"><div class="step-num">2</div><div class="step-content">Open <strong>Your Menu</strong> &rarr; <strong>Sharing</strong> &rarr; <strong>Share My Record</strong>, fill in the person's details, and send the invite.</div></div>
</div>
<p>Or simply ask your doctor's office at your next visit. They have a form and can set it up for you.</p>

<h4>4. Your bank, and where things are kept</h4>
<p><strong>Your bank:</strong> call Wells Fargo (the number on the back of your card) and ask how to name a person who can help, or who receives the account later. Banks have their own forms for this.</p>
<p><strong>Your list of accounts:</strong> you keep your passwords in your notebook. Tell one or two family members <strong>where the notebook is kept</strong>. You don't need to show them what's inside.</p>
<div class="key-concept"><div class="box-label">The big idea</div><p>You decide who can help, ahead of time. It doesn't give anyone control today. It just means family can step in quickly if you ever need them to.</p></div>
<div class="asher-note" data-pose="hips">Next visit: Recovery Contact, Legacy Contact, myUCLAhealth sharing. Fifteen minutes, then cookies.</div>` },

  ]
});
