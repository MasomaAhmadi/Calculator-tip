import GrayInput from "./common/GrayInput";
import Label from "./common/Label";
import AccountIcon from "../assets/AccountIcon";

export default function UserAccount({ people,setPeople }) {
  const NotZero = (e)=> {(e.target.value > 0) ? setPeople(parseInt(e.target.value)) : prompt("Please enter a number greater than 0")};
  return (
    <div className="flex flex-col justify-between w-full">
      <Label> Number of people </Label>

      <GrayInput>
        <AccountIcon />
        <input
          type="text"
          className="text-right important-px outline-none"
          placeholder="1"
          min="1"
          required
          value={people}
          onChange={(e) => NotZero(e)}
        />
      </GrayInput>
    </div>
  );
}
