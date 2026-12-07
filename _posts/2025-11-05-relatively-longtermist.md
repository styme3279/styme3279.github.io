---
layout: post
title: "Relatively Longtermist"
subtitle: "Relatively Longtermist is Strong Longtermist!"
date: 2025-11-05 00:29:25 +0000
substack_url: https://enrichedjamsham.substack.com/p/relatively-longtermist
canonical_url: https://enrichedjamsham.substack.com/p/relatively-longtermist
---

Among Effective Altruists and utilitarians, [Longtermism ](https://forum.effectivealtruism.org/posts/qZyshHCNkjs3TvSem/longtermism)has had a significant influence — this is the idea that we should value welfare in the future (often the far future). The far future could contain large amounts of value (i.e. orders of magnitude more humans, humans that are vastly happier, or even digital minds experiencing pure pleasure), and thus it makes sense to assign some moral weight to it.

However, some like to subscribe to Longtermism but not give their distant, distant descendants the same amount of moral worth as the friend who they can see, touch, and hear; these people are often called <s>cowards</s> Weak Longtermists.

Most forms of Weak Longtermism are formalized using a moral discounting rate. This is a way to assign moral weights so that the further in the future someone is, the less value they have.

Often this discounting rate is chosen to be exponential, so that the moral worth assigned to person $$A_t$$ who will be alive at some future time, $$t$$ years away, is given by:

$$
\text{Moral weight}(A_{t}) = e^{-\delta t}
$$

where $$\delta$$ is some (positive) constant. A larger $$\delta$$ means we discount faster, so that people in the far future are given *much* less moral weight than people alive today; a smaller delta means we discount slower, so that people in the far future are given only *moderately* less moral weight than people alive today.

An [exponential discounting rate](https://en.wikipedia.org/wiki/Exponential_discounting) is chosen because it makes moral judgements consistent at different times. For example, if I were to make judgements about Person A, who will be alive in 50 years, and Person A has to make judgements about Person B, who will be alive 50 years after Person A, the weight that I give to Person A will be the same as the weight that Person A gives to B. The exponential function is the only (continuous) function that satisfies this condition, and so moral weights are time-independent.

However, under this theory:

## Moral weights are not velocity-independent

To see why this is the case, we need to take a quick detour into [special relativity](https://en.wikipedia.org/wiki/Special_relativity). You may have heard under relativity (our current best scientific theory) time isn’t absolute — it depends on the observer’s frame of reference. The Weak Longtermist is stuck in some very *classical* thinking, but we’re all relativists now[^1], and relativity can reveal issues in Weak Longtermism that people would often rather ignore.

For simplicity, we’ll consider a diagram with only one spatial dimension along the $$x$$-axis, and time along the $$y$$-axis.

<figure>
<img src="/images/posts/relatively-longtermist/1.png" alt="" width="548" height="428" loading="lazy">
<figcaption><a href="https://www.youtube.com/watch?v=JawCb15MWLc">Everything the dashed lines enclose is our Kingdom</a>. “What about that area outside the dashed lines?” We must never go there, Simba.</figcaption>
</figure>

The dashed lines at 45 degrees to the axes are “light-cones.” If an observer was located at the origin, the area within the dashed lines represent things that can be causally affected by the observer, or that the observer can causally affect. Since nothing can travel faster than the speed of light, outside of these cones, you can have no effect. They’re cones because, as time increases, the amount of space you can affect also increases.

The equations of these cones are:

$$
x = \pm ct \tag{c = 30,000,000m/s}
$$

Now what happens if we try to apply the Weak Longtermist’s discount rule to two moral patients in the spacetime diagram. Suppose person A has to make a judgement about the moral weight of person B, as displayed in the diagram below, 50 years after person A is making their decision.

<figure>
<img src="/images/posts/relatively-longtermist/2.png" alt="" width="514" height="414" loading="lazy">
</figure>

In this situation, person A will assign a moral weight of $$e^{-50}$$ — we’ll assume that $$\delta=1$$ from here on out for simplicity — to Person B. However, due to relativity, this isn’t quite so simple.

## What if Person A was moving at 80% of the speed of light?

At 80% the speed of light, we have effects from time dilation. This is where objects moving fast experience [time moving slower](https://www.youtube.com/watch?v=UWIIPX_5rbM)[^2]. Well, if we calculate the [Lorentz transformation](https://en.wikipedia.org/wiki/Lorentz_transformation), and redraw the space-time diagram, we’d get:

<figure>
<img src="/images/posts/relatively-longtermist/3.png" alt="" width="534" height="413" loading="lazy">
</figure>

From this frame of reference, A sees B *behind her* at a distance of 66.6 light years and *further away from them in time* at a distance of 83.3 years! So in this setup, should A discount B’s moral worth by more, just because A is travelling at 80% the speed of light? Nothing about B has changed, but simply by moving at greater speeds, the Weak Longtermist needs to value them less!

It gets worse than this though. If you decide to time-discount at all, then even people 3 months into the future (as measured when not moving) can be discounted infinitely! As Person A’s velocity gets closer and closer to the speed of light, the time that Person A experiences between their current moment, and the moment at which they encounter Person B increases *without limit*. So if our velocities are great enough, we can discount Person B’s moral weight below any value that we’d want! This would be terrible: it would mean that we could assign the entire population of Planet Earth the same moral consideration we’d give a single mosquito, if only we got ourselves moving fast enough.

## Strong Longtermism does not have this issue

This doesn’t affect all forms of Longtermism though! It’s only Weak Longtermism that encounters this problem. If you decide that you will value all observers’ experiences equally, no matter where they are located relative to you in time then it doesn’t matter what speed you’re travelling at: you will always assign moral weights consistently.

If you reject Longtermism entirely as a result of this argument, I think that would also be a mistake. That means you don’t value beings who will exist at any time in the future! Even a second away from your present moment, you value those future beings at 0 — I think this would be a mistake, though this has been argued much more clearly, and at further length, by Will MacAskill in his book [What We Owe the Future](https://www.amazon.co.uk/s?k=what+we+owe+the+future&adgrpid=186456756196&gad_source=1&hvadid=779383043219&hvdev=c&hvexpln=0&hvlocphy=9046009&hvnetw=g&hvocijid=3316797461911558888--&hvqmt=e&hvrand=3316797461911558888&hvtargid=kwd-1516464942887&hydadcr=24429_2302393_2092&mcid=ae2d31959bd83b02b25dcf9e8489887f&tag=googhydr-21&ref=pd_sl_2li69n3yan_e).

[^1]: Not moral relativists, spacetime relativists.

[^2]: Although, of course, it’s all \*\*<em>relative</em>\*\*, so from A’s perspective, B is the one moving at 80% the speed of light and experiencing time moving slower.
