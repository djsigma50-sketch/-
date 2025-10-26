import "./Epizod.css";
const Epizod = () => {
  return (
    <>
      <div className="Epizod" id="epizode">
        <div className="container">
          <div className="epizod__wrapper">
            <div className="epizod__txt">
              <h1>Latest episodes</h1>
              <button className="gay">View all episodes</button>
            </div>
            <div className="epizod__cards">
              <div className="epizod__card">
                <img src="/public/IMAGE.png" alt="" />
                <div className="card__txt">
                  <h4>Gear</h4>
                  <p>
                    <span>Episode 3</span>
                  </p>
                  <h1>Should you get outboard audio gear?</h1>
                  <p>
                    Is hardware really worth it when it comes to podcasting? The
                    answer is...it depends. Here’s our reasons on why you might
                    want to consider picking something up.
                  </p>
                  <button className="btn__card">View Episode Details</button>
                </div>
              </div>
              <div className="epizod__card">
                <img src="/public/IMAGE (1).png" alt="" />
                <div className="card__txt">
                  <h4>Tips & Tricks</h4>
                  <p>
                    <span>Episode 2</span>
                  </p>
                  <h1>Mic tricks to take you to the next level</h1>
                  <p>
                    Stop rolling with those default settings on your mic. These
                    small tweaks will take you from sounding good to great.
                  </p>
                  <button className="btn__card">View Episode Details</button>
                </div>
              </div>
              <div className="epizod__card">
                <img src="/public/IMAGE (2).png" alt="" />
                <div className="card__txt">
                  <h4>Gear</h4>
                  <p>
                    <span>Episode 1</span>
                  </p>
                  <h1>The best microphone under $200</h1>
                  <p>
                    With so many microphones on the market, how are you supposed
                    to know what’s the best? Take a look at our top picks.
                  </p>
                  <button className="btn__card">View Episode Details</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Epizod;
