import "./CustomLine.scss";

interface CustomLineProps {
  className?: string;
}

const CustomLine = ({ className = "" }: CustomLineProps) => {
  return <hr className={`custom-line ${className}`.trim()} />;
};

export default CustomLine;
