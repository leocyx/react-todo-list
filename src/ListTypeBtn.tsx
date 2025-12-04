import type { listTypeRule } from "./App";

interface ListTypeBtnProps {
  type: listTypeRule;
  listType: listTypeRule;
  onClick: React.Dispatch<React.SetStateAction<listTypeRule>>;
}

export default function ListTypeBtn(props: ListTypeBtnProps) {
  const { type, listType, onClick } = props;
  return (
    <div
      className={`px-2 rounded-sm cursor-pointer ${
        type === listType ? "border-solid border border-red-500" : ""
      }`}
      onClick={() => onClick(type)}
    >
      {type}
    </div>
  );
}
