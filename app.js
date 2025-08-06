/*===========================*/
/*         Joystick          */
/*===========================*/

const joystickContainer = document.querySelector(".joystick-container");
const joystick = joystickContainer.querySelector(".joystick");

let joystickAnimationFrameId;

const applyTransformJoystick = (x, y, halfWidth, halfHeight) => {
  const maxOffset = 12;

  const dx = (x - halfWidth) / halfWidth;
  const dy = (y - halfHeight) / halfHeight;
  const offsetX = dx * maxOffset;
  const offsetY = dy * maxOffset;
  joystick.style.transform = `translate(${offsetX}px, ${offsetY}px)`;
};

const resetTransformJoystick = () => {
  joystick.style.transform = "translate(0, 0)";
};

joystickContainer.addEventListener("mousemove", (e) => {
  if (joystickAnimationFrameId) return;

  joystickAnimationFrameId = requestAnimationFrame(() => {
    const rect = joystickContainer.getBoundingClientRect();

    const halfWidth = rect.width / 2;
    const halfHeight = rect.height / 2;

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    applyTransformJoystick(x, y, halfWidth, halfHeight);

    joystickAnimationFrameId = null;
  });
});

joystickContainer.addEventListener("mouseleave", () => {
  if (joystickAnimationFrameId) {
    cancelAnimationFrame(joystickAnimationFrameId);
    joystickAnimationFrameId = null;
  }
  resetTransformJoystick();
});

/*===========================*/
/*        Arrow Stick        */
/*===========================*/

const arrowsContainer = document.querySelector(
  ".bottom-part .arrows-container"
);
const arrowStick = arrowsContainer.querySelector(".arrow-stick");
const arrowLines = arrowsContainer.querySelectorAll(".arrow-line");

let isClickingArrow = false;
let lastEventArrow = null;

const light = "rgba(255, 255, 255, 0.4)";
const dark = "rgba(0, 0, 0, 0.6)";

const getTransformValuesArrow = (x, y, width, height, factor) => {
  const dx = (x - width / 2) / (width / 2);
  const dy = (y - height / 2) / (height / 2);
  const clamp = (val) => Math.max(-factor, Math.min(factor, val));
  return {
    rotateX: clamp(-dy * factor),
    rotateY: clamp(dx * factor),
  };
};

const getShadowShadesArrow = (x, y, halfWidth, halfHeight) => {
  let shadeLeft = light;
  let shadeRight = dark;
  let shadeTop = light;
  let shadeBottom = dark;

  const isHorizontal = Math.abs(x - halfWidth) > Math.abs(y - halfHeight);

  if (isHorizontal) {
    if (x > halfWidth) {
      shadeLeft = light;
      shadeRight = dark;
    } else {
      shadeLeft = dark;
      shadeRight = light;
    }
  } else {
    if (y > halfHeight) {
      shadeTop = light;
      shadeBottom = dark;
    } else {
      shadeTop = dark;
      shadeBottom = light;
    }
  }

  return { shadeLeft, shadeRight, shadeTop, shadeBottom };
};

const getShadowsArrow = (x, y, width, height, click) => {
  const offset = 3 * (click ? 1.3 : 0.5);
  const blur = 5 * (click ? 1.3 : 0.5);

  const halfWidth = width / 2;
  const halfHeight = height / 2;

  const { shadeLeft, shadeRight, shadeTop, shadeBottom } = getShadowShadesArrow(
    x,
    y,
    halfWidth,
    halfHeight
  );

  const left = `inset ${offset}px 0 ${blur}px ${shadeLeft}`;
  const right = `inset -${offset}px 0 ${blur}px ${shadeRight}`;
  const top = `inset 0 ${offset}px ${blur}px ${shadeTop}`;
  const bottom = `inset 0 -${offset}px ${blur}px ${shadeBottom}`;

  return `${left}, ${right}, ${top}, ${bottom}`;
};

const applyTransformArrow = ({ clientX, clientY }) => {
  const rect = arrowStick.getBoundingClientRect();
  const x = clientX - rect.left;
  const y = clientY - rect.top;

  if (!arrowStick.contains(document.elementFromPoint(clientX, clientY))) {
    return resetTransformArrow();
  }

  const factor = isClickingArrow ? 8 : 2;
  const { rotateX, rotateY } = getTransformValuesArrow(
    x,
    y,
    rect.width,
    rect.height,
    factor
  );

  const perspective = isClickingArrow ? 240 : 60;

  arrowStick.style.transform = `perspective(${perspective}px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;

  arrowStick.style.boxShadow = getShadowsArrow(
    x,
    y,
    rect.width,
    rect.height,
    isClickingArrow
  );

  const lineFactor = factor * 1.2;
  const lineTransform = getTransformValuesArrow(
    x,
    y,
    rect.width,
    rect.height,
    lineFactor
  );

  arrowLines.forEach((line) => {
    line.style.transform = `perspective(${perspective}px) rotateX(${lineTransform.rotateX}deg) rotateY(${lineTransform.rotateY}deg)`;
  });
};

const resetTransformArrow = () => {
  arrowStick.style.transform = "";
  // left - right - top - bottom
  arrowStick.style.boxShadow = `
    inset 2px 0 3px ${light},
    inset -2px 0 3px ${dark},
    inset 0 2px 3px ${light},
    inset 0 -2px 3px ${dark}
  `;
  arrowLines.forEach((line) => (line.style.transform = ""));
  isClickingArrow = false;
  lastEventArrow = null;
};

arrowsContainer.addEventListener("mousemove", (e) => {
  lastEventArrow = e;
  applyTransformArrow(e);
});

arrowsContainer.addEventListener("mousedown", (e) => {
  isClickingArrow = true;
  applyTransformArrow(e);
});

arrowsContainer.addEventListener("mouseup", () => {
  isClickingArrow = false;
  if (lastEventArrow) applyTransformArrow(lastEventArrow);
});

arrowsContainer.addEventListener("mouseleave", resetTransformArrow);

/*===========================*/
/*        Power Button       */
/*===========================*/

const powerButton = document.querySelector(".bottom-part .power-button");
const notificationLeds = document.querySelectorAll(".bottom-part .led");
const wirelessLed = document.querySelector(".hinge-cylinder .wireless-led");

let toggleClass = true;

powerButton.addEventListener("click", () => {
  wirelessLed.classList.toggle("spotpass");

  notificationLeds[0].classList.toggle("notification");
  notificationLeds[2].classList.toggle("street-pass");
});

/*===========================*/
/*        Power Screen       */
/*===========================*/

const screens = document.querySelectorAll(".screen");

screens[1].addEventListener("click", () => {
  screens.forEach((screen) => {
    screen.classList.toggle("on");
  });
});
