---
layout: post
title: "The Smallest Infinity is Weird"
date: 2025-11-03 11:01:43 +0000
substack_url: https://enrichedjamsham.substack.com/p/the-smallest-infinity-is-weird
canonical_url: https://enrichedjamsham.substack.com/p/the-smallest-infinity-is-weird
---

## What are the various infinities?

It is often the case that people learn of the sizes of various infinities, and think they have a good grasp on infinity. I want to argue that the smallest infinity is actually a much stranger, and weirder object than most people think.

The smallest infinity, often denoted “aleph zero” can be described using any of the following symbols:

$$
\aleph_{0} = |\mathbb{N}| = |\mathbb{Z}| = |\mathbb{Q}| = \omega
$$

The first of these symbols refers to the fact that it is the “zeroth” infinity, i.e. the smallest infinity (or the first infinite cardinal number). The second of these symbols refers to the fact that the size of this infinity is the same as the size of all of the natural numbers. It is also the size of all the whole numbers (the third symbol). It is also the size of all rational numbers (an intuitively much larger-feeling set).

It can also be described by imagining that we start counting: “0, 1, 2, 3, 4, …”. Once we have finished counting all of the natural numbers, the ordinal number that we stipulate comes next is referred to as $$\omega$$ (i.e. the last letter in the Greek alphabet — do you get it?) The number that comes next is $$\omega+1$$, however the cardinality of this number is the same as that of $$\omega$$, and we have to [keep counting for a while](https://en.wikipedia.org/wiki/First_uncountable_ordinal) before we reach something bigger.

[There are other larger infinities](https://en.wikipedia.org/wiki/Cantor%27s_diagonal_argument) than $$\omega$$. Generally we write them as follows:

$$
\aleph_{0}, \aleph_{1}, \aleph_{2}, ... \aleph_{\omega}, \aleph_{\omega+1},... \aleph_{2 \cdot \omega}, ...
$$

It should also be noted that there are other ways to construct larger infinities than “aleph zero” using the [power-set](https://en.wikipedia.org/wiki/Power_set) axiom, [which is always guaranteed to create a set of larger cardinality than the original set](https://math.stackexchange.com/questions/1013586/no-injection-between-the-power-set-of-a-set-a-and-the-set-a)[^1]

## Reason 1 - Aleph Zero is given by the axioms

The first reason I will give you that aleph zero is weird is that we can do lots of set theory without ever requiring an infinity to exist — this is called Finite Set Theory, and it is surprisingly expressive. In fact, in order to obtain an infinity, we must stipulate that an infinite set exists. The fact that all of the other (quite powerful and comprehensive) axioms of Zermelo-Fraenkel-Choice Set Theory are insufficient to construct an infinite set is a first indication that something quite weird is going on.

For this reason, mathematicians added an axiom to set theory: the axiom of infinity, written as follows:

$$
\exists I (\varnothing \in I \wedge \forall x (x \in I \Rightarrow x \cup \{ x \} \in I)) \hspace{1cm} \tag{Axiom of Infinity}
$$

This axiom says:

> There is a set $$I$$ with the following property. The empty set is contained in $$I$$, and whenever a set is contained in $$I$$, we know another set is contained in $$I$$ which is “the set of: that original set in $$I$$ union with the set of that original set”

So you can imagine that this axiom builds this set step-by-step, as follows:

1. At step 1 $$I$$ contains only the empty set. (It has one element)

2. At step 2, $$I$$ contains the empty set, along with the set of the empty set. (It has two elements)

3. At step 3, $$I$$ contains the empty set, along with the set of the empty set, along with the set of (the set of the empty set and the empty set) (It has three elements).

   …

I will not continue to nest “the set of the set of the empty set and the set of the set of the set of the…”, but hopefully you see how at the end of this process we end up with a set that has infinitely many elements.

Even stranger, once we have this infinity guaranteed by the axioms, we can rather easily construct many more infinities. In fact, we can construct so many infinities, that [the collection of infinities do not even form a set](https://en.wikipedia.org/wiki/Cantor%27s_paradox) (on penalty of contradiction!) And all we needed was the smallest infinity to get the whole process started.

## Reason 2 - Aleph Zero proves the consistency of Finite Set Theory

As I mentioned before, we can do a rather large amount of mathematics using only finite sets. There is indeed an entire school of mathematicians and philosophers who believe this is what we *ought* to be doing — they’re called [finitists](https://en.wikipedia.org/wiki/Finitism). Standard mathematics using only finite set theory is not constructed quite as parsimoniously in many cases, but it does work, we just have to be more careful about the structures we suppose exist.

That makes the following fact all the more strange: The axiom of infinity — in fact the smallest infinity itself — is all that is needed to prove the consistency of Finite Set Theory and thus, all mathematics that can be translated into Finite Set Theory.

This strikes me as strange because to prove the consistency of full Zermelo-Fraenkel-Choice set theory, we need to stipulate the existence of a cardinal that is *much* larger than any of the cardinals that we can prove exist using regular old Zermelo-Fraenkel-Choice set theory (a **worldly** **cardinal**).

But it gets even weirder, because the smallest infinity does *not* behave simply like a worldly cardinal relative to Finite set theory. Set theorists have actually come up with a large variety of “Large Cardinal Hypotheses” — axioms one can add to ZFC[^2] that suppose the existence of a number big enough to prove ZFC consistent and satisfy some other properties. You can look at a diagram of these hypotheses below:

<figure>
<img src="/images/posts/the-smallest-infinity-is-weird/1.png" alt="" width="312" height="470" loading="lazy">
<figcaption>Note that worldly cardinal does not even make the list. If it did, it would be right at the bottom. Chart of Cardinals from A. Kanamori’s <a href="https://www.amazon.co.uk/Higher-Infinite-Beginnings-Monographs-Mathematics/dp/3540888667">The Higher Infinite</a>.</figcaption>
</figure>

It is difficult to convey the size of these cardinals without going too far afield into a different topic altogether. Suffice it to say that the very largest ones are *large indeed*. Notice at the top of the diagram “$$0=1$$.” This corresponds to the fact that the hypothesis which we can add to ZFC that proves the existence of the very largest cardinals is a hypothesis which makes our theory inconsistent ([as then it proves anything](https://en.wikipedia.org/wiki/Principle_of_explosion)).

It is the case that aleph zero behaves like a measurable cardinal relative to finite set theory[^3]. I think this should communicate some of the enormity of the smallest infinity relative to everything finite. It is so enormous that it is about halfway up on the list of “really enormous cardinals that we can’t even prove exist.” It only feels small, because it is the smallest one we have, but relative to everything that comes before it, it is truly gargantuan.

## Reason 3 - The powerset of Aleph Zero might be enormous

Okay, this one is a little bit of a cop out, but hear me out. The powerset of a set does give us some indication of how many multitudes that set contains. For example, if I said the powerset of a finite set were below $$2^{100}$$, you would immediately know that such a set could only contain 100 elements. If we take our same intuitions from the finite case over to the infinite case[^4], we are left with a stunning realisation of the multitudes that might be contained in aleph zero.

It is consistent with ZF(C) that the power set of aleph zero (which I will call [beth one](https://en.wikipedia.org/wiki/Beth_number)) can be a massive cardinal. It is possible to force a model of ZFC where beth one is arbitrarily large. For one example, we could force

$$
\beth_{1} = \aleph_{\aleph_0}
$$

Where that wacky first symbol is how we write “beth one.” So the power set of aleph zero could be the size of the infinity-th infinity. In fact, it could be the infinity that comes after iterating the “take the nth infinity” for infinity-th infinity many times. Making it the size of the (infinity-th infinity)-th infinity — I won’t continue nesting to get the ((infinity-th infinity)-th infinity)-th … infinity; but note that I could start iterating *that* process infinity many times, so I’m sparing you the worst of it!

Truly the number of subsets that aleph zero could have may be astonishingly large, within an entirely valid model of ZFC. It could even be that beth one is a worldly cardinal — assuming such a cardinal exists, which is not guaranteed by ZFC alone[^5] — big enough to prove the consistency of ZFC itself!

## Conclusion

I think all this talk of infinities, and how big aleph zero (and beth one) can be should give you some pause when incorporating infinities into your models of reality. We have a good mathematical grasp on infinity as it stands currently, but that grasp is somewhat “slippery” — we just have a good grasp on how to deal with the slipperiness. Infinities — even the smallest infinity — can easily exhibit very exotic properties that one would not naively expect. If you think you understand the smallest infinity, I think you should pause and reflect on just how big infinity really is, until you realize that really… you don’t.

[^1]: These constructions are generally more intuitive to the lay-person than those we use to construct successor cardinals (i.e. aleph-one, aleph-two, etc). However, mathematically these power-set constructions are in fact much more fraught as I will hint towards in Reason 3.

[^2]: By ZFC I mean Zermelo-Fraenkel-Choice set theory

[^3]: I.e. the only reason that aleph zero is not a measurable cardinal is because, in the usual definition of a measurable cardinal, we stipulate that it is not countable. Otherwise, it satisfies all the same properties.

[^4]: Which is how mathematicians have been dealing with infinity for a while, see [https://en.wikipedia.org/wiki/Actual\_and\_potential\_infinity](https://en.wikipedia.org/wiki/Actual_and_potential_infinity)

[^5]: To be clear, we cannot force beth one to be a worldly cardinal within regular ZFC, because we can’t prove that any such cardinal exists from within ZFC, and we can prove that beth one exists. However, if we stipulate that a worldly cardinal exists, we can force beth one to be a worldly cardinal.
