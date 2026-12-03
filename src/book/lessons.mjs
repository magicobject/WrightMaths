// Single source for the GCSE teacher lesson plans (public/courses/gcse/lessons/). Plan: docs/gcse-lesson-plans-plan.md.
//
// Almost all of a lesson plan is generated from the topic page itself (scripts/lessons-lib.mjs): the sections, the
// questions, the wrong-answer messages, the "I can" list, the earlier topics and the later ones. Only this file is
// written by hand: how each topic splits into lessons, a hook, and notes for the teacher.
//
// One entry per topic id (a live topic). Each lesson:
//   title      a short name for the lesson
//   sections   the ids of the topic page's own headings (h2), as the build gives them (see "On this page" on the topic page).
//              The build fails if one is not on the page.
//   questions  the question numbers to set, as in the answer key and the ?q= link: "6-10" or "1-3,40-42". They must be
//              on the page and inside the lesson's own sections (lesson 1 may also use the topic's warm-up).
//   hook       how to open the lesson: a question or a situation to put to the class. Plain text.
//   notes      what to watch for and how to explain it. Plain text, for the teacher.
//   can        (optional) which of the page's "I can" statements this lesson covers, numbered from 1. Default: all.
//   lookBack   (optional) narrows the starter to some of the topic's `needs`. Default: all of them.
//   lookAhead  (optional) narrows the plenary to some of the topic's unlocks and extension-panel links. Default: all.
//
// Hooks and notes go through the maths accuracy gate: someone other than their author checks every number and claim.
// Write them in plain words ("6 squared", "times", "minus") so the file stays plain ASCII.

