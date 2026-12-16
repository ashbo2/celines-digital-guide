/* iPhone: talking to people — apps & switching between them, phone calls, texting, FaceTime.
   Each <h4> starts a new one-screen part. ".asher-note" boxes are drawn as Asher with a speech bubble.
   ".phone-frame" is a pretend iPhone screen used in "Can you spot it?" practice. */
GUIDE.addModule({
  id: "iphone-talk",
  title: "Your iPhone: Calls, Texts & FaceTime",
  intro: `Calling, texting, and video calls, step by step.`,
  lessons: [

    { id: "m4-apps-multitask", title: "Your iPhone Runs Many Apps at Once",
      html: `
<p>Your iPhone is full of <strong>apps</strong>. Each app is a separate tool that does one job &mdash; like separate appliances in a kitchen.</p>
<p>Three of them are for talking to people. They all have <strong>green</strong> icons, so they're easy to mix up:</p>
<div class="steps">
  <div class="step"><div class="step-num">&#128222;</div><div class="step-content"><strong>Phone</strong> &mdash; a white telephone on green. For regular phone calls.</div></div>
  <div class="step"><div class="step-num">&#128172;</div><div class="step-content"><strong>Messages</strong> &mdash; a white speech bubble on green. For text messages.</div></div>
  <div class="step"><div class="step-num">&#127909;</div><div class="step-content"><strong>FaceTime</strong> &mdash; a white video camera on green. For video calls, where you see each other.</div></div>
</div>
<div class="asher-note" data-pose="phone">Three green apps, three different jobs: <strong>talk</strong>, <strong>type</strong>, and <strong>see each other</strong>.</div>

<h4>Leaving an app doesn't close it</h4>
<p>When you go to the Home Screen (by swiping up from the very bottom of the screen), the app you were using <strong>doesn't stop</strong>. It just steps out of sight and waits for you.</p>
<p>It's like walking out of the kitchen while the kettle is on. The kettle is still on &mdash; you just can't see it from the living room.</p>
<p>This is called <strong>multitasking</strong>: several apps open at the same time, with one showing on the screen.</p>
<div class="key-concept">
  <div class="box-label">The most important part</div>
  <p><strong>A phone call keeps going</strong> even if you leave the Phone app. You can go to the Home Screen, open your calendar, or look at a photo &mdash; and the person can still hear you.</p>
</div>

<h4>"Oops, I left my call!" &mdash; how to get back</h4>
<p>If you're on a call and the call screen disappears, don't worry. The call is still there. Look at the <strong>very top</strong> of the screen for a little <strong>green</strong> marker:</p>
<div class="steps">
  <div class="step"><div class="step-num">1</div><div class="step-content"><strong>On your iPhone 16e:</strong> the clock in the <strong>top-left corner</strong> sits inside a small <strong>green bubble</strong>. That green bubble means "you're still on a call."<br><span style="color:var(--text-medium)">(On some other iPhones, it shows up instead as a green phone inside the black pill-shaped area at the top-middle of the screen.)</span></div></div>
  <div class="step"><div class="step-num">2</div><div class="step-content"><strong>Tap that green marker.</strong> Your call screen comes right back, with the Speaker, Mute, and red End buttons.</div></div>
</div>

<div class="spot" data-hint="Look at the very top of the screen for something green.">
  <div class="spot-head">Can you spot it?</div>
  <div class="spot-q">You're on a call with Ari and accidentally went to the Home Screen. Where do you tap to get back to the call?</div>
  <div class="phone-frame">
    <div class="pf-status"><button class="spot-target pf-pill">&#128222; 2:41</button><span class="pf-icons">&#128246; &#128267;</span></div>
    <div class="pf-grid">
      <button class="spot-decoy pf-app" data-say="That's the Photos app."><span style="background:#fff">&#127804;</span>Photos</button>
      <button class="spot-decoy pf-app" data-say="That's the Calendar app."><span style="background:#fff">&#128197;</span>Calendar</button>
      <button class="spot-decoy pf-app" data-say="That's the Weather app."><span style="background:#4A90D9">&#9925;</span>Weather</button>
    </div>
    <div class="pf-dock">
      <button class="spot-decoy pf-app" data-say="Opening the Phone app works too, but there's a quicker way: the green marker at the top."><span style="background:#34C759">&#128222;</span></button>
      <button class="spot-decoy pf-app" data-say="That's Messages, for texting."><span style="background:#34C759">&#128172;</span></button>
      <button class="spot-decoy pf-app" data-say="That's Safari, for websites."><span style="background:#fff">&#129517;</span></button>
    </div>
  </div>
  <div class="spot-msg yes">Yes! The <strong>green marker at the top</strong> means "you're still on a call." Tap it, and the call screen comes right back.</div>
  <div class="spot-msg hint"></div>
  <div class="spot-actions"><button class="bar-btn" data-action="spot-show">Show me</button></div>
</div>

<h4>Another way back: the app switcher</h4>
<p>The <strong>app switcher</strong> shows every app you have open, like a row of playing cards. You can use it to get back to <em>any</em> app &mdash; your call, a text you were writing, a website.</p>
<div class="steps">
  <div class="step"><div class="step-num">1</div><div class="step-content"><strong>Open it:</strong> put your finger on the very bottom edge of the screen, slide it <strong>slowly</strong> up to the middle, and <strong>pause</strong> for a moment before letting go. (If your iPhone has a round button below the screen, <strong>press that button twice quickly</strong> instead.)</div></div>
  <div class="step"><div class="step-num">2</div><div class="step-content">You'll see big cards, one for each open app. <strong>Slide left and right</strong> to look through them.</div></div>
  <div class="step"><div class="step-num">3</div><div class="step-content"><strong>Tap the card</strong> you want, like Phone. It opens right where you left it.</div></div>
</div>
<div class="tip-box">
  <div class="box-label">Careful with the cards</div>
  <p>In the app switcher, <strong>tap</strong> a card to go back to it. <strong>Flicking a card up</strong> off the top of the screen closes that app. To end a call, always use the red <strong>End</strong> button on the call screen instead.</p>
</div>

<div class="quiz">
  <div class="quiz-header">Think it through</div>
  <h3>You're on a call and tap the Home Screen by accident. What happened to your call?</h3>
  <div class="quiz-options">
    <button class="quiz-option" data-correct="false">It hung up. I have to call them back.</button>
    <button class="quiz-option" data-correct="true">It's still going. I can tap the green marker at the top to get back to it.</button>
  </div>
  <div class="quiz-feedback correct-fb">Exactly right. Leaving an app doesn't close it. Your call keeps going until you (or they) tap the red End button.</div>
  <div class="quiz-feedback incorrect-fb">Good news: the call is still going! Leaving the Phone app doesn't hang up. Tap the green marker at the top of the screen to get back to it.</div>
</div>
` },

    { id: "m4-calls", title: "Phone Calls: Calling, Answering, and Hanging Up",
      html: `
<p>You already make calls. This lesson fills in all the details, so nothing on the call screen is a mystery.</p>

<h4>Four ways to make a call</h4>
<p>Open the green <strong>Phone</strong> app. Then pick whichever way is easiest:</p>
<div class="steps">
  <div class="step"><div class="step-num">1</div><div class="step-content"><strong>Favorites</strong> &mdash; your speed-dial people (Ari, Anijke, Asher). Tap a name or picture to call. <em>(The next lesson shows how to set these up.)</em></div></div>
  <div class="step"><div class="step-num">2</div><div class="step-content"><strong>Recent calls</strong> &mdash; the list of people who called you or you called. Tap a name to call them back. Missed calls show in <span style="color:#C0392B;font-weight:700">red</span>.</div></div>
  <div class="step"><div class="step-num">3</div><div class="step-content"><strong>Contacts</strong> &mdash; tap <strong>Contacts</strong> at the bottom, find the person (or type their name in the search box), tap their name, then tap the <strong>phone</strong> button.</div></div>
  <div class="step"><div class="step-num">4</div><div class="step-content"><strong>Keypad</strong> &mdash; tap <strong>Keypad</strong> at the bottom, type the number, then tap the big round <strong>green phone</strong> button.</div></div>
</div>
<div class="tip-box">
  <div class="box-label">Your Phone app might look one of two ways</div>
  <p>Apple recently gave the Phone app two possible looks. In the <strong>newer look</strong>, your Favorites and recent calls share one screen called <strong>Calls</strong>, with buttons at the bottom for Calls, Contacts, Keypad, and Search. In the <strong>classic look</strong>, there are five buttons at the bottom: Favorites, Recents, Contacts, Keypad, and Voicemail. Both work the same way.</p>
</div>

<h4>Answering a call</h4>
<p>When someone calls, their name (or number) fills the screen.</p>
<div class="steps">
  <div class="step"><div class="step-num">&#128275;</div><div class="step-content"><strong>If your iPhone is locked</strong> (dark, or showing the time): <strong>slide</strong> the green button to the right with your finger, or tap the green <strong>Accept</strong> button.</div></div>
  <div class="step"><div class="step-num">&#128241;</div><div class="step-content"><strong>If you're using your iPhone</strong>: tap the green <strong>Accept</strong> button. If the call shows up as a small box at the top of the screen, tap the green phone in that box.</div></div>
  <div class="step"><div class="step-num">&#10060;</div><div class="step-content"><strong>Don't want to answer?</strong> Tap the red <strong>Decline</strong> button, or just let it ring. They can leave a voicemail.</div></div>
</div>
<p><strong>To quiet the ringing</strong> without answering, press the volume button on the side of the phone once.</p>

<h4>The buttons during a call</h4>
<p>Once you're talking, the screen shows a set of round buttons. Here's what each one does:</p>
<table class="acct-table">
  <tr><th>Button</th><th>What it does</th></tr>
  <tr><td><strong>&#128266; Speaker</strong></td><td>Puts the call on loudspeaker, so you can hear without holding the phone to your ear. Tap again to turn it off.</td></tr>
  <tr><td><strong>&#128263; Mute</strong></td><td>Turns off your microphone, so they can't hear you (you can still hear them). Tap again to unmute.</td></tr>
  <tr><td><strong>&#128290; Keypad</strong></td><td>Shows the number buttons, for when a recording says "press 1 for appointments." Tap <strong>Hide</strong> to go back.</td></tr>
  <tr><td><strong>&#127909; FaceTime</strong></td><td>Switches to a video call (only with someone who has an iPhone, iPad, or Mac).</td></tr>
  <tr><td><strong>&middot;&middot;&middot; More</strong></td><td>Extra options. You won't usually need these.</td></tr>
  <tr><td><strong style="color:#C0392B">&#9742;&#65039; End</strong> (red)</td><td><strong>Hangs up.</strong> This is the only button that ends the call.</td></tr>
</table>
<p><strong>Too quiet or too loud?</strong> Use the two volume buttons on the left side of the iPhone.</p>

<div class="spot" data-hint="The loudspeaker button has a little speaker picture.">
  <div class="spot-head">Can you spot it?</div>
  <div class="spot-q">You're talking to Anijke and want to put her on speaker so you can cook while you talk. Where do you tap?</div>
  <div class="phone-frame dark">
    <div class="pf-caller"><span class="pf-name">Anijke</span><span class="pf-time">03:12</span></div>
    <div class="pf-callgrid">
      <button class="spot-target pf-callbtn"><span>&#128266;</span>Speaker</button>
      <button class="spot-decoy pf-callbtn" data-say="That one switches to a video call."><span>&#127909;</span>FaceTime</button>
      <button class="spot-decoy pf-callbtn" data-say="That turns off your microphone, so she couldn't hear you."><span>&#128263;</span>Mute</button>
      <button class="spot-decoy pf-callbtn" data-say="That has extra options you won't usually need."><span>&middot;&middot;&middot;</span>More</button>
      <button class="spot-decoy pf-callbtn pf-end" data-say="Careful! The red button hangs up."><span>&#9742;&#65039;</span>End</button>
      <button class="spot-decoy pf-callbtn" data-say="That shows the number buttons, for &quot;press 1&quot; menus."><span>&#128290;</span>Keypad</button>
    </div>
  </div>
  <div class="spot-msg yes">That's it! <strong>Speaker</strong> lets you hear and talk with the phone on the counter. Tap it again to go back to holding it to your ear.</div>
  <div class="spot-msg hint"></div>
  <div class="spot-actions"><button class="bar-btn" data-action="spot-show">Show me</button></div>
</div>

<h4>Why the screen goes dark during a call</h4>
<p>When you hold the iPhone up to your ear, the screen turns <strong>black</strong>. That's on purpose &mdash; it stops your cheek from pressing buttons. Move the phone away from your face and the screen lights up again.</p>
<p>If the call buttons have disappeared because you went to another app, use the <strong>green marker at the top</strong> (from the last lesson) to bring them back.</p>

<h4>Hanging up</h4>
<p>Tap the round <strong style="color:#C0392B">red End</strong> button. That's it &mdash; the call is over when the screen goes back to normal.</p>
<div class="asher-note" data-pose="phone">If you can't find the red button, tap the green marker at the top of the screen first. The call screen will come back, with the red button.</div>

<div class="quiz">
  <div class="quiz-header">Think it through</div>
  <h3>A recording at the doctor's office says "Press 2 for the pharmacy." What do you tap?</h3>
  <div class="quiz-options">
    <button class="quiz-option" data-correct="true">Keypad, then the 2 button.</button>
    <button class="quiz-option" data-correct="false">The red button, then call back.</button>
  </div>
  <div class="quiz-feedback correct-fb">Right! Keypad shows the number buttons during a call. Tap <strong>Hide</strong> afterward to go back to the other buttons.</div>
  <div class="quiz-feedback incorrect-fb">No need to hang up! Tap <strong>Keypad</strong> during the call, and the number buttons appear. Then tap 2.</div>
</div>
` },

    { id: "m4-texting", title: "Text Messages: The Messages App",
      html: `
<p>A <strong>text message</strong> is a short written note sent from one phone to another. You use the <strong>Messages</strong> app &mdash; the white speech bubble on green.</p>
<div class="asher-note" data-pose="text">You already send texts and GIFs, Mom! This lesson fills in the rest: starting a new text, sending photos, and a few handy tricks.</div>

<h4>The two screens in Messages</h4>
<div class="steps">
  <div class="step"><div class="step-num">1</div><div class="step-content"><strong>The list.</strong> When you open Messages, you see a list of everyone you've texted, newest at the top. A <strong>blue dot</strong> means there's a message you haven't read yet.</div></div>
  <div class="step"><div class="step-num">2</div><div class="step-content"><strong>A conversation.</strong> Tap a name to open your back-and-forth with that person. Their messages are on the <strong>left</strong> in gray. Yours are on the <strong>right</strong> in color.</div></div>
</div>
<p>To go back to the list from a conversation, tap the <strong>&lt;</strong> arrow in the top-left corner.</p>

<h4>Replying to a text</h4>
<div class="steps">
  <div class="step"><div class="step-num">1</div><div class="step-content">Open the conversation.</div></div>
  <div class="step"><div class="step-num">2</div><div class="step-content">Tap the long box at the bottom (it may say <strong>iMessage</strong> or <strong>Text Message</strong>). The keyboard pops up.</div></div>
  <div class="step"><div class="step-num">3</div><div class="step-content">Type your message.</div></div>
  <div class="step"><div class="step-num">4</div><div class="step-content">Tap the round <strong>arrow pointing up</strong> &#11014;&#65039; next to the box. That's the <strong>Send</strong> button.</div></div>
</div>
<div class="tip-box">
  <div class="box-label">Talk instead of type</div>
  <p>Tap the little <strong>microphone</strong> on the keyboard and just speak. Your iPhone types your words for you. Tap the microphone again when you're done, check the words, then tap Send.</p>
</div>

<div class="spot" data-hint="Send is the round button with an arrow pointing up, right next to where you type.">
  <div class="spot-head">Can you spot it?</div>
  <div class="spot-q">You've typed "See you Sunday!" to Ari. Where do you tap to send it?</div>
  <div class="phone-frame">
    <div class="pf-convo-head"><button class="spot-decoy pf-back" data-say="That goes back to your list of conversations.">&lsaquo;</button><span class="pf-avatar">A</span><b>Ari</b><button class="spot-decoy pf-ft" data-say="That starts a FaceTime video call.">&#127909;</button></div>
    <div class="pf-bubbles"><span class="pf-in">Dinner at our place?</span><span class="pf-out">Yes please!</span></div>
    <div class="pf-compose"><button class="spot-decoy pf-plus" data-say="The + button is for adding photos and other things.">+</button><span class="pf-field">See you Sunday!</span><button class="spot-target pf-send">&#8593;</button></div>
  </div>
  <div class="spot-msg yes">You got it! The round <strong>arrow pointing up</strong> sends your message. It appears on the right side in blue or green.</div>
  <div class="spot-msg hint"></div>
  <div class="spot-actions"><button class="bar-btn" data-action="spot-show">Show me</button></div>
</div>

<h4>Starting a new text to someone</h4>
<div class="steps">
  <div class="step"><div class="step-num">1</div><div class="step-content">On the list screen, tap the <strong>new message</strong> button in the top-right corner. It looks like a <strong>square with a pencil</strong> &#128221;.</div></div>
  <div class="step"><div class="step-num">2</div><div class="step-content">In the <strong>To:</strong> line, start typing the person's name. Tap their name when it appears.</div></div>
  <div class="step"><div class="step-num">3</div><div class="step-content">Tap the box at the bottom, type your message, and tap the <strong>up arrow</strong> to send.</div></div>
</div>
<p><strong>Texting more than one person at once</strong> (a "group text"): add more names in the To: line. Everyone sees everyone's replies.</p>

<h4>Sending a photo</h4>
<div class="steps">
  <div class="step"><div class="step-num">1</div><div class="step-content">Open the conversation.</div></div>
  <div class="step"><div class="step-num">2</div><div class="step-content">Tap the <strong>+</strong> button in the bottom-left corner, next to the typing box.</div></div>
  <div class="step"><div class="step-num">3</div><div class="step-content">Tap <strong>Photos</strong>. Your pictures appear. Tap the one (or ones) you want.</div></div>
  <div class="step"><div class="step-num">4</div><div class="step-content">Add a note if you like, then tap the <strong>up arrow</strong> to send.</div></div>
</div>
<p>The same <strong>+</strong> button is where you'll find the camera (take a new picture), stickers, and the GIFs you already love.</p>

<h4>A few handy tricks</h4>
<div class="steps">
  <div class="step"><div class="step-num">&#10084;&#65039;</div><div class="step-content"><strong>React to a message:</strong> press and hold your finger on someone's message for a second. Little pictures pop up (a heart, a thumbs-up, "Ha ha"). Tap one. It's a quick way to say "loved it!" without typing.</div></div>
  <div class="step"><div class="step-num">&#128309;</div><div class="step-content"><strong>Blue or green?</strong> Messages to other iPhones show in <strong style="color:#1F7BEA">blue</strong>; messages to other kinds of phones show in <strong style="color:#2E9E4F">green</strong>. Both are fine &mdash; they arrive either way.</div></div>
  <div class="step"><div class="step-num">&#10003;</div><div class="step-content"><strong>"Delivered" / "Read"</strong> under your message tells you it arrived (and sometimes that they've seen it).</div></div>
  <div class="step"><div class="step-num">&#128465;&#65039;</div><div class="step-content"><strong>Delete a whole conversation:</strong> on the list screen, slide the conversation to the <strong>left</strong> and tap the red trash can.</div></div>
</div>
<div class="warning-box">
  <div class="box-label">Texts from strangers</div>
  <p>If a text from a number you don't know has a link &mdash; "your package is late," "unpaid toll," "your account is locked" &mdash; <strong>don't tap the link</strong>. Delete it. The <a href="#/lesson/m6-phonescams">phone and text scams lesson</a> explains why.</p>
</div>
` },

    { id: "m4-facetime", title: "FaceTime: Video Calls Where You See Each Other",
      html: `
<p><strong>FaceTime</strong> is a phone call where you can <strong>see</strong> each other's faces. It's wonderful for grandkids, birthdays, and showing someone your garden.</p>
<div class="asher-note" data-pose="selfie">FaceTime is the green app with the white video camera. Let's make a video call!</div>

<h4>Who can you FaceTime?</h4>
<div class="steps">
  <div class="step"><div class="step-num">&#127822;</div><div class="step-content"><strong>FaceTime only works between Apple devices</strong>: iPhones, iPads, and Mac computers. If someone has a different kind of phone, use a regular phone call instead.</div></div>
  <div class="step"><div class="step-num">&#128246;</div><div class="step-content">FaceTime travels over the <strong>internet</strong>. It works best at home on your Wi-Fi.</div></div>
  <div class="step"><div class="step-num">&#128250;</div><div class="step-content">It works the same on the <strong>iPad</strong> &mdash; with a bigger picture!</div></div>
</div>

<h4>Three ways to start a FaceTime call</h4>
<div class="steps">
  <div class="step"><div class="step-num">1</div><div class="step-content"><strong>From a text conversation (easiest):</strong> open your conversation with the person in Messages, then tap the <strong>video camera</strong> button in the top-right corner.</div></div>
  <div class="step"><div class="step-num">2</div><div class="step-content"><strong>From the FaceTime app:</strong> open FaceTime and tap the green <strong>New Call</strong> button at the bottom. Type the person's name, tap it when it appears, then tap the green <strong>FaceTime</strong> button (with the video camera).</div></div>
  <div class="step"><div class="step-num">3</div><div class="step-content"><strong>From the FaceTime app's list:</strong> people you've called before appear as large cards. Tap the video camera button on someone's card.</div></div>
</div>
<p>You'll hear a ringing sound and see yourself on the screen while it rings.</p>

<h4>Answering a FaceTime call</h4>
<p>A FaceTime call looks like a regular call, but it says <strong>FaceTime Video</strong> under the person's name.</p>
<p>Tap the green <strong>Accept</strong> button (or slide it, if the phone is locked). Their face fills the screen, and yours appears in a small box in the corner.</p>

<h4>The buttons during a FaceTime call</h4>
<p>The buttons sit at the bottom of the screen. If they disappear (they hide after a few seconds so you can see the person), <strong>tap the screen once</strong> to bring them back.</p>
<table class="acct-table">
  <tr><th>Button</th><th>What it does</th></tr>
  <tr><td><strong>&#127908; Microphone</strong></td><td>Mutes and unmutes you.</td></tr>
  <tr><td><strong>&#127909; Camera</strong></td><td>Turns your video off (they'll hear you but not see you) and back on.</td></tr>
  <tr><td><strong>&#128260; Flip</strong></td><td>Switches to the camera on the back of the phone, so they can see what you're looking at &mdash; your garden, a new rug, the grandkids' drawing. Tap again to show your face.</td></tr>
  <tr><td><strong style="color:#C0392B">&#10005; End</strong> (red)</td><td>Hangs up.</td></tr>
</table>

<h4>Tips for a good video call</h4>
<div class="steps">
  <div class="step"><div class="step-num">&#128161;</div><div class="step-content"><strong>Face a window or lamp</strong>, so the light is on your face, not behind you.</div></div>
  <div class="step"><div class="step-num">&#128400;</div><div class="step-content"><strong>Hold the phone at arm's length</strong>, a little above eye level. Or lean it against something on the table.</div></div>
  <div class="step"><div class="step-num">&#128266;</div><div class="step-content">FaceTime uses the loudspeaker automatically. Use the side volume buttons to make it louder.</div></div>
</div>

<h4>Leaving the FaceTime screen by accident</h4>
<p>Just like a phone call, a FaceTime call <strong>keeps going</strong> if you go to the Home Screen. Their video shrinks into a <strong>small floating picture</strong> on the screen. <strong>Tap that small picture</strong> to make it big again. (Or use the green marker at the top of the screen, like with phone calls.)</p>
<div class="asher-note" data-pose="clap">That's FaceTime! Try it with Ari, Anijke, or me this week.</div>
` },

  ]
});
