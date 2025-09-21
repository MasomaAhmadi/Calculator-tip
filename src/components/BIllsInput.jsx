import Label from "./common/Label";
import GrayInput from "./common/GrayInput";
import DolarIcon from "../assets/DolarIcon";

export default function BIllsInput({Bill, setBill}) {
    return (
      <div className="flex flex-col justify-between w-full">
        <Label>Bill</Label>
        <GrayInput>
          <DolarIcon />
          <input
            type="text"
            className="text-right important-px outline-none"
            placeholder="0"
            value={Bill}
            onChange={(e) => setBill(parseFloat(e.target.value))}
          />
        </GrayInput>
      </div>
    );
}