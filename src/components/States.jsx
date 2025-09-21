import DarkSpan from "./common/DarkSpan";
import InputSpan from "./common/InputSpan";
import Label from "./common/Label";

export default function States({ setTipPercent}) {

    const states = [5, 10, 15, 20, 25, 'custom'];

    return (
      <div className="flex flex-col justify-between w-full">
        <Label>Select Tip</Label>
        <div className="grid grid-cols-3 gap-3 mt-2">
          {states.map((state, key) => (
            <DarkSpan
              key={key}
              className="bg-green-800"
              onClick={() => (state !== "custom" ? setTipPercent(state) : null)}
            >
              {state === "custom" ? (
                <InputSpan
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      const value = Number(e.target.value);
                      if (!isNaN(value) && value >= 0) {
                        setTipPercent(value);
                      }
                    }
                  }}
                />
              ) : (
                `${state}%`
              )}
            </DarkSpan>
          ))}
        </div>
      </div>
    );
}