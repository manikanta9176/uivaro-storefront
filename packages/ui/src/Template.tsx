"use client";
import { routeHref } from "./shared";
import { useState, useId } from "react";
import {
  Shell,
  Header,
  Footer,
  Icon,
  Dialog,
  Story,
  Reveal,
  Photo,
  PageTitle,
  useRoute,
  useSaved,
  ContactForm,
} from "./shared";
import "./styles.css";
const products = [
  {
    id: "arc",
    name: "Arc lounge chair",
    type: "Furniture",
    price: 420,
    color: "#ac7049",
    desc: "A generous curve, a slower afternoon. Solid oak meets a softly sculpted seat.",
  },
  {
    id: "dune",
    name: "Dune table light",
    type: "Lighting",
    price: 145,
    color: "#e2be88",
    desc: "A warm pool of light. Turned wood and an oversized linen shade, made for quiet evenings.",
  },
  {
    id: "form",
    name: "Form vessel",
    type: "Objects",
    price: 68,
    color: "#a8b5a0",
    desc: "An imperfectly perfect silhouette. A sculptural stoneware vessel for stems or simply itself.",
  },
  {
    id: "mori",
    name: "Mori side table",
    type: "Furniture",
    price: 195,
    color: "#79583e",
    desc: "Small in footprint, full of character. A solid companion for your favourite reading corner.",
  },
  {
    id: "halo",
    name: "Halo desk light",
    type: "Lighting",
    price: 125,
    color: "#6c7b64",
    desc: "A rounded metal shade with a generous glow. Designed to bring focus to your everyday.",
  },
  {
    id: "pebble",
    name: "Pebble vase",
    type: "Objects",
    price: 48,
    color: "#d7c7b5",
    desc: "Soft curves inspired by river stones. A small reminder to bring the outside in.",
  },
];
type Product = (typeof products)[number];
function ObjectArt({ product }: { product: Product }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg
      className="sf-object"
      viewBox="0 0 400 360"
      role="img"
      aria-label={product.name}
    >
      <defs>
        <linearGradient id={id}>
          <stop stopColor={product.color} />
          <stop offset="1" stopColor="#372b24" />
        </linearGradient>
        <filter id={`${id}s`}>
          <feGaussianBlur stdDeviation="9" />
        </filter>
      </defs>
      <ellipse
        cx="207"
        cy="302"
        rx="95"
        ry="12"
        fill="#000"
        opacity=".12"
        filter={`url(#${id}s)`}
      />
      {product.type === "Lighting" ? (
        <g>
          <path d="M188 160h24v122h-24z" fill={`url(#${id})`} />
          <ellipse cx="200" cy="281" rx="55" ry="13" fill={product.color} />
          <path
            d="M126 105Q200 25 274 105L302 179Q200 206 98 179Z"
            fill={product.color}
          />
          <ellipse cx="200" cy="179" rx="102" ry="19" fill="#fff2d3" />
          <ellipse cx="200" cy="177" rx="30" ry="7" fill="#e3cc91" />
        </g>
      ) : product.type === "Objects" ? (
        <g>
          <path
            d="M166 91Q155 119 145 145C69 262 126 295 200 295S324 260 254 145Q239 114 234 91Z"
            fill={`url(#${id})`}
          />
          <ellipse cx="200" cy="91" rx="34" ry="10" fill={product.color} />
          <ellipse cx="200" cy="91" rx="24" ry="5" fill="#4e5144" />
          <path
            d="M151 169q-28 56-5 93"
            stroke="#fff"
            strokeOpacity=".18"
            strokeWidth="12"
            fill="none"
          />
        </g>
      ) : product.id === "mori" ? (
        <g>
          <path
            d="m133 185-12 111h22l17-108m85-5 13 113h22l-9-115M190 183v108h19V183"
            fill={`url(#${id})`}
          />
          <ellipse cx="200" cy="172" rx="112" ry="30" fill={product.color} />
          <path
            d="M88 171v17q112 56 224 0v-17q-112 53-224 0"
            fill={`url(#${id})`}
          />
        </g>
      ) : (
        <g>
          <path
            d="M123 199 105 303h22l27-94m105-8 15 102h22l-10-112"
            fill="#81583a"
          />
          <path d="M109 203q91 44 184-4l-6 26q-90 38-171 0Z" fill="#9f734c" />
          <path
            d="M106 119q94-76 190-1l-11 83q-82 40-168 0Z"
            fill={`url(#${id})`}
          />
          <path
            d="M123 123q76-51 155-1l-8 70q-72 29-138 0Z"
            fill={product.color}
          />
          <path
            d="m99 168 2 66m198-68 1 61"
            stroke="#775239"
            strokeWidth="13"
            strokeLinecap="round"
          />
          <path
            d="M93 165q17-8 41 3M273 167q18-10 33-1"
            stroke="#b68b5b"
            strokeWidth="14"
            strokeLinecap="round"
          />
        </g>
      )}
    </svg>
  );
}
const links = [
  { title: "Shop", route: "shop" },
  { title: "Our story", route: "about" },
  { title: "Journal", route: "journal" },
];
export default function Storefront({
  assetBase = "/uivaro/storefront",
}: {
  assetBase?: string;
}) {
  const route = useRoute();
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("Featured");
  const [cart, setCart] = useSaved<{ id: string; qty: number }[]>(
    "uivaro-storefront-cart",
    [],
  );
  const [cartOpen, setCartOpen] = useState(false);
  const [ordered, setOrdered] = useState(false);
  const [signed, setSigned] = useState(false);
  const [email, setEmail] = useState(false);
  const total = cart.reduce(
    (s, c) => s + (products.find((p) => p.id === c.id)?.price || 0) * c.qty,
    0,
  );
  const count = cart.reduce((s, c) => s + c.qty, 0);
  const selected = products.find((p) => `product/${p.id}` === route);
  const filtered = products
    .filter((p) => category === "All" || p.type === category)
    .sort((a, b) =>
      sort === "Price: low to high"
        ? a.price - b.price
        : sort === "Price: high to low"
          ? b.price - a.price
          : 0,
    );
  const add = (id: string) => {
    setCart((old) =>
      old.some((c) => c.id === id)
        ? old.map((c) => (c.id === id ? { ...c, qty: c.qty + 1 } : c))
        : [...old, { id, qty: 1 }],
    );
    setCartOpen(true);
  };
  const grid = (items: Product[]) => (
    <div className="sf-products">
      {items.map((p) => (
        <Reveal key={p.id}>
          <article className="sf-product">
            <a className="sf-product-art" href={routeHref(`product/${p.id}`)}>
              <ObjectArt product={p} />
              <span>Explore object</span>
            </a>
            <div>
              <a href={routeHref(`product/${p.id}`)}>
                <h3>{p.name}</h3>
                <p>{p.type}</p>
              </a>
              <span>${p.price}</span>
            </div>
            <button
              className="sf-add"
              onClick={() => add(p.id)}
              aria-label={`Add ${p.name} to bag`}
            >
              <Icon name="plus" size={18} />
            </button>
          </article>
        </Reveal>
      ))}
    </div>
  );
  return (
    <Shell theme="storefront">
      <div className="sf-announcement">
        Considered objects. Everyday living. Complimentary shipping over $150.
      </div>
      <Header
        brand="mori objects"
        links={links}
        action={
          <>
            <Icon name="bag" size={17} />
            Bag ({count})
          </>
        }
        onAction={() => setCartOpen(true)}
      />
      <main id="main">
        {route === "home" && (
          <>
            <section className="sf-hero">
              <Photo
                src={`${assetBase}/interior.jpg`}
                alt="A calm living room filled with natural light"
                priority
              />
              <div className="sf-hero-copy">
                <p>A slower kind of living.</p>
                <h1>
                  Good objects.
                  <br />
                  Better everyday.
                </h1>
                <p>
                  Thoughtfully chosen pieces for the places
                  <br />
                  and moments you call your own.
                </p>
                <a href={routeHref("shop")} className="uv-btn">
                  Explore the collection
                </a>
              </div>
              <span className="sf-hero-caption">
                The everyday collection / Autumn 2026
              </span>
            </section>
            <div className="sf-values">
              <span>Designed with intention</span>
              <span>Made to live with</span>
              <span>Materials that matter</span>
            </div>
            <section className="uv-section">
              <div className="uv-section-head">
                <h2>Your next favourite.</h2>
                <a href={routeHref("shop")} className="sf-text-link">
                  Shop all objects
                </a>
              </div>
              {grid(products.slice(0, 3))}
            </section>
            <Story className="sf-story">
              <div className="sf-story-inner">
                <div>
                  <p>Less, but with feeling.</p>
                  <h2>
                    A little space
                    <br />
                    to simply be.
                  </h2>
                  <p>
                    Natural textures. Familiar shapes. Objects that feel like
                    they have always belonged.
                  </p>
                  <a className="uv-btn" href={routeHref("about")}>
                    Meet Mori
                  </a>
                </div>
                <div className="sf-story-art">
                  <ObjectArt product={products[0]} />
                  <span>Arc chair / solid oak</span>
                </div>
              </div>
            </Story>
            <section className="sf-editorial">
              <Photo
                src={`${assetBase}/room.jpg`}
                alt="Quiet interior details and natural materials"
              />
              <div>
                <p>Notes on living</p>
                <h2>
                  The art of
                  <br />
                  making room.
                </h2>
                <p>
                  Our journal is an invitation to notice the small things. A
                  patch of morning light. The texture of a well-loved object. A
                  moment without a screen.
                </p>
                <a className="sf-text-link" href={routeHref("journal")}>
                  Read the journal
                </a>
              </div>
            </section>
          </>
        )}
        {route === "shop" && (
          <>
            <PageTitle
              title="Objects for your everyday."
              text="Thoughtful shapes. Honest materials. Find a little something that feels like you."
            />
            <section className="uv-section sf-shop">
              <div className="sf-shop-tools">
                <div className="uv-pill-row">
                  {["All", "Furniture", "Lighting", "Objects"].map((c) => (
                    <button
                      key={c}
                      className={`uv-pill ${category === c ? "active" : ""}`}
                      onClick={() => setCategory(c)}
                    >
                      {c}
                    </button>
                  ))}
                </div>
                <select
                  aria-label="Sort products"
                  value={sort}
                  onChange={(e) => setSort(e.target.value)}
                >
                  {["Featured", "Price: low to high", "Price: high to low"].map(
                    (s) => (
                      <option key={s}>{s}</option>
                    ),
                  )}
                </select>
              </div>
              {grid(filtered)}
            </section>
          </>
        )}
        {selected && (
          <section className="sf-detail uv-section">
            <div className="sf-detail-art">
              <ObjectArt product={selected} />
            </div>
            <div>
              <a className="uv-back" href={routeHref("shop")}>
                <Icon />
                Back to collection
              </a>
              <p className="sf-detail-category">{selected.type}</p>
              <h1>{selected.name}</h1>
              <p className="sf-price">${selected.price}</p>
              <p>{selected.desc}</p>
              <div className="sf-material">
                <span>Finish</span>
                <strong>Natural / matte</strong>
              </div>
              <button className="uv-btn" onClick={() => add(selected.id)}>
                Add to bag
              </button>
              <details open>
                <summary>Details & care</summary>
                <p>
                  This is an illustrative product. Dimensions, materials, stock
                  and fulfilment should be supplied by your commerce backend.
                </p>
              </details>
              <details>
                <summary>Shipping & returns</summary>
                <p>
                  Demo shipping is complimentary over $150. Connect real
                  shipping rules and return policies before selling.
                </p>
              </details>
            </div>
          </section>
        )}
        {route === "about" && (
          <>
            <PageTitle
              title="Fewer things. More meaning."
              text="Mori is an imagined object studio built around a simple idea: the things we live with should make everyday life feel a little better."
            />
            <Photo
              className="sf-about-image"
              src={`${assetBase}/interior.jpg`}
              alt="Warm natural furniture in a bright home"
            />
            <section className="sf-about-copy">
              <h2>Made for the long way home.</h2>
              <p>
                We believe in the beauty of practical things. A chair that
                invites you to stay. A light that changes the mood of a room. A
                vessel that is just as lovely empty.
              </p>
              <p>
                Our collection explores a slower, more considered relationship
                with our homes. Every object has a reason to be here.
              </p>
              <a className="uv-btn" href={routeHref("shop")}>
                Find your object
              </a>
            </section>
          </>
        )}
        {route === "journal" && (
          <>
            <PageTitle
              title="Notes on living."
              text="A few thoughts on spaces, objects, and the life that happens between them."
            />
            <section className="uv-section sf-journal">
              {[
                [
                  "Making room for less",
                  "interior",
                  "A room does not need to be finished to feel like home. Begin with what you use, what you love, and what gives you room to breathe.",
                ],
                [
                  "A good light changes everything",
                  "room",
                  "Look for the soft edges: a low lamp, a shaded corner, the warm reflection of light on wood. Atmosphere lives in the details.",
                ],
              ].map(([title, img, body]) => (
                <article key={title}>
                  <Photo src={`${assetBase}/${img}.jpg`} alt={title} />
                  <h2>{title}</h2>
                  <p>{body}</p>
                </article>
              ))}
            </section>
          </>
        )}
        {route === "account" && (
          <section className="sf-narrow">
            <PageTitle title="Welcome home." />
            {signed ? (
              <div role="status">
                <h2>You’re in the demo.</h2>
                <p>
                  No account was created. Your shopping bag is saved in this
                  browser.
                </p>
                <a className="uv-btn" href={routeHref("shop")}>
                  Keep exploring
                </a>
              </div>
            ) : (
              <form
                className="uv-form"
                onSubmit={(e) => {
                  e.preventDefault();
                  setSigned(true);
                }}
              >
                <label>
                  Email
                  <input required type="email" autoComplete="email" />
                </label>
                <label>
                  Password
                  <input
                    required
                    minLength={8}
                    type="password"
                    autoComplete="current-password"
                  />
                </label>
                <button className="uv-btn">Preview sign in</button>
                <small>
                  Frontend preview only. No credentials are transmitted or
                  saved.
                </small>
              </form>
            )}
          </section>
        )}
        {route === "checkout" && (
          <section className="sf-narrow">
            <PageTitle
              title={
                ordered ? "A little good is on its way." : "Make it yours."
              }
            />
            {ordered ? (
              <div className="uv-success" role="status">
                <Icon name="check" size={40} />
                <h2>Demo order complete.</h2>
                <p>No payment was taken and no order will ship.</p>
                <a className="uv-btn" href={routeHref("shop")}>
                  Back to the collection
                </a>
              </div>
            ) : count ? (
              <>
                <p className="sf-checkout-total">
                  {count} objects · ${total} subtotal · ${total >= 150 ? 0 : 12}{" "}
                  demo shipping
                </p>
                <form
                  className="uv-form"
                  onSubmit={(e) => {
                    e.preventDefault();
                    setOrdered(true);
                    setCart([]);
                  }}
                >
                  <label>
                    Email
                    <input required type="email" autoComplete="email" />
                  </label>
                  <label>
                    Name
                    <input required autoComplete="name" />
                  </label>
                  <label>
                    Address
                    <input required autoComplete="street-address" />
                  </label>
                  <button className="uv-btn">
                    Place demo order · ${total + (total >= 150 ? 0 : 12)}
                  </button>
                  <small>
                    Demo checkout. No payment details collected. Nothing is sent
                    to a server.
                  </small>
                </form>
              </>
            ) : (
              <div className="uv-empty">
                Your bag is empty.{" "}
                <a href={routeHref("shop")}>Explore the collection.</a>
              </div>
            )}
          </section>
        )}
        {route === "contact" && (
          <section className="sf-narrow">
            <PageTitle title="A little conversation." />
            <ContactForm />
          </section>
        )}
        {![
          "home",
          "shop",
          "about",
          "journal",
          "account",
          "checkout",
          "contact",
        ].includes(route) &&
          !selected && (
            <PageTitle
              title="This object isn’t here."
              text="Explore the collection to find something else."
            />
          )}
        <section className="sf-newsletter">
          <div>
            <h2>Good things, occasionally.</h2>
            <p>New objects, fresh perspectives, and notes from Mori.</p>
          </div>
          {email ? (
            <p role="status">You’re on the demo list. No email was sent.</p>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setEmail(true);
              }}
            >
              <label className="sf-email-label">
                Your email address
                <input
                  required
                  aria-label="Newsletter email"
                  type="email"
                  placeholder="Your email address"
                />
              </label>
              <button aria-label="Join newsletter">
                <Icon name="plus" />
              </button>
            </form>
          )}
        </section>
      </main>
      <Footer
        brand="mori objects"
        links={[
          ...links,
          { title: "Account", route: "account" },
          { title: "Contact", route: "contact" },
        ]}
      />
      {cartOpen && (
        <Dialog
          title={`Your bag (${count})`}
          onClose={() => setCartOpen(false)}
        >
          {cart.length ? (
            <>
              <div className="sf-cart-items">
                {cart.map((c) => {
                  const p = products.find((p) => p.id === c.id);
                  return p ? (
                    <div className="sf-cart-item" key={c.id}>
                      <ObjectArt product={p} />
                      <div>
                        <h3>{p.name}</h3>
                        <p>${p.price}</p>
                        <div className="sf-quantity">
                          <button
                            aria-label={`Remove one ${p.name}`}
                            onClick={() =>
                              setCart((old) =>
                                old
                                  .map((x) =>
                                    x.id === c.id
                                      ? { ...x, qty: x.qty - 1 }
                                      : x,
                                  )
                                  .filter((x) => x.qty > 0),
                              )
                            }
                          >
                            <Icon name="minus" size={14} />
                          </button>
                          <span>{c.qty}</span>
                          <button
                            aria-label={`Add one ${p.name}`}
                            onClick={() =>
                              setCart((old) =>
                                old.map((x) =>
                                  x.id === c.id ? { ...x, qty: x.qty + 1 } : x,
                                ),
                              )
                            }
                          >
                            <Icon name="plus" size={14} />
                          </button>
                        </div>
                      </div>
                      <strong>${p.price * c.qty}</strong>
                    </div>
                  ) : null;
                })}
              </div>
              <div className="sf-cart-total">
                <span>Subtotal</span>
                <strong>${total}</strong>
              </div>
              <a
                href={routeHref("checkout")}
                className="uv-btn"
                onClick={() => {
                  setCartOpen(false);
                  setOrdered(false);
                }}
              >
                Continue to demo checkout
              </a>
            </>
          ) : (
            <div className="uv-empty">
              <p>Your bag is waiting for something good.</p>
              <a href={routeHref("shop")} onClick={() => setCartOpen(false)}>
                Explore the collection
              </a>
            </div>
          )}
        </Dialog>
      )}
    </Shell>
  );
}
