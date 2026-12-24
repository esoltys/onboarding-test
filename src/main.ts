import { createButton } from "./button";

document
  .querySelector("#app")!
  .append(createButton("Hello", () => alert("Hi")));
