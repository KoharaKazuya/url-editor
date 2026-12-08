import { FunctionalComponent, h } from "preact";
import NotificationTooltip from "../notification-tooltip";
import style from "./style.module.css";

const CopyNotificator: FunctionalComponent = () => (
  <NotificationTooltip class={style.tooltip}>copied!</NotificationTooltip>
);

export default CopyNotificator;
