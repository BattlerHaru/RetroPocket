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
