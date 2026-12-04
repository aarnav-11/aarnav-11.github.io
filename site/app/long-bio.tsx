export default function LongBio() {
  return (
    <div className="long-bio">
      <p>
        I’m an engineer and student at UCLA studying computer science and
        mathematics.
      </p>
      <p>
        I conduct research at the{' '}
        <a
          className="text-link"
          href="https://baharanm.github.io/bigml/"
          target="_blank"
          rel="noopener noreferrer"
        >
          BigML Lab
        </a>
        , where my current interests center on efficient post-training for
        language models.
      </p>
      <p>
        Previously, I studied how{' '}
        <a
          className="text-link"
          href="https://arxiv.org/abs/2607.27240"
          target="_blank"
          rel="noopener noreferrer"
        >
          model merging affects safety in models
        </a>
        , and explored{' '}
        <a
          className="text-link"
          href="/documents/jepa-lean-theorem-proving.pdf"
          target="_blank"
          rel="noopener noreferrer"
        >
          JEPA models for Lean theorem proving
        </a>
        .
      </p>
      <p>
        Outside of research, I enjoy poker. I also play Catan and
        FIFA, and used to play Fortnite. I’m a Manchester United fan, too.
      </p>
      <p>
        I played tennis for 14 years, but I’ll play just about any sport,
        including basketball, cricket, and soccer. These days, I lift, too.
      </p>
      <figure className="bio-inline-media">
        {/* oxlint-disable-next-line next/no-img-element */}
        <img
          src="/images/tennis-childhood.webp"
          alt="Me with a tennis racket on court as a kid."
          width={1200}
          height={1600}
          loading="lazy"
          decoding="async"
        />
        <figcaption>
          Couldn’t find a more recent photo of me playing tennis, lol.
        </figcaption>
      </figure>
      <p>I also enjoy modern art.</p>
      <figure className="bio-inline-media">
        {/* oxlint-disable-next-line next/no-img-element */}
        <img
          src="/images/staring-at-art.webp"
          alt="Me looking at a landscape painting in a gallery."
          width={1200}
          height={1600}
          loading="lazy"
          decoding="async"
        />
        <figcaption>My favorite photo of me staring at art.</figcaption>
      </figure>
      <figure className="bio-inline-media">
        {/* oxlint-disable-next-line next/no-img-element */}
        <img
          src="/images/favorite-painting.webp"
          alt="An abstract painting with layered black, white, and colored paint."
          width={1600}
          height={1200}
          loading="lazy"
          decoding="async"
        />
        <figcaption>My favorite photo of just art.</figcaption>
      </figure>
      <p>
        I love traveling and getting to know new places through their food. Bali
        is my favorite place in the world, and Switzerland might be a close second. 
        I have also been to 20 countries and counting!
      </p>
      <figure className="bio-inline-media">
        {/* oxlint-disable-next-line next/no-img-element */}
        <img
          src="/images/bali-snorkeling.webp"
          alt="Me snorkeling in Bali."
          width={1280}
          height={960}
          loading="lazy"
          decoding="async"
        />
        <figcaption>Snorkeling in Bali.</figcaption>
      </figure>
      <p>
        I enjoy finding somewhere new to eat
        as much as cooking something myself. You can follow my
        favorites on{' '}
        <a
          className="text-link"
          href="https://beliapp.co/app/aarnav11"
          target="_blank"
          rel="noopener noreferrer"
        >
          Beli
        </a>
        .
      </p>
      <figure className="bio-inline-media">
        {/* oxlint-disable-next-line next/no-img-element */}
        <img
          className="bio-sandwich-photo"
          src="/images/favorite-sandwich.webp"
          alt="A sandwich piled with sliced meat and melted cheese."
          width={900}
          height={1600}
          loading="lazy"
          decoding="async"
        />
        <figcaption>
          My favorite bite (Kat'z Deli), I do miss Indian food at home though
        </figcaption>
      </figure>
      <figure className="bio-inline-media">
        {/* oxlint-disable-next-line next/no-img-element */}
        <img
          src="/images/banana-bread.webp"
          alt="Homemade banana bread with chocolate chips."
          width={1200}
          height={1600}
          loading="lazy"
          decoding="async"
        />
        <figcaption>Banana Bread and Tiramisu for Thanksgiving.</figcaption>
      </figure>
    </div>
  );
}
