---
title: "Draw a flowchart by describing it"
description: "Tell your AI assistant how a process works. It draws the flowchart on a Leantime whiteboard, as shapes and arrows you can move, change and share."
head:
  - tag: title
    content: "Make a flowchart with AI: describe it, edit it in Leantime"
plugin:
  name: "MCP Server"
  url: "https://marketplace.leantime.io/product/mcp-server/"
checked: "3.19"
alsoNeeds:
  - need: whiteboards
    for: "version 1.7.0 or later"
glance:
  minutes: 5
  level: "Beginner"
  needs:
    - "An AI assistant connected to Leantime"
    - "The Editor role or higher in the project"
    - "Leantime Cloud, or 3.19 with MCP Server 2.3.0"
  where:
    - "Your AI assistant"
    - "Make → Whiteboards in the project"
  result: "A flowchart or process map on a whiteboard, made of shapes you can edit"
---

You can draw a flowchart in Leantime by describing it to an AI assistant like Claude. Say how the process works, in your own words. The assistant puts the chart on a whiteboard in your project. It isn't a picture. Each box and arrow is a shape you can move and change.

## Step 1: Describe the process

Write the steps the way you'd explain them to a new teammate. Say what starts it, where someone has to decide, and how it ends. Copy this and change it to your process:

```
Draw a flowchart on a new whiteboard in Café Operations called
"How we handle an online order":

An order comes in. We check if everything is in stock. If yes, we
make the order and put it on the pickup shelf. If no, we call the
customer and offer a swap or a refund.
```

If the project has no whiteboard group to use, the assistant can make one, like "Processes".

## Step 2: Open the whiteboard

Open **Make → Whiteboards** in the project and click the whiteboard. The chart turns into shapes when someone who can edit the whiteboard opens it for the first time:

![A flowchart on a Leantime whiteboard: Order comes in, then In stock? with Yes to Make the order and No to Call the customer](/_images/ai/leantime-ai-flowchart-whiteboard.webp)

Click a box to move it, or double-click it to change its text. The arrows stay attached. Your changes save as you go (see [How do I draw on a whiteboard?](/using-leantime/whiteboards/#how-do-i-draw-on-a-whiteboard)).

## Step 3: Check it with the people who do the work

A process on paper is often tidier than the real one. Show the chart to the people who do the steps and ask:

- What do you do when this step fails?
- Who do you wait for?
- Is there a step here nobody does anymore?

When the chart is right, ask the assistant to turn the changes into to-dos: "Two steps here are new. Add a to-do for each one, and ask me who owns it."

## What else can it draw?

The assistant can add five kinds of diagrams:

| Ask for | Good for |
| --- | --- |
| A **flowchart** | A process, a decision, a handover between people |
| A **sequence diagram** | Who sends what to whom, and in which order |
| A **state diagram** | The stages something goes through, like a request or an order |
| An **entity relationship diagram** | How the information in a database or spreadsheet fits together |
| A **class diagram** | The parts of a software design |

For example: "Draw a state diagram of a volunteer application: received, interview, background check, accepted or declined."

## Tips

- **Start with one path.** Describe how it goes when nothing goes wrong. Then ask for the exceptions: "Add what happens when the customer doesn't answer."
- **Keep it to about ten steps.** For a longer process, ask for one chart per part.
- **Use a new whiteboard for a new version.** The assistant adds a diagram below what's already there. It doesn't change the old one.
- **Close the whiteboard before it adds to one you have.** If someone has it open, they need to reload the page before they draw. If they draw first, the new diagram is lost.

## Can I do it without AI?

Yes. Create a whiteboard and draw the shapes and arrows yourself. The **Library** has ready-made pieces for decision flows (see [What's in the Library?](/using-leantime/whiteboards/#whats-in-the-library)).

## What if something goes wrong?

Most problems come down to one of these:

- **It says "A diagram on this whiteboard couldn't be drawn":** the diagram has a mistake in it, and a box stays in its place. Delete the box. Then ask the assistant to draw a simpler version.
- **You see a box that says the diagram turns into shapes later:** you may not have the rights to edit the whiteboard. Someone with the Editor role or higher has to open it once.
- **The diagram isn't there:** reload the page. If you had the whiteboard open and kept drawing, ask the assistant to add it again.
- **The assistant can't add diagrams:** on your own server, it needs Leantime 3.19 and Whiteboards 1.7.0 or later. Reconnect the assistant after an update.

## Questions people ask

### Can AI make a flowchart I can edit?

Yes. In Leantime, the assistant's flowchart becomes shapes and arrows on a whiteboard. You can move them, change the text and add your own.

### What's the difference between a flowchart and a process map?

People often use both words for the same thing. A flowchart shows steps and decisions. A process map often adds who does each step. To get one, tell the assistant who does what: "Put the person's name in each step."

### Can I share the flowchart outside Leantime?

Yes. Export the whiteboard as an image (see [Can I export a whiteboard?](/using-leantime/whiteboards/#can-i-export-a-whiteboard)).

## Related

- [Whiteboards](/using-leantime/whiteboards/)
- [Whiteboards: install and set up](/plugins/whiteboards/)
- [Turn a photo of your whiteboard or notebook into to-dos](/ai/photo-to-todos/)
- [Turn a plan into a milestone you can track](/ai/plan-to-milestone/)
- [Plan a new feature with your AI assistant](/ai/plan-a-feature/)
- [AI guides for Leantime](/ai/guides/)