export const LESSONS = {
  pythagoras: [
    {
      title: 'Finding the hypotenuse',
      sections: ['s-1-the-theorem', 's-check-your-knowledge-the-hypotenuse'],
      questions: '6-10',
      can: [1, 2],
      hook: `A television is sold as a "32 inch" screen. Is that the width of the screen? Take guesses, then reveal that the size is measured corner to corner, along the diagonal. Ask: why must the width be less than 32 inches? (The diagonal is the longest side of a right-angled triangle, so the width, which is a shorter side, is less.)`,
      notes: `Start with the picture of the squares on the sides of the 3, 4, 5 triangle (9 + 16 = 25) before any algebra. Insist that students label the hypotenuse first: it is the side opposite the right angle, and it is the side that stands alone in a squared + b squared = c squared. Two slips to catch early: adding the sides instead of the squares (9 + 40 = 49, rather than 81 + 1600 = 1681), and stopping at c squared without taking the square root. Use the sense check every time: the hypotenuse is longer than either shorter side but shorter than the two added together (for shorter sides of 9 and 40 it must be between 40 and 49; it is 41).`,
    },
    {
      title: 'Finding a shorter side',
      sections: ['s-2-finding-a-shorter-side', 's-check-your-knowledge-a-shorter-side'],
      questions: '15-18',
      can: [3],
      hook: `A 10 m ladder reaches a window 8 m up. How far from the wall must its foot be? Ask for a guess first, and ask whether 2 m (10 minus 8) is sensible: lengths do not subtract in a right-angled triangle. Then reveal 6 m: 10 squared minus 8 squared is 100 minus 64 = 36, and the square root of 36 is 6.`,
      notes: `The big idea is that the hypotenuse stands alone: add the squares to find it, subtract to find a shorter side. The quick check is that a shorter side must be less than the hypotenuse; an answer bigger than the hypotenuse means the squares were added. Teach the method with whole-number triples first (5, 12, 13 and 8, 15, 17 and 7, 24, 25), then move to answers that need a calculator and rounding. Remind students to keep the full calculator value while they work and to round only at the end.`,
    },
    {
      title: 'Is it a right-angled triangle?',
      sections: ['s-flip-it-the-theorem-backwards', 's-check-your-knowledge-flip-it'],
      questions: '19-24',
      can: [5],
      hook: `A builder pegs out a loop of rope with 12 equal gaps as a triangle with sides of 3, 4 and 5 gaps. The corner between the 3 and the 4 is a perfect right angle. Why does it work? Then ask: would sides of 3, 4 and 6 give a right angle? (3 squared + 4 squared = 25, which is 5 squared but not 6 squared, which is 36. So no.)`,
      notes: `Flipping the theorem round means testing a triangle rather than finding a length. In the test, c must be the longest side, so students find the longest side first rather than testing the sides in the order given. If the squares of the two shorter sides add up to the square of the longest, the triangle is right-angled. If the total is bigger, the triangle has no angle of 90 degrees or more (it is acute); if smaller, the biggest angle is more than 90 degrees (obtuse). A triangle with sides 4, 5 and 7 gives 16 + 25 = 41, which is less than 49, so it is obtuse. Close is not enough: the match must be exact.`,
    },
    {
      title: 'Pythagoras in real problems, and mixed practice',
      sections: ['s-3-using-it-in-the-real-world', 's-check-your-knowledge-in-context', 's-spot-the-mistake', 's-check-your-knowledge-mixed-review', 's-exam-style'],
      questions: '25-27,32-41',
      can: [2, 3, 7],
      hook: `A rectangular gate is 1.2 m wide and 0.9 m tall. How long must the diagonal brace be? Ask students to sketch the gate and show where the right angle is. Reveal 1.5 m: 1.2 squared is 1.44, 0.9 squared is 0.81, they total 2.25, and the square root of 2.25 is 1.5.`,
      notes: `The skill in context questions is spotting the right-angled triangle: ask students to sketch it and mark the right angle before any calculation. Ladders, diagonals of rectangles and distances on a grid all hide the same triangle. Each time, decide whether the unknown is the hypotenuse (add the squares) or a shorter side (subtract). In the mixed set, students must choose the method for themselves, so ask them to say which side is the hypotenuse before they start. In the exam-style questions, point out that the marks go for the steps: using the theorem, doing the arithmetic, and the answer.`,
    },
    {
      title: 'Higher: the proof, and three dimensions',
      sections: ['s-a-proof-you-can-check-higher', 's-check-your-knowledge-the-proof-higher', 's-4-pythagoras-in-three-dimensions-higher', 's-check-your-knowledge-three-dimensions-hi'],
      questions: '11-14,28-31',
      can: [4, 6],
      hook: `A box measures 2 m by 3 m by 6 m. What is the longest straight pole that fits inside it? Let students guess, then reveal 7 m: use the theorem twice, or note that 4 + 9 + 36 = 49 and the square root of 49 is 7.`,
      notes: `The area proof has two steps to make clear. First, the big square has side a + b in both pictures, so its area is the same. Arrangement 1 leaves a square on a and a square on b; arrangement 2 leaves one tilted square on c. Take away the same four triangles from both and a squared + b squared = c squared remains. Second, the tilted shape must really be a square: its four sides are all c, and each angle is 180 degrees minus 90 degrees = 90 degrees, because the two acute angles of a right-angled triangle add to 90 degrees. For three dimensions, draw the right-angled triangle on the floor of the box first (its hypotenuse is the diagonal of the base), then a second right-angled triangle standing up from it. Students who rush often add the three lengths instead of squaring them.`,
    },
  ],

  fractions: [
    {
      title: 'What a fraction is, and equivalent fractions',
      sections: ['s-1-what-a-fraction-is', 's-check-your-knowledge-parts-and-equivalen'],
      questions: '5-8',
      can: [1, 2],
      hook: `Show a pizza cut into 4 equal slices with 1 slice eaten, then the same pizza cut into 8 equal slices with 2 slices eaten. Is the same amount eaten? Ask what "equal" has to mean here, and why 1 quarter and 2 eighths are the same amount.`,
      notes: `Keep saying that the denominator names the size of the pieces and the numerator counts them. Equivalent fractions come from multiplying or dividing the numerator and the denominator by the same number; adding the same number to both is not a safe method, because it usually changes the value (add 1 to the top and bottom of 1 half and you get 2 thirds). Simplify fully by dividing by the highest common factor, so that the fraction cannot be cut down any further. The denominator can never be 0, because you cannot cut a whole into 0 parts.`,
    },
    {
      title: 'Adding and subtracting fractions',
      sections: ['s-2-adding-and-subtracting', 's-check-your-knowledge-add-and-subtract'],
      questions: '9-12',
      can: [3],
      hook: `A pizza is cut into 8 equal slices. You eat half of it and a friend eats a quarter of it. Is that 2 sixths altogether? Ask why 1 half + 1 quarter cannot be 2 sixths, then show with the slices that you have eaten 6 eighths, which is 3 quarters.`,
      notes: `The slip to expect is adding the numerators and the denominators (1 half + 1 quarter = 2 sixths). Show with a picture that the pieces must be the same size before they can be counted together: the denominator is never added. Use a common denominator, such as the lowest common multiple of the two denominators, then add or subtract the numerators and simplify the answer.`,
    },
    {
      title: 'Multiplying and dividing fractions',
      sections: ['s-3-multiplying-and-dividing', 's-check-your-knowledge-multiply-and-divide'],
      questions: '13-19',
      can: [4],
      hook: `How many halves fit into 3? Draw 3 bars, split each into halves and count them: there are 6. So 3 divided by 1 half is 6. Ask what students notice about this answer and 3 times 2.`,
      notes: `Multiplying: multiply the numerators and multiply the denominators, cancelling common factors first to keep the numbers small. Dividing: turn the second fraction upside down (use its reciprocal) and multiply. The page explains why with halves and quarters: dividing by 1 half gives twice as many, which is the same as multiplying by 2. A common slip is multiplying when the question divides by a fraction. A useful check: dividing a positive number by a fraction between 0 and 1 makes the answer bigger.`,
    },
    {
      title: 'Working backwards, and fractions as decimals',
      sections: ['s-flip-it-run-it-backwards', 's-check-your-knowledge-flip-it', 's-4-fractions-as-decimals', 's-check-your-knowledge-fractions-as-decima', 's-5-will-the-decimal-stop', 's-check-your-knowledge-will-the-decimal-st'],
      questions: '20-24,50-62',
      can: [5, 6, 7],
      hook: `Use a calculator, or long division, on 1 quarter and on 1 third. One decimal stops and the other goes on for ever. What is different about 4 and 3?`,
      notes: `This lesson holds two ideas, so split it if the class needs the time. Working backwards: if 3 fifths of a number is 24, then three fifths equal 24, so one fifth is 8 and the whole is 5 times 8 = 40. Divide first, then multiply. For decimals, write the fraction in its simplest form first, then write its denominator as a product of prime factors. If the only primes are 2 and 5 the decimal stops; any other prime means it recurs. For example, 3 twelfths simplifies to 1 quarter, so it stops, even though 12 has a factor of 3. In dot notation the dots go over the first and last digits of the repeating block.`,
    },
    {
      title: 'Mixed practice and exam questions',
      sections: ['s-spot-the-mistake', 's-check-your-knowledge-mixed-review', 's-exam-style'],
      questions: '25-36',
      can: [1, 2, 3, 4, 5],
      hook: `Which is bigger, 3 fifths or 5 eighths? Ask students to find different ways to decide: a common denominator (24 over 40 and 25 over 40), decimals (0.6 and 0.625), or how far each is above 1 half (1 tenth and 1 eighth). 5 eighths is bigger.`,
      notes: `Mixed practice is where students choose the operation for themselves. Ask them to say what the question is asking before they calculate: a part, the rest, or the whole. Several of the wrong-answer messages in this set are "right number, wrong question", such as finding the amount spent when the question asks for the amount left. In the exam-style questions, remind students to simplify a fraction answer and to show their working so that it can earn method marks.`,
    },
    {
      title: 'Higher: recurring decimals as fractions',
      sections: ['s-6-recurring-decimals-as-fractions-higher', 's-check-your-knowledge-recurring-decimals-', 's-7-when-only-some-digits-repeat-higher', 's-check-your-knowledge-mixed-recurring-dec', 's-is-0-999-equal-to-1-higher', 's-check-your-knowledge-is-0-999-equal-to-1'],
      questions: '63-81',
      can: [8, 9],
      hook: `What is 0.999... with the 9s going on for ever? Take a vote: is it less than 1, or equal to 1? Ask what number you could add to 0.999... to make 1, and what that suggests.`,
      notes: `Method: call the decimal x, multiply by 10, 100 or 1000 so that the repeating tails line up, subtract, then divide and simplify. Use 10 for a block of one digit, 100 for two digits and 1000 for three. When only some of the digits repeat, subtract the pair of multiples whose tails line up. For 0.1666..., 10x = 1.666... and 100x = 16.666..., so 90x = 15 and x = 1 sixth. For 0.999..., 10x = 9.999..., so 9x = 9 and x = 1: the numbers 1 and 0.999... are two names for the same number, in the same way that 1 half and 2 quarters are.`,
    },
  ],

  sequences: [
    {
      title: 'Term-to-term and position-to-term rules',
      sections: ['s-1-term-to-term-rules', 's-check-your-knowledge-term-to-term-rules', 's-2-finding-any-term-from-its-position', 's-check-your-knowledge-finding-a-term'],
      questions: '6-15',
      can: [1, 2],
      hook: `Write 3, 10, 17, 24 on the board. Ask for the next term, then for the 100th term. Which question is easier if you have a rule that works from the position?`,
      notes: `Be exact about the two kinds of rule. A term-to-term rule says how to get from one term to the next (add 7). A position-to-term rule, the nth term, gives any term straight from its position (7n minus 4 gives 3, 10, 17, 24). To find a term from the nth term, replace n by the position, then multiply before adding or subtracting (BIDMAS). Slips to expect: reading the gap wrongly (3 to 10 is 7, not 6), and counting terms instead of jumps (from the 1st term to the 6th term there are 5 jumps).`,
    },
    {
      title: 'The nth term of a linear sequence',
      sections: ['s-3-finding-the-nth-term-of-a-linear-seque', 's-check-your-knowledge-the-nth-term'],
      questions: '16-21',
      can: [2, 5],
      hook: `A row of squares is made from matchsticks: 1 square uses 4 sticks, 2 squares use 7, 3 squares use 10. How many sticks for 10 squares? Ask students to look at how the pattern grows (3 more sticks for each new square) and to explain how they would count it. The answer is 31.`,
      notes: `The gap goes in front of n; then check n = 1 and fix the start. For 5, 8, 11, 14 the gap is 3 and 3n gives 3, 6, 9, 12, so add 2: the nth term is 3n + 2. For a sequence that goes down the number in front of n is negative: 20, 17, 14 has nth term 23 minus 3n. A reliable check is to put n = 1, 2, 3 into the answer and see the sequence again. For matchstick and tile patterns, link the gap to the number of new sticks or tiles added each time.`,
    },
    {
      title: 'Is this number in the sequence?',
      sections: ['s-4-is-this-number-in-the-sequence', 's-check-your-knowledge-is-it-in-the-sequen'],
      questions: '22-26',
      can: [3],
      hook: `Is 100 in the sequence 2, 9, 16, 23, ...? Students may carry on adding 7 until they pass 100. Then show the quicker way: the nth term is 7n minus 5, and 7n minus 5 = 100 gives 7n = 105, so n = 15 and 100 is the 15th term.`,
      notes: `Undo the nth term in the opposite order. For 4n minus 1 = 99, add 1 (4n = 100), then divide by 4 (n = 25). A number is in the sequence only if n comes out as a whole number, because a position cannot be a decimal. If n is a decimal, say clearly that the number is not in the sequence. Being close to a term does not make a number a term.`,
    },
    {
      title: 'Other kinds of sequence',
      sections: ['s-5-other-kinds-of-sequence', 's-check-your-knowledge-multiplying-and-fib', 's-6-quadratic-sequences-higher', 's-check-your-knowledge-quadratic-sequences'],
      questions: '27-34',
      can: [4],
      hook: `Fold a piece of paper in half, then again, and again. How many layers are there after 1, 2, 3 and 4 folds? Is the pattern adding the same amount each time? (The layers are 2, 4, 8, 16: they double each time.)`,
      notes: `Test the gaps first. If they are not equal, divide each term by the one before it: if those answers are all the same, the sequence multiplies by that number (2, 6, 18, 54 multiplies by 3). In a Fibonacci-type sequence each term is the sum of the two before it (3, 4, 7, 11, 18). Higher: in a quadratic sequence the gaps change by the same amount each time, and the nth term starts with half of that second difference, times n squared.`,
    },
    {
      title: 'Rule and pattern both ways, and exam practice',
      sections: ['s-flip-it-from-the-rule-to-the-pattern-and', 's-check-your-knowledge-flip-it', 's-spot-the-mistake', 's-check-your-knowledge-mixed-review', 's-exam-style'],
      questions: '35-51',
      can: [2, 3, 5],
      hook: `Give students the nth term 3n + 4 and ask them to write the first four terms. Then give them 7, 10, 13, 16 and ask for the rule. Which way round is easier, and why? (From the rule to the terms you substitute; from the terms to the rule you find the gap, then fix the start.)`,
      notes: `Flip it asks students to move both ways between a rule and a pattern: the term-to-term rule carries a pattern on a few steps, and the nth term jumps to a far-off term or tests a number. In the exam-style questions, show students how to set out a test such as 4n + 3 = 50: 4n = 47, so n = 11.75, which is not a whole number, so 50 is not in the sequence.`,
    },
  ],

  'algebra-basics': [
    {
      title: 'Letters, expressions and substitution',
      sections: ['s-1-letters-stand-for-numbers', 's-check-your-knowledge-letters-and-express', 's-2-putting-numbers-in-substitution', 's-check-your-knowledge-substitution'],
      questions: '5-18',
      can: [1, 2],
      hook: `A bike hire shop charges a fixed 25 pounds plus 8 pounds for each hour. Ask the class for the cost of 1, 2 and 3 hours (33, 41 and 49 pounds). Then ask for one way to write the cost for any number of hours, h. (8h + 25 pounds.) Why is the 8 joined to the h, and why does the 25 stand on its own?`,
      notes: `A letter stands for a number, so the usual rules of arithmetic still apply. 6n means 6 times n, and the number is written first. Word order matters when writing an expression: "multiply a number by 6, then take away 1" is 6n minus 1, but "take 1 from a number, then multiply by 6" is 6(n minus 1). When substituting, write the value in brackets, then follow the order of operations. Slips to expect: joining the digits (when n = 9, 7n is 63, not 79); losing the sign when squaring a negative (when x = minus 5, x squared is (minus 5) squared = 25, not minus 25); and squaring the number in front as well (when x = 7, 4x squared is 4 times 49 = 196, not 28 squared = 784).`,
    },
    {
      title: 'Collecting like terms and expanding brackets',
      sections: ['s-3-collecting-like-terms', 's-check-your-knowledge-simplifying', 's-4-brackets-expanding', 's-check-your-knowledge-expanding'],
      questions: '19-30',
      can: [3, 4],
      hook: `A pencil costs p pence and a rubber costs r pence. Ana buys 4 pencils and 1 rubber; Ben buys 2 pencils and 3 rubbers. Ask the class to write what they spend altogether, as simply as they can. (6p + 4r.) Can it be simpler still? Why can 4p and 2p be added, but 6p and 4r cannot?`,
      notes: `Like terms have exactly the same letter part: 5y and minus 2y are like terms, but 5y and y squared are not, and nor are 5y and 5. Each term keeps the sign in front of it, so 9m minus 4 minus 2m + 7 = 7m + 3. For expanding, draw the area model: 7(k + 4) is a rectangle 7 tall, split into widths k and 4, so its area is 7k + 28. The slip to expect is 7k + 4, multiplying only the first term. With a minus inside, keep the sign: 8(w minus 4) = 8w minus 32. Students can check an expansion by putting in a number: with k = 3, 7 times 7 = 49 and 21 + 28 = 49.`,
    },
    {
      title: 'The equals sign as a balance, and running it backwards',
      sections: ['s-5-the-equals-sign-is-a-balance', 's-check-your-knowledge-the-balance', 's-flip-it-put-numbers-in-or-find-the-numbe', 's-check-your-knowledge-flip-it'],
      questions: '31-40',
      can: [5, 6],
      hook: `Draw a balance with 6 equal bags of sweets and 5 loose sweets on one pan, and 59 loose sweets on the other. How many sweets are in each bag? (9: take the 5 loose sweets off both pans to leave 6 bags balancing 54, so each bag holds 9.) Ask how students worked it out, and whether they undid the steps in the opposite order.`,
      notes: `The equals sign means "has the same value as", not "the answer comes next". Students who read it as "makes" write chains such as 7 + 2 = 9 times 6 = 54, which is a false statement because 7 + 2 is not 54. The solution of an equation is the value that balances both sides, so check it by putting it back in. Flip it pairs substituting with solving, and expanding with factorising: 7(x + 3) = 7x + 21 read from right to left is factorising. Take out the highest common factor: 9x + 63 = 9(x + 7). Writing 3(3x + 21) is equal, but not fully factorised. Check every factorising by expanding it again.`,
    },
    {
      title: 'Mixed practice and exam questions',
      sections: ['s-spot-the-mistake', 's-check-your-knowledge-mixed-review', 's-exam-style', 's-check-your-knowledge-on-the-job'],
      questions: '41-51,57-61',
      can: [1, 2, 3, 4, 5, 6],
      hook: `Is 4(n + 7) always, sometimes or never equal to 4n + 7? Ask students to try n = 0, n = 3 and n = 4 (28 and 7, 40 and 19, 44 and 23). Then ask them to explain why: 4(n + 7) is 4n + 28, so it is always 21 more. Never equal.`,
      notes: `Mixed practice is where students choose the skill for themselves, so ask them to say first whether a question wants an expression, a value or a simpler form. In exam questions the marks go for method: ask for the substitution written out, with brackets round any negative, before the arithmetic. "Expand and simplify" is two steps: 4(y + 2) + 2(y minus 3) = 4y + 8 + 2y minus 6 = 6y + 2. Spot the mistake is a chance to test a claim with a number: one value of the letter that gives different answers proves two expressions are not equal. One value that gives the same answer does not prove they are equal. The on-the-job questions use real formulas: read what each letter stands for before substituting.`,
    },
    {
      title: 'Going further: double brackets',
      sections: ['s-going-further', 's-going-further-double-brackets', 's-check-your-knowledge-double-brackets'],
      questions: '52-56',
      can: [7],
      hook: `A square garden has sides of x metres. It is made 1 m longer and 8 m wider. Ask students to sketch the new garden and split it into four rectangles. What is its area? (x squared + 8x + x + 8, which is x squared + 9x + 8 square metres.)`,
      notes: `Every term in the first bracket multiplies every term in the second, so two brackets of two terms give four products. The box method shows the four pieces; the two middle pieces are like terms and collect. The slip to expect is (x + 3) squared = x squared + 9, leaving out the middle terms. The box shows x squared + 3x + 3x + 9 = x squared + 6x + 9. Check with a number: when x = 5, 8 squared = 64 and 25 + 30 + 9 = 64.`,
    },
  ],

  'solving-equations': [
    {
      title: 'One-step and two-step equations',
      sections: ['s-1-an-equation-is-a-balance', 's-check-your-knowledge-one-step-equations', 's-2-two-steps', 's-check-your-knowledge-two-step-equations'],
      questions: '3-16',
      can: [1, 4],
      hook: `A gym charges a 26 pound joining fee, then 7 pounds for each visit. Sam has paid 89 pounds altogether, fee included. How many visits has Sam made? Let students find it any way they like, then compare methods. (9 visits: 89 minus 26 = 63, and 63 divided by 7 = 9.) Ask them to write it as an equation, 7v + 26 = 89, and to notice that they undid the steps in the opposite order.`,
      notes: `An equation is a balance: do the same thing to both sides, and use the inverse operation to undo what was done to x. In a two-step equation such as 5x + 8 = 43, x was multiplied by 5 and then 8 was added, so undo the adding first (5x = 35), then the multiplying (x = 7). Slips to expect: undoing the steps in the wrong order, and using the same operation instead of its inverse (x minus 9 = 33 gives x = 42, not 24; x divided by 4 = 19 gives x = 76). A solution does not have to be a positive whole number: 4x + 47 = 39 gives 4x = minus 8, so x = minus 2. Ask for a check every time by putting the answer back in: 5 times 7 + 8 = 43.`,
    },
    {
      title: 'Brackets, x on both sides, and fractions',
      sections: ['s-3-brackets-and-letters-on-both-sides', 's-check-your-knowledge-brackets-and-both-s', 's-4-equations-with-fractions', 's-check-your-knowledge-equations-with-frac'],
      questions: '17-24',
      can: [2, 3],
      hook: `Two phone plans: Plan A costs 9 pounds a month plus 2 pounds for each gigabyte of data; Plan B costs 4 pounds a month plus 3 pounds for each gigabyte. For how many gigabytes do they cost the same? Ask students to write the equation 2g + 9 = 3g + 4 and to say what is different about it: the letter is on both sides. (5 gigabytes, when both plans cost 19 pounds.)`,
      notes: `Brackets: expand first, multiplying every term inside. 6(x + 4) = 66 becomes 6x + 24 = 66, so 6x = 42 and x = 7; the slip is writing 6x + 4. Letters on both sides: take away the smaller x term from both sides so that the x term left is positive. 9x + 4 = 2x + 53 becomes 7x + 4 = 53, so 7x = 49 and x = 7. Fractions: multiply every term on both sides by the denominator. For x divided by 4, plus 6 = 19, multiplying by 4 gives x + 24 = 76, so x = 52; the slip is forgetting to multiply the 6. When the numerator has two terms, put it in brackets: (x + 4) divided by 7 = 9 gives x + 4 = 63, so x = 59.`,
    },
    {
      title: 'Building an equation, and spotting the mistake',
      sections: ['s-flip-it-build-the-equation', 's-check-your-knowledge-flip-it', 's-spot-the-mistake'],
      questions: '25-31',
      can: [5, 6],
      hook: `"I think of a number, add 26, then multiply by 3. The answer is 177. What was my number?" Ask students to write the equation, and why it needs a bracket. (3(x + 26) = 177. Undo in reverse order: 177 divided by 3 = 59, then 59 minus 26 = 33.)`,
      notes: `A number puzzle is an equation told in words. Say what the letter stands for first, then write each step in order, with a bracket when a step acts on everything so far: "add 5, then multiply by 4" is 4(x + 5), not 4x + 5. Solve by undoing the steps in reverse. Spot the mistake shows two slips: using the operation itself instead of its inverse, and multiplying only the first term in a bracket. Watch for sign slips too: taking 2x from both sides of 5x + 9 = 2x + 33 gives 3x + 9 = 33, so 3x = 24 and x = 8; a common slip is to take the 9 from one side only. A minus in front of a bracket multiplies every term inside: minus 3(x minus 8) is minus 3x + 24, not minus 3x minus 24.`,
    },
    {
      title: 'Mixed practice, exam questions and real problems',
      sections: ['s-check-your-knowledge-mixed-review', 's-exam-style', 's-going-further', 's-check-your-knowledge-on-the-job'],
      questions: '32-54',
      can: [1, 2, 3, 4, 5, 6],
      hook: `Tom has 4 times as many stickers as Ella. Together they have 95. How many has each of them? Before anyone solves it, ask: what should the letter stand for? (Let e be the number Ella has. Then e + 4e = 95, so 5e = 95, e = 19, and Tom has 76.)`,
      notes: `In mixed practice students choose the first move: expand the brackets, clear the fractions, or collect the x terms. Ask them to say the first move aloud before writing. In "show that" questions the answer is given, so every step must be written and the last line must match it. In "form and solve" questions there are marks for the equation as well as for the answer, so write the equation down before solving it. Check a solution in the equation as first written, not in a later line where a slip may already have crept in. The on-the-job questions have units: put them in the answer.`,
    },
  ],

  'rearranging-formulae': [
    {
      title: 'Using a formula, and making a letter the subject',
      sections: ['s-1-formulae-and-putting-numbers-in', 's-check-your-knowledge-putting-numbers-in', 's-2-making-a-letter-the-subject', 's-check-your-knowledge-one-step'],
      questions: '5-16',
      can: [1, 2],
      hook: `The perimeter of a square is P = 4s. A square paddock needs 108 m of fencing. How long is each side? (27 m.) Ask students how they found it, then ask for a formula that gives the side straight from the perimeter. (s = P divided by 4.)`,
      notes: `A formula is a rule linking quantities, and each letter stands for something real, so say the units. Substitute with the order of operations: in P = 2(l + w) with l = 9 and w = 4, P = 2 times 13 = 26, not 2 times 9 + 4 = 22. To make a letter the subject, undo what has been done to it, on both sides, exactly as in solving an equation. In P = 4s, s is multiplied by 4, so divide both sides by 4. The slip to expect is s = P minus 4, from reading 4s as "4 add s". Ask for a check with numbers each time: a side of 27 m gives a perimeter of 108 m, and 108 divided by 4 = 27.`,
    },
    {
      title: 'Two-step rearranging, and using a formula backwards',
      sections: ['s-3-two-steps', 's-check-your-knowledge-two-steps', 's-flip-it-run-it-backwards', 's-check-your-knowledge-flip-it'],
      questions: '17-23,28-34',
      can: [3, 5],
      hook: `A rough rule for changing miles to kilometres is k = 8m divided by 5. How many kilometres is 80 miles? (128.) A road sign in France says 112 km. How many miles is that? Ask: if you had to convert a whole page of signs, what would you do first? (Rearrange once: m = 5k divided by 8, so 112 km is 70 miles.)`,
      notes: `Undo in the reverse order of what was done to the letter. In y = 6x + 13, x was multiplied by 6 and then 13 was added, so take 13 from both sides first, then divide by 6: x = (y minus 13) divided by 6. The bracket matters: without it only the 13 is divided. A fraction line works like a bracket too: in y = (x + 5) divided by 3 the whole of x + 5 is divided, so multiply both sides by 3 first, then take 5 away: x = 3y minus 5. Check a rearrangement with numbers: when x = 3, y = 31, and (31 minus 13) divided by 6 = 3. Running a formula backwards asks what must go in; if you need that many times, rearrange once and then substitute.`,
    },
    {
      title: 'Mixed practice, exam questions and formulas at work',
      sections: ['s-spot-the-mistake', 's-check-your-knowledge-mixed-review', 's-exam-style', 's-check-your-knowledge-on-the-job'],
      questions: '35-50,55-61',
      can: [1, 2, 3, 5],
      hook: `Jo makes b the subject of A = 9b + c and writes b = A divided by 9, minus c. Is Jo right? Ask students to test it with b = 7 and c = 4, so A = 67. Jo's formula gives 67 divided by 9, minus 4, which is about 3.4, not 7. The correct rearrangement is b = (A minus c) divided by 9, and (67 minus 4) divided by 9 = 7.`,
      notes: `Before rearranging, ask which letter is wanted and what has been done to it, in order. Testing with numbers is a dependable check: choose values, work out the other letter, then see whether the rearranged formula gives back the value you started with. The Spot the mistake slips are undoing in the wrong order, turning a fraction upside down, and dividing only part of one side. In exam questions, write each step on a new line so that the method marks can be given. The on-the-job formulas come with units: say what each letter measures before putting numbers in.`,
    },
    {
      title: 'Higher: squares, roots, and the letter on both sides',
      sections: ['s-4-squares-and-roots-higher', 's-check-your-knowledge-squares-and-roots-h', 's-going-further'],
      questions: '24-27,51-54',
      can: [4],
      hook: `A stone dropped from a cliff falls roughly d = 5t squared metres in t seconds. How long does it take to fall 245 m? (t squared = 245 divided by 5 = 49, so t = 7 seconds.) Ask students to write t as the subject: t = the square root of (d divided by 5).`,
      notes: `Undo in reverse order: get the squared letter on its own first, then take the square root of both sides. For y = 3k squared, divide by 3 and then take the root: k = the square root of (y divided by 3). The slip is taking the root of y alone and dividing afterwards. A square root has a positive and a negative value; for a length or a time, take the positive one. When the letter is on both sides, collect the terms with that letter on one side and factorise it out. From px = qx + 7: px minus qx = 7, so x(p minus q) = 7 and x = 7 divided by (p minus q). This works only when p and q are different, because you cannot divide by 0.`,
    },
  ],

  'simultaneous-equations': [
    {
      title: 'Two clues, and elimination by adding or subtracting',
      sections: ['s-1-two-clues-two-unknowns', 's-check-your-knowledge-pairs-that-fit', 's-2-elimination-add-or-subtract', 's-check-your-knowledge-add-or-subtract'],
      questions: '5-14',
      can: [1, 2],
      hook: `"I am thinking of two numbers. They add up to 91, and one is 9 more than the other." Ask for pairs that fit the first clue only, then for the pair that fits both. (50 and 41: 50 + 41 = 91 and 50 minus 41 = 9.) Ask why one clue on its own was not enough.`,
      notes: `A solution is a pair of values that makes both equations true; a pair that fits one equation only is not a solution. Elimination removes one letter by adding or subtracting the equations. The rule is about the letter you want to remove: same sign, subtract; different signs, add. For 5x + 3y = 8 and 2x + 3y = 5, both have +3y, so subtract: 3x = 3, x = 1, then y = 1. For x + 5y = 7 and 2x minus 5y = minus 1, the y terms have different signs, so add: 3x = 6, x = 2, then y = 1. Slips to expect: subtracting the letters but adding the numbers on the right, and getting the sign wrong when taking away a negative term. Ask for a check in both equations every time.`,
    },
    {
      title: 'Elimination by multiplying first, and substitution',
      sections: ['s-3-elimination-multiply-first', 's-check-your-knowledge-multiply-first', 's-4-substitution', 's-check-your-knowledge-substitution'],
      questions: '15-26',
      can: [3, 4],
      hook: `2 apples and 1 banana cost 80p. What do 4 apples and 2 bananas cost? (160p.) Ask how students knew without finding either price. Doubling everything keeps the statement true, just as doubling what is on both pans keeps a balance level. That is the move this lesson uses to make a letter match.`,
      notes: `Multiply a whole equation, every term on both sides, so that one letter has the same number in front in both equations. For 3x + 2y = 8 and x + y = 3, multiply the second by 2 to get 2x + 2y = 6, then subtract: x = 2 and y = 1. The slip to expect is multiplying the letters but not the number on the right. Substitution suits a pair where one letter is already on its own. With y = 3x minus 1 and 5x minus y = 5, write the expression in brackets: 5x minus (3x minus 1) = 5, so 2x + 1 = 5, x = 2 and y = 5. Without the bracket students write 5x minus 3x minus 1 = 5 and get x = 3, which fails the check.`,
    },
    {
      title: 'Word problems, and the graph picture',
      sections: ['s-5-from-words-to-equations', 's-check-your-knowledge-word-problems', 's-6-the-graph-picture', 's-check-your-knowledge-the-graph-picture', 's-going-further'],
      questions: '27-36,62-66',
      can: [5, 6],
      hook: `A farmer keeps hens and sheep. Altogether there are 59 heads and 136 legs. How many of each animal are there? Let students try, then ask which two facts they used and write them as h + s = 59 and 2h + 4s = 136. (50 hens and 9 sheep.)`,
      notes: `In word problems, say what each letter stands for, with its unit, before writing any equation, and answer in words at the end. Then check the answer against the story, not just the equations. On a graph, each equation is a straight line and the solution is the point where the two lines cross; a crossing between grid lines can only be read roughly, so algebra gives the exact answer. Going further looks at the cases with no single answer: two different parallel lines, such as x + 3y = 2 and x + 3y = 7, never meet, so there is no solution. Two equations for the same line, such as x + 3y = 2 and 3x + 9y = 6, have endless solutions.`,
    },
    {
      title: 'Checking a pair, mixed practice and exam questions',
      sections: ['s-flip-it-run-it-backwards', 's-check-your-knowledge-flip-it', 's-spot-the-mistake', 's-check-your-knowledge-mixed-review', 's-exam-style'],
      questions: '41-61',
      can: [1, 2, 3, 4, 5, 6],
      hook: `x = 0, y = 2 makes x + 3y = 6 true. Is it the solution of the pair x + 3y = 6 and 2x minus y = 5? Ask students to check. (No: 2 times 0 minus 2 = minus 2, not 5. The solution is x = 3, y = 1.)`,
      notes: `A full check uses both equations: a pair that fits only one of them is not the solution. Running it backwards, students build a pair from a given solution. For x = 6, y = minus 1, any two different combinations will do, such as x + y = 5 and 2x + 3y = 9. In mixed practice the choice of method is part of the question: if one letter is already on its own, substitution is often quickest; otherwise use elimination. In exam answers, number the equations, say what is done to each (for example, "multiply (2) by 3"), and give the answer as a pair of values.`,
    },
    {
      title: 'Higher: harder pairs, and a line and a parabola',
      sections: ['s-7-harder-pairs-higher', 's-check-your-knowledge-harder-pairs-higher', 's-a-line-and-a-parabola-higher', 's-check-your-knowledge-a-line-and-a-parabo'],
      questions: '37-40,67-73',
      can: [2, 3, 7],
      hook: `Sketch the curve y = x squared and the line y = 5x minus 6 on the same axes. How many times do they cross? Ask students to find the crossing points by solving x squared = 5x minus 6. (x squared minus 5x + 6 = 0, so (x minus 2)(x minus 3) = 0. The points are (2, 4) and (3, 9).)`,
      notes: `Harder pairs: tidy first, so that each equation has the letters on the left and the number on the right, then choose a method. A line and a parabola: substitute the line into the curve, move every term to one side so that it equals 0, and solve the quadratic. For y = x squared + 2 and y = 3x: x squared minus 3x + 2 = 0, so x = 1 or x = 2. Find each y from the line, which is easier, then check in the curve: the pairs are (1, 3) and (2, 6). The slip to expect is stopping at the two x values. A line can meet a parabola twice, once or not at all, so the quadratic may give two solutions, one or none.`,
    },
    {
      title: 'Higher: a line and a circle, and crossing points from a graph',
      sections: ['s-a-line-and-a-circle-higher', 's-check-your-knowledge-a-line-and-a-circle', 's-reading-line-and-curve-pairs-from-a-grap', 's-check-your-knowledge-from-the-graph-high', 's-line-and-curve-pairs-run-backwards-highe', 's-check-your-knowledge-run-it-backwards-hi'],
      questions: '74-86',
      can: [8, 9],
      hook: `Where does the line y = x cross the circle x squared + y squared = 128? Ask for a sketch first: how many crossing points should there be? (Two. Substituting gives x squared + x squared = 128, so x squared = 64 and x = 8 or minus 8. The points are (8, 8) and (minus 8, minus 8).)`,
      notes: `Replace y with the line's expression in brackets and expand carefully: with y = x minus 2, y squared is (x minus 2) squared = x squared minus 4x + 4, not x squared + 4. Collect the terms, make one side 0, divide by any common factor, then factorise. A line can cross a circle twice, touch it once, or miss it, so the quadratic may give two solutions, one or none. When reading crossing points from a graph, read each as a pair (along, then up) and check it in both equations; a reading between grid lines is only approximate. Running it backwards: a crossing point fits both equations, so put its x into the line to find y, then put the pair into the curve to find the unknown.`,
    },
  ],

  'quadratic-equations': [
    {
      title: 'Expanding double brackets',
      sections: ['s-1-expanding-double-brackets', 's-check-your-knowledge-expanding', 's-2-minus-signs-squares-and-a-special-case', 's-check-your-knowledge-signs-and-squares'],
      questions: '5-16',
      can: [1],
      hook: `Without a calculator, work out 92 times 88. Collect methods, then show (90 + 2)(90 minus 2) = 90 squared minus 2 squared = 8100 minus 4 = 8096. Ask why the two middle terms disappeared.`,
      notes: `Use the grid: every term in one bracket multiplies every term in the other, giving four pieces, and the two middle pieces are like terms. In (x + a)(x + b) the middle number is a + b and the last number is a times b: (x + 1)(x + 8) = x squared + 9x + 8. With a minus sign, keep the sign with its number: (x minus 2)(x + 4) = x squared + 4x minus 2x minus 8 = x squared + 2x minus 8. The slip to expect with a squared bracket is (2x minus 1) squared = 4x squared + 1 or 4x squared minus 1; write it as (2x minus 1)(2x minus 1) and use the grid to get 4x squared minus 4x + 1. When the brackets differ only in sign, the middle terms cancel: (x + 1)(x minus 1) = x squared minus 1.`,
    },
    {
      title: 'Factorising quadratics',
      sections: ['s-3-factorising-x-bx-c', 's-check-your-knowledge-factorising'],
      questions: '17-22',
      can: [2],
      hook: `"I am thinking of two whole numbers. They multiply to 90 and add to 47. What are they?" (2 and 45.) Then: "They multiply to 90 and add to minus 47." (Minus 2 and minus 45.) Show that the first answer factorises x squared + 47x + 90 as (x + 2)(x + 45).`,
      notes: `Factorising undoes expanding. For x squared + bx + c, find two numbers that multiply to c and add to b. Use the signs to narrow the search: if c is positive, the two numbers have the same sign as b; if c is negative, the two numbers have different signs. For x squared + 4x minus 5, the numbers are 5 and minus 1, so it is (x + 5)(x minus 1). The difference of two squares runs the special case backwards: x squared minus 4 = (x + 2)(x minus 2), not (x minus 2)(x minus 2). Ask students to check every factorising by expanding it again.`,
    },
    {
      title: 'Solving by factorising, and when x squared equals a number',
      sections: ['s-4-solving-by-factorising-and-why-there-a', 's-check-your-knowledge-the-zero-idea', 's-5-when-x-equals-a-number', 's-check-your-knowledge-plus-or-minus'],
      questions: '23-37',
      can: [3, 4],
      hook: `I multiply two numbers and the answer is 0. What can you say about the numbers? (At least one of them must be 0.) What if the answer is 6? (Nothing much: there are endless pairs.) Ask why this makes 0 the number to aim for when solving a quadratic.`,
      notes: `Make one side 0 before factorising, because only a product equal to 0 tells you something about its factors. For x squared + 2x = 3: x squared + 2x minus 3 = 0, so (x + 3)(x minus 1) = 0, and x = minus 3 or x = 1. Each bracket set to 0 gives a solution, so the sign flips: x + 3 = 0 gives x = minus 3. When x squared equals a positive number there are two answers, one positive and one negative: x squared = 2.25 gives x = 1.5 or x = minus 1.5. If x squared equals a negative number there is no real solution, because no real number squared is negative.`,
    },
    {
      title: 'Checking solutions, area problems, and running it backwards',
      sections: ['s-6-checking-your-solutions', 's-check-your-knowledge-checking', 's-7-forming-a-quadratic-from-an-area', 's-check-your-knowledge-area-problems', 's-flip-it-run-it-backwards', 's-check-your-knowledge-flip-it'],
      questions: '38-52',
      can: [5, 6, 7],
      hook: `A rug is 3 m longer than it is wide, and its area is 54 square metres. How wide is it? Let students try, then form the equation: w(w + 3) = 54, so w squared + 3w minus 54 = 0 and (w + 9)(w minus 6) = 0. Ask which solution makes sense. (w = 6, because a width cannot be minus 9. The rug is 6 m by 9 m.)`,
      notes: `Check each solution in the original equation, not a later line. In a context, keep only the solutions that make sense, and say why the other is rejected (a length cannot be negative). For an area problem, draw and label the shape, write the area as an expression, set it equal to the area given, then rearrange so that one side is 0. Running it backwards builds a quadratic from its solutions: a solution of x = 4 comes from the bracket (x minus 4), so the sign flips. Solutions 4 and minus 1 give (x minus 4)(x + 1) = x squared minus 3x minus 4.`,
    },
    {
      title: 'Mixed practice and exam questions',
      sections: ['s-spot-the-mistake', 's-check-your-knowledge-mixed-review', 's-exam-style'],
      questions: '53-71',
      can: [1, 2, 3, 4, 5, 6, 7],
      hook: `Put four equations on the board: x squared + 7x = 0, x squared = 0.64, (x minus 2)(x + 9) = 0 and x squared + x = 72. Before anyone solves them, ask what the first move is for each. (Take out the common factor x; square-root both sides, plus or minus; set each bracket equal to 0; rearrange to x squared + x minus 72 = 0, then factorise.) Then solve them: x = 0 or minus 7; x = 0.8 or minus 0.8; x = 2 or minus 9; x = 8 or minus 9.`,
      notes: `In mixed practice, students first decide what kind of question it is: expand, factorise, or solve. If it is solving, is it already factorised, is it x squared equals a number, or does it need rearranging to equal 0? The mistakes on the page are the usual ones: a squared bracket without its middle term, a sign that did not flip, the negative square root left out, a solution lost by dividing by x, and brackets set equal to a number other than 0. In exam answers, show the factorised form and both solutions, and in a context say which solution is rejected and why.`,
    },
    {
      title: 'Higher: a number in front of x squared, and the quadratic formula',
      sections: ['s-going-further-higher'],
      questions: '72-83',
      can: [8],
      hook: `Ask students to factorise x squared + 6x + 1 using whole numbers. After a minute ask: are there two whole numbers that multiply to 1 and add to 6? (No.) So some quadratics need another method. The quadratic formula gives x = minus 3 plus or minus the square root of 8, which is about minus 0.17 or minus 5.83.`,
      notes: `To factorise ax squared + bx + c, find two numbers that multiply to a times c and add to b, and use them to split the middle term. For 3x squared + 7x + 2: a times c is 6, and 6 and 1 add to 7, so 3x squared + 6x + x + 2 = 3x(x + 2) + (x + 2) = (3x + 1)(x + 2). For the formula, write down a, b and c with their signs before substituting, and put a negative b in brackets when squaring it: if b = minus 3, b squared is 9, not minus 9. The part under the square root, b squared minus 4ac, says how many solutions there are: two if it is positive, one if it is 0, none if it is negative. Round only at the end.`,
    },
    {
      title: 'Higher: completing the square',
      sections: ['s-completing-the-square-higher', 's-check-your-knowledge-completing-the-squa', 's-completing-the-square-when-there-is-a-nu', 's-check-your-knowledge-a-number-in-front-o'],
      questions: '84-97',
      can: [9],
      hook: `Draw a square of side x, with a strip x long and 1 wide along one side and another along the next side. The area so far is x squared + 2x. What is missing to make one big square? (A 1 by 1 corner, of area 1. So x squared + 2x = (x + 1) squared minus 1.)`,
      notes: `Halve the number in front of x to get the bracket, then take away the square of that half: x squared minus 2x + 5 = (x minus 1) squared minus 1 + 5 = (x minus 1) squared + 4. With a number in front of x squared, take it out of the x terms first: 2x squared + 8x + 1 = 2(x squared + 4x) + 1 = 2((x + 2) squared minus 4) + 1 = 2(x + 2) squared minus 7. The slip to expect is forgetting to multiply the minus 4 by the 2. Check by expanding: 2(x + 2) squared minus 7 = 2x squared + 8x + 8 minus 7 = 2x squared + 8x + 1.`,
    },
    {
      title: 'Higher: solving by completing the square',
      sections: ['s-solving-by-completing-the-square-higher', 's-check-your-knowledge-exact-solutions-hig'],
      questions: '98-103',
      can: [10],
      hook: `A square tile has an area of exactly 6 square centimetres. How long is each side? A calculator gives 2.449..., and the digits never stop, so the exact answer is the square root of 6. Then ask: if (x + 2) squared = 6, what is x? (x + 2 = plus or minus the square root of 6, so x = minus 2 plus or minus the square root of 6.)`,
      notes: `To solve, complete the square, then take the square root of both sides, keeping plus or minus: x squared minus 2x minus 4 = 0 becomes (x minus 1) squared = 5, so x = 1 plus or minus the square root of 5. Leave the surd in an exact answer, and round only when the question asks for decimals: 1 + the square root of 5 is about 3.24, and 1 minus the square root of 5 is about minus 1.24. The slip to expect is dropping the negative root. If the completed square has to equal a negative number, there are no real solutions.`,
    },
    {
      title: 'Higher: turning points from completing the square',
      sections: ['s-the-turning-point-from-completing-the-sq', 's-check-your-knowledge-turning-points-high', 's-completing-the-square-run-backwards-high', 's-check-your-knowledge-run-it-backwards-hi'],
      questions: '104-113',
      can: [11, 12],
      hook: `Which value of x makes (x minus 5) squared + 2 as small as possible, and what is that smallest value? Let students try a few values of x. (x = 5 makes the bracket 0, so the smallest value is 2. The graph of y = (x minus 5) squared + 2 has its turning point at (5, 2).)`,
      notes: `A squared bracket is never negative, so y = (x + p) squared + q is smallest when the bracket is 0. Its turning point is (minus p, q): the sign of p flips but the sign of q does not. For y = x squared minus 2x + 4 = (x minus 1) squared + 3, the turning point is (1, 3), a minimum. If x squared has a negative number in front, the graph is upside down and the turning point is a maximum. Running it backwards: a turning point of (2, minus 3) on a graph with x squared on its own gives y = (x minus 2) squared minus 3 = x squared minus 4x + 1.`,
    },
  ],

  'coordinates-graphs': [
    {
      title: 'Coordinates and midpoints',
      sections: ['s-1-coordinates', 's-check-your-knowledge-coordinates', 's-2-the-midpoint-of-a-line', 's-check-your-knowledge-midpoints'],
      questions: '5-13',
      can: [1],
      hook: `A treasure map says the treasure is buried exactly halfway between the old oak at (minus 4, 7) and the well at (8, minus 3). Where should we dig? Ask students to plot both points and estimate before calculating. (At (2, 2): minus 4 + 8 = 4 and half of 4 is 2; 7 minus 3 = 4 and half of 4 is 2.)`,
      notes: `A coordinate pair is (along, then up or down): "along the corridor, then up the stairs". The slip to expect is swapping the order, so ask students to say "x first" as they plot. A point on the y-axis has x-coordinate 0, and a point on the x-axis has y-coordinate 0; students often plot (0, 5) on the wrong axis. For a midpoint, find the mean of the two x-coordinates and the mean of the two y-coordinates, one at a time. Take care when adding negatives: the midpoint of (minus 7, 2) and (3, 8) has x-coordinate (minus 7 + 3) divided by 2 = minus 2, and y-coordinate 5.`,
    },
    {
      title: 'Plotting a line, and its gradient',
      sections: ['s-3-plotting-a-line-from-its-equation', 's-check-your-knowledge-tables-of-values', 's-4-gradient-and-y-intercept', 's-check-your-knowledge-gradient-and-y-inte'],
      questions: '14-22',
      can: [2, 3],
      hook: `Ramp A rises 3 m over a run of 13 m. Ramp B rises 4 m over a run of 17 m. Which is steeper? Ask for ways to compare them, and lead to rise divided by run. (B, just: 4 divided by 17 is about 0.235, and 3 divided by 13 is about 0.231.)`,
      notes: `For a table of values, substitute each x in turn and multiply before adding. For a straight line, equal steps in x give equal steps in y, so a point that is out of line points to a slip in the arithmetic. Gradient = rise divided by run, reading from left to right: from (1, 4) to (5, minus 4) the rise is minus 8 and the run is 4, so the gradient is minus 2. A line that goes down from left to right has a negative gradient; check the sign against the picture. Slips to expect: run divided by rise, a lost minus sign, and counting squares when the two axes have different scales.`,
    },
    {
      title: 'y = mx + c, parallel lines, and where lines cross',
      sections: ['s-5-reading-the-equation-y-mx-c', 's-check-your-knowledge-reading-y-mx-c', 's-7-where-two-lines-cross', 's-check-your-knowledge-where-lines-cross'],
      questions: '23-27,30-32',
      can: [4, 5],
      hook: `Show y = 4x + 2, y = 4x minus 5 and y = 4x + 7 drawn on one grid, without labels. Ask what they have in common and what is different. Then ask students to match each equation to its line, and to say how they knew. (They are parallel, all with gradient 4; the number on its own says where each crosses the y-axis.)`,
      notes: `In y = mx + c, m is the number that multiplies x, with its sign, and c is the number on its own. Rearrange first if y is not on its own: 2y = 8x minus 2 becomes y = 4x minus 1, dividing every term by 2. In 5x + y = 2, y = minus 5x + 2, so the gradient is minus 5, not 5. Parallel lines have the same gradient. To find where two lines cross, put the two expressions for y equal: for y = 5x + 3 and y = 2x + 9, 5x + 3 = 2x + 9, so 3x = 6 and x = 2. Then y = 13, and the check in both equations gives 13.`,
    },
    {
      title: 'Real-life graphs, and from the line to the equation',
      sections: ['s-8-graphs-from-real-life', 's-check-your-knowledge-real-life-graphs', 's-flip-it-from-the-equation-to-the-line-an', 's-check-your-knowledge-flip-it'],
      questions: '33-41',
      can: [4, 6],
      hook: `A graph shows the cost of hiring a carpet cleaner. It starts at 16 pounds when the time is 0, and it passes through 43 pounds at 3 hours. What do the 16 and the steepness of the line tell a customer? (16 pounds is a fixed charge; the gradient is 27 divided by 3 = 9 pounds an hour. The cost is C = 9h + 16.)`,
      notes: `On a real-life graph the gradient is a rate, in the units of the y-axis per unit of the x-axis (pounds per hour, kilometres per hour), and the y-intercept is the value at the start. Read the scale on each axis before reading the graph. To find the equation of a line through two points, find the gradient first, then use one point to find c. For (1, 2) and (5, 26): the gradient is 24 divided by 4 = 6, and 2 = 6 times 1 + c gives c = minus 4, so y = 6x minus 4. Check with the other point: 6 times 5 minus 4 = 26.`,
    },
    {
      title: 'Mixed practice, exam questions and graphs at work',
      sections: ['s-spot-the-mistake', 's-check-your-knowledge-mixed-review', 's-exam-style', 's-check-your-knowledge-on-the-job'],
      questions: '42-52,56-61',
      can: [1, 2, 3, 4, 5, 6],
      hook: `Put three equations on the board: y = 5 minus 2x, 2y = 4x + 16 and y = 2x minus 9. Which two lines are parallel? (The last two: dividing 2y = 4x + 16 by 2 gives y = 2x + 8, with gradient 2. The first line has gradient minus 2.)`,
      notes: `Mixed practice moves between pictures and equations, so ask students to sketch a quick graph when they can: it catches sign slips. The mistakes on the page come from using run divided by rise, and from reading the numbers of an equation in the order they are written instead of finding the number that multiplies x. In exam questions, show the gradient calculation and state the equation in full, as y = ... . For the on-the-job graphs, say what the gradient and the y-intercept mean in the units of the job.`,
    },
    {
      title: 'Higher: perpendicular lines, and going further',
      sections: ['s-6-perpendicular-lines-higher', 's-check-your-knowledge-perpendicular-lines', 's-going-further'],
      questions: '28-29,53-55',
      can: [4, 5],
      hook: `On squared paper, draw a line that goes up 3 for every 1 along. Now turn the paper a quarter turn. What is the gradient of the turned line? (The rise and the run swap, and one of them changes direction: it goes down 1 for every 3 along, a gradient of minus 1 third.)`,
      notes: `For two lines that are neither horizontal nor vertical, they are perpendicular when their gradients multiply to give minus 1. To find a perpendicular gradient, flip the gradient upside down and change its sign: 4 fifths becomes minus 5 quarters, and 4 fifths times minus 5 quarters = minus 1. For the equation of a perpendicular line through a point, use the new gradient and the point to find c: gradient minus 1 third through (6, 1) gives 1 = minus 2 + c, so c = 3. A line crosses the x-axis where y = 0. Two lines with the same gradient and different y-intercepts never meet.`,
    },
  ],
};
