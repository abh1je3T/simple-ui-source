import React from "react";
import "./contenttemplate.scss";

export interface ContentTemplateProps extends React.HTMLAttributes<HTMLDivElement> {
  className?: string;
  children?: React.ReactNode;
}

export type ContentTemplateSlotProps = React.HTMLAttributes<HTMLDivElement>;

const cx = (...names: (string | undefined)[]) => names.filter(Boolean).join(" ");

const Root: React.FC<ContentTemplateProps> = ({ className, children, ...rest }) => (
    <div className="sui-content-template-wrapper">
      <div className={cx("sui-content-template", className)} {...rest}>
        {children}
      </div>
    </div>
);

const createSlot = (modifier: string, displayName: string) => {
  const Slot: React.FC<ContentTemplateSlotProps> = ({ className, ...rest }) => (
    <div className={cx(`sui-content-template__${modifier}`, className)} {...rest} />
  );
  Slot.displayName = displayName;
  return Slot;
};

const Content = createSlot("content", "ContentTemplate.Content");
const Wide = createSlot("wide", "ContentTemplate.Wide");
const Full = createSlot("full", "ContentTemplate.Full");

Root.displayName = "ContentTemplate";

const ContentTemplate = Object.assign(Root, { Content, Wide, Full });

export default ContentTemplate;
