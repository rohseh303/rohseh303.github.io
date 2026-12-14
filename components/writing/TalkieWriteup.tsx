import { Callout, Divider, Th, Td } from './prose';

const experiment = '/artifacts/talkie/experiment.html';

export default function TalkieWriteup() {
  return (
    <div className="text-[15px] text-[#b8b8b8] leading-relaxed [&_a]:text-white [&_a]:underline [&_a]:underline-offset-4 [&_h2]:text-white [&_strong]:text-white [&_strong]:font-medium">
      <Callout>
        <strong>AI-generated write-up.</strong> I used Codex to run the experiments and write this post.
        I gave it a quick read and haven’t independently checked every result. This was a side project for fun.
      </Callout>

      <p className="mb-4">
        In April, Alec Radford, Nick Levine and David Duvenaud released{' '}
        <a href="https://talkie-lm.com/introducing-talkie">Talkie</a>. They trained a 13B language model
        on historical English and tried to cut off its knowledge of the world at the end of 1930.
      </p>
      <p className="mb-4">
        My first thought was how much fun it would be to tell someone from 1930 about the world today.
        Then I started wondering how much of it they could figure out on their own.
      </p>
      <p className="mb-4">
        I wonder the same thing about today’s much bigger models. Give one everything we know.
        <strong> Would its next big idea be the same as ours?</strong> If it came up with a different
        theory, we might have to wait decades for the experiment that settles it.
      </p>
      <p className="mb-4">
        The neat thing about starting in 1930 is that we’ve already run a lot of those experiments.
        And since the team released the{' '}
        <a href="https://huggingface.co/talkie-lm/talkie-1930-13b-base">weights</a>, I could try
        post-training Talkie to reason through a problem without giving it the discovery I wanted it to make.
      </p>

      <Divider title="First, a salad spinner" />
      <p className="mb-4">
        I asked Talkie how to dry washed lettuce by hand without crushing or heating it.
        It suggested a “centrifugal drier.” Then it told me to fill the cylinder with water.
      </p>
      <p className="mb-4">
        I fine-tuned a rank-16 LoRA on 9,142 examples from engineering books and patents.
        Held-out perplexity dropped <strong>10.1%</strong>, even after I stripped out EOS tokens.
      </p>
      <p className="mb-4">
        Here’s the part that made me pause. I took 50 patent solutions and swapped in the wrong problem.
        <strong> 93% of the NLL improvement survived.</strong> The model did get better at matching
        solutions to their original objectives (44/50 to 48/50). But given just the design briefs,
        neither version recovered a complete reference mechanism in 18 attempts.
      </p>
      <p className="mb-4">
        I’d rewarded Talkie for predicting what an engineer would write. What if I rewarded it for
        getting an answer right?
      </p>

      <Divider title="A second try with GRPO" />
      <p className="mb-4">
        I went back to the base model and trained a fresh LoRA with GRPO. I used 2,048 arithmetic
        and mechanics problems, eight samples each, and a binary reward on the final integer.
      </p>
      <p className="mb-4">
        On four held-out problem templates, exact match went from <strong>6/160 to 71/160</strong>.
        Almost all of that came from two templates, prices and boats. It still went 0/40 on levers.
      </p>
      <p className="mb-4">
        I tried the question I’d been excited about. Given real{' '}
        <a href="https://zenodo.org/records/16284118">galaxy rotation curves</a>, would Talkie
        suspect there was more mass out there than we could see? None of the three versions made
        that argument. On 39 galaxies, simply repeating the starting speed beat all three at
        predicting the speed farther out.
      </p>

      <Divider title="Why is it dividing by 60?" />
      <p className="mb-4">
        The Talkie team found some post-1930 facts in the model. So I tried{' '}
        <a href="https://neo.ssa.esa.int/computer-access">asteroid observations</a> recorded after
        the base weights were public. I’d trained it on a similar calculation involving a spinning
        wheel. Could it apply that to a moving point of light?
      </p>
      <p className="mb-4">
        The first 48 forecasts were a bust. GRPO got one right and divided by 60 in 47 answers.
        I wondered whether “seconds of arc” was triggering a time conversion. On new objects
        I tried calling each arcsecond a “division.” Here’s one example I picked after seeing the results.
      </p>
      <blockquote className="my-6 border-l-2 border-white/40 pl-4 text-white">
        An astronomer sees a small planet move 72 seconds of arc in 8 minutes. How many seconds of arc
        from its starting place will it be 15 minutes after the start?
      </blockquote>
      <p className="mb-4">
        GRPO wrote 72 / 60 = 1.2, then 1.2 × 15 = 18. I changed “seconds of arc” to “divisions”
        and left every number alone. This time it wrote 72 / 8 = 9, then 9 × 15 = <strong>135</strong>.
        The telescope measured 144, rounded to the nearest arcsecond.
      </p>
      <p className="mb-4">
        On a separate set of 48 asteroids tested both ways, changing the label from “seconds of arc”
        to “divisions” took GRPO from <strong>0/48 to 31/48</strong> within 10% of the observed displacement.
      </p>
      <div className="border-terminal my-5 overflow-x-auto">
        <table className="w-full text-xs sm:text-sm">
          <thead><tr><Th l>Unit label</Th><Th>Base</Th><Th>GRPO</Th></tr></thead>
          <tbody>
            <tr><Td l>Seconds of arc</Td><Td>2/48</Td><Td><strong>0/48</strong></Td></tr>
            <tr><Td l>Divisions</Td><Td>3/48</Td><Td><strong>31/48</strong></Td></tr>
          </tbody>
        </table>
      </div>
      <p className="mb-4">
        With “seconds of arc,” GRPO divided by 60 on 47 of 48 prompts. With “divisions,” it never did.
        On the last 24 objects, with both prompts fixed in advance, the score went from 0/24 to 15/24. A constant-speed calculation got 43/48 overall,
        including every one GRPO got right.
      </p>
      <p className="mb-4">
        <a href={experiment + '#explore'}>Switch the wording and read the recorded answers →</a>
      </p>
      <Divider title="What I’d do differently" />
      <p className="mb-4">
        I didn’t get an AI scientist. I did find a problem with my own test. I wanted to know if a
        model would invent something different from us, then graded it on how closely it copied a
        salad spinner. A great new way to dry lettuce could have scored zero.
      </p>
      <p className="mb-6">
        Next time I’d let the model propose a theory and commit to a prediction. Then I’d open the
        archive and see what the telescope actually recorded ten years later.
      </p>
      <a href={experiment}>Read the full experiment, controls and methods →</a>
    </div>
  );
}
