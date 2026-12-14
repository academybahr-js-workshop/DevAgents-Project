import { html } from "../../package/events/index.js";
import { useState } from "../../package/state/index.js";
import { iconComp } from "../index.js";

let customInput = ({
  containerWidth,
  type,
  placeHolder,
  onInput,
  value,
  name,
  leftIcon,
  rightIcon,
}) => {
  const [showPasswordFlag, setShowPasswordFlag] = useState(false);
  // console.log(type)
  console.log(showPasswordFlag,"-------");

  return html`
    <div class="custom-input-holder">
      <span class="input-label"> ${name} </span>

      <div class="custom-input" style="${containerWidth}">
        ${rightIcon && rightIcon != ""
          ? iconComp({
              customClass: "input-icon",
              src: rightIcon,
              size: 20,
              onClick: () => {},
            })
          : ""}
        <input
          class="input"
          type="${type}"
          placeholder="${placeHolder}"
          oninput=${(event) => {
            onInput(event.target.value);
          }}
        />
        ${type == "password"
          ? showPasswordFlag
            ? iconComp({
                customClass: "eye-icon",
                src: "src/assets/icons/eye-line.svg",
                size: 20,
                onClick: () => {},
              })
            : iconComp({
                customClass: "eye-icon",
                src: "src/assets/icons/eye-line.svg",
                size: 20,
                onClick: () => {
                  setShowPasswordFlag(true);
                },
              })
          : leftIcon && leftIcon != ""
            ? iconComp({
                customClass: "eye-icon",
                src: leftIcon,
                size: 20,
                onClick: () => {},
              })
            : ""}
      </div>
    </div>
  `;
};

export default customInput;
