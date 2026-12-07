---
layout: post
title: "Ways of Thinking About Space"
subtitle: "And some rudimentary algebraic geometry!"
date: 2026-01-11 20:25:00 +0000
substack_url: https://enrichedjamsham.substack.com/p/ways-of-thinking-about-space
canonical_url: https://enrichedjamsham.substack.com/p/ways-of-thinking-about-space
---

## Introduction

Mathematicians like to work with spaces, and mathematicians also like to do stuff formally. This means that mathematicians have created formal ways of describing spaces. These descriptions have different levels of abstraction, and sometimes they’re so abstract that one could ask why we bother to separate out these concepts at all. The answer, as always with such things, is that it is *useful*.

Consider the following question:

> If a (finite) polynomial in one variable is zero on infinitely many points, is the polynomial zero?

The answer to this question is yes, and it isn’t difficult to see why. A finite polynomial can be written as a product of its roots (i.e. the terms on which it equals zero).

For example:

$$
x^{2}-13x+42 = (x-6)(x-7)
$$

If there are infinitely many roots, then the polynomial expansion will not be finite. Take the sine curve — it is equal to zero infinitely many times. We can express it as a “polynomial,” but that “[polynomial” has to be infinitely long](https://blogs.ubc.ca/infiniteseriesmodule/units/unit-3-power-series/taylor-series/maclaurin-expansion-of-sinx/), since it has to deal with infinitely many roots. So our question was not too hard to answer quickly.

But what if our polynomial were to have more than one variable? Well, the argument we just gave no longer works. Suppose we had the polynomial

$$
x^{2}+y^{2}-1
$$

and plotted this. This would be equal to zero infinitely many times, e.g. whenever

$$
x^{2}+y^{2}=1
$$

so, on a circle. The polynomial is plotted below in red, and the collection of points where it’s equal to zero is shown in blue.

<figure>
<img src="/images/posts/ways-of-thinking-about-space/1.png" alt="" width="402" height="373" loading="lazy">
</figure>

A circle has infinitely many points[^1], so our rule no longer works. So how many times *does* a polynomial have to equal zero before it’s just equal to zero everywhere. Is there any neat characterization of this?

This is certainly an important question, because polynomials come up in math pretty often (and unfortunately often have more than one variable). However, we currently have no way to answer this question. Maybe there’s some concept of space that will help us crack this[^2].

## Euclidean Space

The first space you probably worked with was Euclidean space. We *live* in a (mostly) Euclidean space[^3] and it’s pretty great. In Euclidean space, every point has a defined distance from every other point — we can draw a small circle around a point and everything on the circle is a certain fixed distance away from the point.

To calculate distances we can use the Pythagorean theorem on coordinates which (despite the scary square root) is not *that* hard to calculate. It’s also very intuitive to us — we can see this intuition being applied in the real world in the form of *[desire paths](https://en.wikipedia.org/wiki/Desire_path)*:

<figure>
<img src="/images/posts/ways-of-thinking-about-space/2.jpeg" alt="Desire paths: the illicit trails that defy the urban planners | Cities |  The Guardian" width="450" height="270" loading="lazy">
<figcaption>You want me to walk along two coordinate-aligned axes? Nah, I think I’ll head along the hypotenuse instead, thank you very much.</figcaption>
</figure>

However, if we look at the Euclidean distance formula between two points[^4] (in 2D), we see a number that we can modify. What if we changed the *squaring* then taking the *square root* to *cubing* then taking the *cube root*?

In that world, the ‘circle’ would look like this[^5]:

<figure>
<img src="/images/posts/ways-of-thinking-about-space/3.png" alt="" width="254" height="258" loading="lazy">
<figcaption>A very cute, chubby circle!</figcaption>
</figure>

This is an interesting ‘circle,’ but in practice its not actually that useful to raise to the power of 3 instead of to the power of 2. We could instead try just *raising to the power of 1* instead of *squaring* and *square rooting*. In that world the ‘circle’ looks like this:

<figure>
<img src="/images/posts/ways-of-thinking-about-space/4.png" alt="" width="246" height="247" loading="lazy">
<figcaption>A very serious, pointy circle!</figcaption>
</figure>

The reason the circle has this pointy, square shape in this world is because these are all the same distance according to the metric:

- travelling *one* length along the $$x$$-axis

- travelling 0.5 along the $$x$$-axis and then 0.5 along the $$y$$-axis

- travelling 0.8 along the $$y$$-axis and 0.2 along the $$x$$-axis

Moreover, this is surprisingly useful for measuring distance in the real world (in certain contexts), for example if I were trying to get around Manhattan, I would travel like this:

<figure>
<img src="/images/posts/ways-of-thinking-about-space/5.png" alt="" width="252" height="252" loading="lazy">
<figcaption>I would take the red or yellow line. The blue line would take longer since it requires crossing many streets. The green line doesn’t exist — except near Broadway (which we model as not existing, sorry musical-lovers!)</figcaption>
</figure>

I can rarely take the straight-line path in Manhattan, since there’s usually no road that way. I instead have to travel along and then up. So this distance function —where I raise to the power of 1 instead of squaring — is sometimes called the *taxicab* metric, or the *Manhattan* metric.

---

However, all of these different ways of measuring 2D space describe fundamentally the same thing. Points that are very close together if we measure one way will be very close together if we measure a different way. So the underlying *topology* of the space is the same, even if the distance we measure is slightly different.

<figure>
<img src="/images/posts/ways-of-thinking-about-space/6.png" alt="" width="242" height="243" loading="lazy">
<figcaption>I can always fit a diamond inside a ball inside a diamond inside a ball…</figcaption>
</figure>

What if we tried to measure distance a different way?

## Metric Spaces

If we wanted to generalize our fundamental intuitive notion of distance, we might come up with these rules for being a “distance” or “metric”[^6]:

- Between any two different points, the distance must be greater than zero

- The distance between a point and itself is zero

- The distance from $$x$$ to $$y$$ is the same as the distance from $$y$$ to $$x$$

- If I am travelling from point $$x$$ to point $$y$$, and then on my return trip I travel from point $$y$$ to point $$z$$ and then from point $$z$$ back to point $$x$$, I can’t have *travelled less distance* by making the extra trip to point $$z$$[^7].

All the distances that we described before have these properties, but these rules allow for weirder distance functions. For example, there is the “[British Rail Metric](https://math.stackexchange.com/questions/982063/having-difficulties-showing-the-triangle-inequality-of-metric-in-the-plane)” where you always have to travel *into* London, and then back *out*.

So to get the distance between two points, we first check if they’re on the same *rail line* out of London (the origin). If they are, then the distance is just the Euclidean distance between the points. Otherwise, the distance is how far the first point is from London (the origin), plus how far the second point is from London.

<figure>
<img src="/images/posts/ways-of-thinking-about-space/7.png" alt="" width="296" height="296" loading="lazy">
<figcaption>Here’s a visualization. This metric caused me a lot of grief growing up just outside the M25</figcaption>
</figure>

Another example is the distance between two points on Earth, where in a small region it seems similar to the Euclidean distance, however if you ever look at flight paths, you’ll notice that it’s definitely *not* just the Euclidean distance:

<figure>
<img src="/images/posts/ways-of-thinking-about-space/8.png" alt="Direct (non-stop) flights from San Francisco to London - schedules -  FlightsFrom.com" width="471" height="353" loading="lazy">
<figcaption>Me in a few weeks</figcaption>
</figure>

This is because the Earth is a ball. *Technically* the shortest distance from London to San Francisco is to tunnel through the Earth, but that’s quite difficult, so instead we go *around* the Earth. When we project this path onto a 2D map, it will usually look weird and curvy. On a sphere it just looks normal (for more on this, see the [intro to this post](https://enrichedjamsham.substack.com/p/is-the-constructible-universe-all)).

Okay, this is great. Surely every *space* that we can call a *space* has some kind of *distance* between points that we can measure. So now we understand spaces, right? Right?

## Topology

It turns out that some spaces *can’t* have distances defined on them. The simplest way to see this is the “line with two origins,” an artist’s[^8] rendition below:

<figure>
<img src="/images/posts/ways-of-thinking-about-space/9.png" alt="" width="623" height="39" loading="lazy">
</figure>

The two points (at zero) are considered to be in the “same place,” relative to everything else, but they are *distinct* points in the space. Therefore, we can’t define a distance on this space, since however small we make the distance from Zero-one to Zero-two, you could always take a shortcut *slightly* outside of Zero-one and get to Zero-two faster. And the distance *has* to be greater than zero since they’re *different points*. So no distance can exist.

Okay, but we still want to have some way to talk about spaces like this, when we can’t use distance functions. One way to think about what a distance function is doing is defining a *region* around a point, where everything in that region is *near* the point. What if we kept the regions, but threw out the distance function?

Then we could say that a small region around Zero-one contains a small region of the real-line and also Zero-one, but not necessarily Zero-two. And the same would work for small regions around Zero-two. And then a region around any other number either contains Zero-one, or Zero-two, or both, or neither (if it’s far enough away from the zeroes)! Great!

This is how we define a topology on a space. A topology just specifies the *regions* that exist in the space. So, in the Euclidean case, a *region* around a point is just a small ball around that point; in the “British Rail metric” a *region* around a point is just a small line segment around that point; in the case of the “Air travel metric” on Earth, a *region* around a point is just a small area of Earth’s surface and atmosphere (but not underground).

Now is any of this useful?

---

As it turns out, there *is* a useful application of this to understanding polynomials. We could say that the *regions* of the plane that we are considering are defined by the complement of a polynomial. So, for example, one region would be everything that is *not* a parabola. So the region would be everything *not* on the dotted line below:

<figure>
<img src="/images/posts/ways-of-thinking-about-space/10.png" alt="" width="249" height="235" loading="lazy">
</figure>

Then another region could be everything that is *not* a parabola, and *also not* a cubic. So the region would be everything that is *not* on *either* dotted line below.

<figure>
<img src="/images/posts/ways-of-thinking-about-space/11.png" alt="" width="247" height="244" loading="lazy">
</figure>

And we could continue doing this for all polynomials. The regions are everything outside of some (finite) collection of polynomials. This is called the [Zariski topology](https://en.wikipedia.org/wiki/Zariski_topology), and there is no metric that can be defined on it (we can define a metric on the *plane*, of course, but not a metric that gives us the same *regions* as the Zariski topology)[^9].

Now, if we return to our original motivating question about polynomials — from way back in the introduction, we know where to look. A polynomial is *zero* if (and only if) it is zero on a region that is *dense* (i.e. cannot be separated from any other region) in the Zariski topology (since that is basically how we defined it).

Technically all we’ve done here is to restate our question, since a set is only “Zariski-dense” if it *can’t* be the solution set of a polynomial. But now we can think a bit clearer: is there any polynomial that is zero in a small ball, and then jumps up and becomes non-zero? No, there’s no polynomial like that — so if a polynomial is zero on a small ball then it is zero *everywhere*. Is there any polynomial that is zero on all the *integer coordinates* of the plane? No there’s no polynomial like that! So if a polynomial is zero on all the integer coordinates, then it is zero *everywhere*!

Now we have a whole bucket of algebra we can look in, and we have a conceptual framework to fit it into in order to better understand polynomials. But we needed first to reconceptualize *space!* Isn’t that pretty cool? I think so.

## Conclusion

There are perhaps more interesting and more useful examples of how we can reconceptualize space, relating to our actual universe — it turns out you need to have a pretty abstract understanding of metrics before our universe makes sense. There’s also a lot more cool stuff to talk about here. The classic is usually about *donuts* and *coffee mugs* and resolving the question of whether a straw has one hole or two (it’s one). I think a great resource for this sort of thing is [The Shape of Space by Jeffrey Weeks](https://www.amazon.co.uk/Shape-Space-Chapman-Applied-Mathematics/dp/0824707095) (very non-mathematical, inasmuch as its possible to achieve). But I hope this has shown how expanding our minds — trying to throw away the unnecessary concepts in search of a more general understanding — is a useful toolkit from mathematics. I think I’ve found such thinking applicable more broadly in my normal life (I would though, wouldn’t I?)

[^1]: Citation needed

[^2]: Spoiler alert: there is.

[^3]: [Okay, not if](https://enrichedjamsham.substack.com/p/a-brief-history-of-light) you [include time](https://enrichedjamsham.substack.com/p/relatively-longtermist) — whatever.

[^4]: $$
    d((x_{1},y_{1}),(x_{2},y_{2})) = \sqrt[2]{(x_{1}-x_{2})^{2} + (y_{1}-y_{2})^{2} }
    $$

[^5]: We’d get the following formula:

    $$
    d((x_{1},y_{1}),(x_{2},y_{2})) = \sqrt[3]{(x_{1}-x_{2})^{3} + (y_{1}-y_{2})^{3} }
    $$

    But here we run into an issue, since if we substituted $$(1,2)$$ and $$(0,0)$$ into the formula (in that order, so that $$(x_{1},y_{1})$$ became $$(1,2)$$ and $$(x_{2},y_{2})$$ became $$(0,0)$$) we would get a distance of +2.08. However, if we flipped the order, we would get a distance of *-2.08* — a different number! This is not what we want from a distance function. A distance from point $$A$$ to point $$B$$ should be the *same* as the distance from point $$B$$ to point $$A$$, since you can always just retrace your steps. Also, the distance between two points should never be less than zero, so we just make sure to set all the differences we’re using to be positive.

[^6]: These are also the rules mathematicians landed on.

[^7]: Since otherwise you should have made the extra trip to point $$z$$ the first time, and saved distance then. This is called the triangle inequality, since the motivating example is the following image:

    <figure>
    <img src="/images/posts/ways-of-thinking-about-space/12.png" alt="" width="349" height="319" loading="lazy">
    </figure>

[^8]: Or so I like to think :)

[^9]: Semi-proof here:

    Suppose we could define a small ball around 0 in this topology.

    Everything *not* in that small ball must be the set of zeroes of some polynomial (by the definition of the topology).

    So we would have a polynomial that is zero *everywhere* outside of a small region around zero.

    If we look along a single line of that polynomial, there would be infinitely many zeroes.

    Therefore that polynomial must be zero itself, and so the *entire plane* is in that small ball around zero. So if we tried to define another small ball around a *different* point, these two balls would *always* intersect!

    So it wasn’t a small ball at all — it was the *entire* *set!*

    <figure>
    <img src="/images/posts/ways-of-thinking-about-space/13.png" alt="Scooby Doo Unmask GIFs | Tenor" width="298" height="224" loading="lazy">
    </figure>

    Thus we can’t define small regions around points in this topology like we can in a metric space.
