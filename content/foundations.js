/* Level 1 foundation lessons (v3). Written to be as simple as possible:
   short sentences, one idea per part (each <h4> starts a new one-screen part), few boxes. */
GUIDE.addModule({
  id: "foundations",
  title: "How Your Devices Work",
  intro: `The big ideas behind everything else.`,
  lessons: [

    { id: "f-welcome", title: "Welcome! How This Guide Works",
      html: `
<p style="font-size:1.2rem">Hi Celine. This guide is just for you.</p>
<p>It will teach you how your computer and your iPhone work, one small step at a time.</p>

<h4>Short and simple</h4>
<p>Each lesson is short &mdash; about <strong>5 minutes</strong>.</p>
<p>Each lesson is cut into small parts. When you finish reading a part, click the big purple button at the bottom that says <strong>Next part</strong>.</p>
<p>When a lesson is done, the guide remembers. Next time, it will open right where you left off.</p>

<h4>Nothing can break</h4>
<p>You can't break anything in this guide. Click anything you like.</p>
<p>Some lessons have <strong>pretend pictures</strong> of screens. They are just for practice.</p>
<p>Some lessons ask you a question. There's no score. If you pick a different answer, you'll get a hint and you can try again.</p>

<h4>Helpful buttons at the top</h4>
<p><strong>&#127968; Home</strong> &mdash; takes you back to the start page.</p>
<p><strong>A&minus; and A+</strong> &mdash; make the words smaller or bigger.</p>
<p><strong>&#128266; Read this to me</strong> &mdash; the computer reads the page out loud.</p>
<p>That's all you need to know. Click <strong>Next</strong> to begin your first real lesson.</p>
` },

    { id: "f-devices", title: "Your Computer and Your iPhone Are Both Computers",
      html: `
<p>You have two computers already: the <strong>computer on your desk</strong>, and the <strong>iPhone</strong> in your purse.</p>
<p>Your iPhone is a small computer that can also make phone calls.</p>
<div class="diagram">
  <div class="diagram-row">
    <div class="diagram-box d-coral" style="font-size:1.1rem">&#128187;<br>Your computer</div>
    <div class="diagram-box d-blue" style="font-size:1.1rem">&#128241;<br>Your iPhone</div>
  </div>
</div>
<p>The good news: they work in <strong>the same basic way</strong>. What you learn on one helps with the other.</p>

<h4>Every computer has the same four parts</h4>
<div class="steps">
  <div class="step"><div class="step-num">1</div><div class="step-content"><strong>A screen</strong> &mdash; what you look at.</div></div>
  <div class="step"><div class="step-num">2</div><div class="step-content"><strong>Apps</strong> &mdash; tools that each do one job. Chrome lets you visit websites. Photos shows your pictures. Phone makes calls.</div></div>
  <div class="step"><div class="step-num">3</div><div class="step-content"><strong>Storage</strong> &mdash; the computer's filing cabinet. It keeps your photos and papers.</div></div>
  <div class="step"><div class="step-num">4</div><div class="step-content"><strong>An internet connection</strong> &mdash; a road to the outside world.</div></div>
</div>

<h4>Different look, same idea</h4>
<table class="acct-table">
  <tr><th></th><th>&#128187; Computer</th><th>&#128241; iPhone</th></tr>
  <tr><td>How you point</td><td>The mouse</td><td>Your finger</td></tr>
  <tr><td>Where your apps are</td><td>The bar at the bottom of the screen, and the Start button</td><td>The Home Screen (the screen full of little squares)</td></tr>
  <tr><td>To visit websites</td><td>Chrome</td><td>Safari (or Chrome)</td></tr>
</table>
<p><strong>What about the iPad?</strong> An iPad is just a <strong>big iPhone</strong> without phone calls. Almost everything you learn about your iPhone works on the iPad too.</p>

<h4>Let's check</h4>
<div class="quiz">
  <div class="quiz-header">Think it through</div>
  <h3>Is your iPhone a computer?</h3>
  <div class="quiz-options">
    <button class="quiz-option" data-correct="true">Yes &mdash; a small one that can also make calls.</button>
    <button class="quiz-option" data-correct="false">No &mdash; it's only a telephone.</button>
  </div>
  <div class="quiz-feedback correct-fb">That's right! It has a screen, apps, storage, and an internet connection &mdash; just like your computer.</div>
  <div class="quiz-feedback incorrect-fb">It's actually a computer too! It has a screen, apps, storage, and an internet connection &mdash; just like the one on your desk.</div>
</div>
` },

    { id: "f-keep-visit", title: "Things You Keep, and Places You Visit",
      html: `
<p>This is the most important idea in the whole guide. Take your time with it.</p>
<p>Everything on a computer is one of two kinds:</p>
<div class="diagram">
  <div class="diagram-row">
    <div class="diagram-box d-coral" style="font-size:1.05rem">&#127968; Things you <strong>keep</strong><br><span style="font-weight:400">inside your computer</span></div>
    <div class="diagram-box d-purple" style="font-size:1.05rem">&#127970; Places you <strong>visit</strong><br><span style="font-weight:400">out on the internet</span></div>
  </div>
</div>

<h4>Things you keep</h4>
<p>Some things are kept <strong>inside</strong> your computer, like things kept inside your home:</p>
<div class="steps">
  <div class="step"><div class="step-num">&#128247;</div><div class="step-content">Photos you saved</div></div>
  <div class="step"><div class="step-num">&#127903;&#65039;</div><div class="step-content">A ticket or coupon you <strong>downloaded</strong></div></div>
  <div class="step"><div class="step-num">&#128196;</div><div class="step-content">A recipe or document you saved</div></div>
</div>
<p>These stay put. They are there even when the internet is off.</p>
<p>But they are <strong>only on that one computer</strong>. Your iPhone can't see them, and neither can Dad's computer.</p>

<h4>Places you visit</h4>
<p>Other things are <strong>not</strong> inside your computer at all. They live far away, on big computers owned by companies. You <strong>visit</strong> them over the internet:</p>
<div class="steps">
  <div class="step"><div class="step-num">&#128231;</div><div class="step-content"><strong>AOL Mail</strong> &mdash; your email</div></div>
  <div class="step"><div class="step-num">&#127974;</div><div class="step-content"><strong>Wells Fargo</strong> &mdash; your bank</div></div>
  <div class="step"><div class="step-num">&#128230;</div><div class="step-content"><strong>Amazon</strong> &mdash; a store</div></div>
</div>
<p>These are called <strong>websites</strong>. A website is like the bank on the corner: it isn't in your house, but you can go there.</p>
<p>Because they're far away, you can visit them from <strong>any</strong> computer, or from your iPhone.</p>

<h4>How to tell which is which</h4>
<p>Look at the top of the screen.</p>
<p>If you see a long white box with an address in it &mdash; like <strong>mail.aol.com</strong> &mdash; you are <strong>visiting</strong> a website.</p>
<p>If there's no address, you're looking at something <strong>kept</strong> on your computer.</p>

<div class="quiz">
  <div class="quiz-header">Think it through</div>
  <h3>Your AOL email: is it something you keep, or a place you visit?</h3>
  <div class="quiz-options">
    <button class="quiz-option" data-correct="false">Something I keep inside my computer</button>
    <button class="quiz-option" data-correct="true">A place I visit over the internet</button>
  </div>
  <div class="quiz-feedback correct-fb">Yes! Your email lives at AOL, far away. That's why you can read it on your computer <em>and</em> on your iPhone.</div>
  <div class="quiz-feedback incorrect-fb">Good guess, but your email actually lives at AOL, far away &mdash; it's a place you visit. That's why you can read it on your computer and on your iPhone.</div>
</div>
` },

    { id: "f-aol-door", title: "Your AOL Shortcut Is a Door, Not a Mailbox",
      html: `
<p>On your computer's screen, there's a little picture you double-click to get your email. That picture is called a <strong>shortcut</strong>.</p>
<p>It feels like your email lives inside that picture. It doesn't. Here's what really happens.</p>

<h4>What the shortcut does</h4>
<p>When you double-click the AOL shortcut:</p>
<div class="diagram">
  <div class="diagram-row">
    <div class="diagram-box d-coral">&#128433;&#65039; You double-click<br>the AOL picture</div>
    <div class="diagram-arrow">&#8594;</div>
    <div class="diagram-box d-blue">&#127760; Chrome opens</div>
    <div class="diagram-arrow">&#8594;</div>
    <div class="diagram-box d-purple">&#127970; Chrome goes to<br>AOL's website far away</div>
    <div class="diagram-arrow">&#8594;</div>
    <div class="diagram-box d-green">&#128231; Your emails<br>appear</div>
  </div>
</div>
<p>The shortcut is like a <strong>speed-dial button</strong>. It doesn't hold your email. It just takes you to AOL, fast.</p>

<h4>Where your emails really are</h4>
<p>Your emails are kept at <strong>AOL</strong>, on AOL's own computers, far away.</p>
<p>Think of the post office holding your letters. Your shortcut is the <strong>door to the post office</strong>. The letters aren't in the door &mdash; they're inside the post office.</p>
<p>So if your computer broke tomorrow, <strong>your emails would be safe</strong>. They're at AOL, not in your computer.</p>

<h4>You can open your email anywhere</h4>
<p>Because your email lives at AOL, you can open it from <strong>any</strong> computer or phone:</p>
<div class="steps">
  <div class="step"><div class="step-num">&#128187;</div><div class="step-content"><strong>Dad's computer, or any computer:</strong> open Chrome, type <strong>mail.aol.com</strong> at the top, and sign in with your AOL email and password.</div></div>
  <div class="step"><div class="step-num">&#128241;</div><div class="step-content"><strong>Your iPhone:</strong> open the AOL app, or open Safari and go to <strong>mail.aol.com</strong>.</div></div>
</div>
<p>You'll see the <strong>same emails</strong> every time. Same post office, different door.</p>

<h4>If the shortcut ever disappears</h4>
<p>Don't worry. Your email is fine. The door is gone, but the post office is still there.</p>
<p>Open <strong>Chrome</strong>, click in the long box at the top, type <strong>mail.aol.com</strong>, and press the <strong>Enter</strong> key.</p>

<div class="quiz">
  <div class="quiz-header">Think it through</div>
  <h3>You're at Dad's computer and want to read your email. What do you do?</h3>
  <div class="quiz-options">
    <button class="quiz-option" data-correct="false">I can't &mdash; my email is only on my computer.</button>
    <button class="quiz-option" data-correct="true">Open Chrome, go to mail.aol.com, and sign in.</button>
  </div>
  <div class="quiz-feedback correct-fb">Exactly! Any computer can open the door to AOL. Just sign in with your own email and password.</div>
  <div class="quiz-feedback incorrect-fb">Your email isn't on your computer &mdash; it's at AOL. So on Dad's computer, open Chrome, go to mail.aol.com, and sign in with your own email and password.</div>
</div>
` },

    { id: "f-file-journey", title: "A File's Journey: From Your Email to the Printer",
      html: `
<p>This lesson explains how to get something &mdash; like a ticket or a recipe &mdash; from one computer to another, so you can print it.</p>

<h4>What is a file?</h4>
<p>A <strong>file</strong> is one thing saved on a computer. Think of it as <strong>one sheet of paper</strong>.</p>
<p>The things you print are files:</p>
<div class="steps">
  <div class="step"><div class="step-num">&#127903;&#65039;</div><div class="step-content">A concert <strong>ticket</strong></div></div>
  <div class="step"><div class="step-num">&#127991;&#65039;</div><div class="step-content">A <strong>Groupon</strong> or coupon</div></div>
  <div class="step"><div class="step-num">&#128247;</div><div class="step-content">A <strong>photo</strong></div></div>
  <div class="step"><div class="step-num">&#127858;</div><div class="step-content">A <strong>recipe</strong></div></div>
  <div class="step"><div class="step-num">&#128196;</div><div class="step-content">A <strong>legal document</strong> or form</div></div>
</div>
<p>A file can be <strong>copied</strong> and <strong>sent</strong> to another computer &mdash; just like photocopying a paper and mailing it.</p>

<h4>The journey, in three steps</h4>
<div class="diagram">
  <div class="diagram-row">
    <div class="diagram-box d-blue">&#11015;&#65039; 1. Download<br><span style="font-weight:400">bring a copy<br>into your computer</span></div>
    <div class="diagram-arrow">&#8594;</div>
    <div class="diagram-box d-purple">&#128228; 2. Send<br><span style="font-weight:400">email a copy<br>to yourself</span></div>
    <div class="diagram-arrow">&#8594;</div>
    <div class="diagram-box d-green">&#128424;&#65039; 3. Open &amp; print<br><span style="font-weight:400">on the computer<br>with the printer</span></div>
  </div>
</div>
<p>Let's go through each step. Imagine your printer is connected to <strong>Dad's computer</strong>, and you want to print a recipe you found.</p>

<h4>Step 1: Download &mdash; bring a copy home</h4>
<p>When you see a <strong>Download</strong> button (or a little arrow pointing down &#11015;&#65039;) next to a ticket, coupon, or recipe, click it.</p>
<p>A copy comes into your computer and goes into a folder called <strong>Downloads</strong>. Now it's something you <strong>keep</strong>.</p>
<p><em>Good to know:</em> if the thing you want to print is just an <strong>email</strong>, you can skip this step. Your email already lives at AOL, so you can open it on Dad's computer directly (see Step 3).</p>

<h4>Step 2: Send &mdash; email a copy to yourself</h4>
<p>Remember: the file is only on <strong>your</strong> computer. Dad's computer can't see it. So you send it through the internet, using email.</p>
<div class="steps">
  <div class="step"><div class="step-num">1</div><div class="step-content">Open AOL Mail and click <strong>Compose</strong> (start a new email).</div></div>
  <div class="step"><div class="step-num">2</div><div class="step-content">In the <strong>To</strong> box, type <strong>your own email address</strong>. Yes &mdash; you're sending it to yourself!</div></div>
  <div class="step"><div class="step-num">3</div><div class="step-content">Click the <strong>paperclip</strong> &#128206; at the bottom. A window opens. Click <strong>Downloads</strong> on the left, then double-click your file.</div></div>
  <div class="step"><div class="step-num">4</div><div class="step-content">Wait until the file's name shows up in the email. Then click <strong>Send</strong>.</div></div>
</div>
<p>The original stays on your computer. A <strong>copy</strong> now waits for you at AOL.</p>

<h4>Step 3: Open it on the other computer, and print</h4>
<div class="steps">
  <div class="step"><div class="step-num">1</div><div class="step-content">Go to <strong>Dad's computer</strong> (the one with the printer).</div></div>
  <div class="step"><div class="step-num">2</div><div class="step-content">Open Chrome and go to <strong>mail.aol.com</strong>. Sign in with <strong>your</strong> AOL email and password.</div></div>
  <div class="step"><div class="step-num">3</div><div class="step-content">Open the email you sent yourself. Click the file at the bottom of the email to open it.</div></div>
  <div class="step"><div class="step-num">4</div><div class="step-content">Hold the <strong>Ctrl</strong> key and tap <strong>P</strong>. Check the printer's name, then click <strong>Print</strong>.</div></div>
  <div class="step"><div class="step-num">5</div><div class="step-content">When you're done, <strong>sign out</strong> of AOL on Dad's computer: click your name or picture in the top-right corner, then <strong>Sign out</strong>.</div></div>
</div>

<h4>Same idea, different places</h4>
<p>The three steps work almost anywhere:</p>
<table class="acct-table">
  <tr><th>Where you print</th><th>What changes</th></tr>
  <tr><td><strong>A printer that works with your own computer</strong></td><td>Skip Step 2. Open the file on your computer and press Ctrl + P.</td></tr>
  <tr><td><strong>A print shop or library</strong> (like a UPS Store)</td><td>Email the file to yourself (Step 2), then sign in to AOL on their computer &mdash; or email it to the address the shop gives you.</td></tr>
  <tr><td><strong>Your iPhone</strong></td><td>Photos and emails on your iPhone can be sent the same way: email them to yourself, then open them on the computer.</td></tr>
</table>
<div class="key-concept">
  <div class="box-label">The trick that works everywhere</div>
  <p><strong>Email it to yourself.</strong> Then you can open it on any computer or phone, just by signing in to AOL.</p>
</div>

<div class="quiz">
  <div class="quiz-header">Think it through</div>
  <h3>You downloaded a Groupon on your computer. Why can't Dad's computer see it yet?</h3>
  <div class="quiz-options">
    <button class="quiz-option" data-correct="true">Because it's only kept inside my computer. I need to email it to myself first.</button>
    <button class="quiz-option" data-correct="false">Because Dad's computer is broken.</button>
  </div>
  <div class="quiz-feedback correct-fb">Exactly. Downloaded files are kept on one computer. Email it to yourself, then open that email on Dad's computer and print.</div>
  <div class="quiz-feedback incorrect-fb">Dad's computer is fine! The Groupon is only kept inside <em>your</em> computer. Email it to yourself, then open that email on Dad's computer.</div>
</div>
` }

  ]
});
