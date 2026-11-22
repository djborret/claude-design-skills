# Interface copy

> Adapted from `SKILL.md` (Frontend Design 1.1.1, Apache 2.0; "More on writing in design" section) and from `reference/clarify.md` (Impeccable 4.8.0, Apache 2.0). Modified (2026): translated, own examples, a form-of-address rule based on the brief.

Labels: [V] verified, [H] hypothesis, [P] pending.

Words are on the page to make it easier to understand and to use. They are design content, not decoration.

## Voice

- Write from the user's side: "Your notifications", not "Webhook configuration".
- Active voice, simple verbs, sentence case ("Apply for a loan", not "APPLY FOR A LOAN" or "Apply For A Loan").
- **Form of address (a single rule for the three skills; `page-review` points here):** the one in the brief; if the brief doesn't say, choose a formal or informal register according to the audience and the country, and note it as an assumption [H]; never mix registers on the same page (in languages with a formal and an informal "you", never mix both).
- Plain language with the audience's regional vocabulary when the brief says so (for example "cell phone" or "mobile", the local name of the identity document, "installment"); currency with its symbol and the locale's format (see `robustness.md`).
- Clear and specific beats clever. Each piece of copy does a single job. No filler ("Welcome to the experience!").
- Don't invent claims (customer numbers, rates, awards) or promises, conditions or procedures the brief doesn't state ("no paperwork needed", "no forms", "instant approval"). Every benefit sentence must be traceable to the brief; if it can't, it goes. If the content doesn't exist, write it as a marked example and ask for the real data.

## Actions and navigation

- The button says what happens: "Save changes", not "Submit"; "See my simulation", not "Continue".
- The same action keeps its name throughout the flow: the "Sign" button produces the "Signed" notice.
- Destructive actions: name the object and the consequence ("Delete beneficiary. This can't be undone"). Prefer "Undo" over asking for confirmation when it can be recovered. If there is a confirmation, the button repeats the action ("Delete beneficiary"), never "Yes", "Accept" or "OK".
- Links make sense out of context: "See the loan requirements", not "Click here".

## Forms

- Labels always visible; example text inside the field is not a label.
- Format and requirements before submitting ("Document number without dots or spaces").
- Explain why you ask for a piece of data only if it isn't obvious.
- Mark required and optional the same way throughout the form.
- Validation says what to check and how to fix it, without blaming: "Enter an email address with @", not "Invalid email".
- Errors announced accessibly (`role="alert"` or `aria-live`) and next to the field.

## Errors

A useful error answers:
1. what failed;
2. why, when it is known and helps;
3. how to continue or what alternative remains.

Errors don't apologize and aren't vague. Don't show internal codes as the main message. Money, personal data or loss of access: seriously, no jokes.

Example: "We couldn't verify your document. Check that it is complete or try again in a few minutes."

## Loading, empty and success

- Loading: name the real operation ("Calculating your installment…"). A progress bar only if the progress is real; never invent it.
- Empty: tell apart first use, no results, filter and error. Explain the state and give the next action: "You don't have any applications yet. Simulate your first loan".
- Success: confirm the result; mention what comes next only if it changes what the person must do.

## Help and accessibility

- Help text answers an implicit question; it doesn't repeat the control.
- Uncommon detail: progressive disclosure (a collapsible section).
- Icon-only buttons: an accessible name (`aria-label`) equal to what they do.
- Alternative text that conveys the image's information; empty (`alt=""`) if it is decorative.
- Don't rely only on color, punctuation or an icon to carry the message.
- Complete messages, not concatenated fragments; leave room for the text to grow (translations are often longer).
