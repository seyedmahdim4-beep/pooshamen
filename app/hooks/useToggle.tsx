
import { useState } from "react";

export default function useToggle(initialValue: boolean = false) {
    const [value, setValue] = useState<boolean>(initialValue);

    const toggle = () => {
        setValue(prev => !prev);
    };

    return [value, toggle] as const;
}
