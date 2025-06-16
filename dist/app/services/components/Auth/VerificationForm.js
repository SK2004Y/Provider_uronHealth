import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useActivationMutation } from "../../../../redux/features/auth/authApi";
import { styles } from "../../../styles/Style";
import { useEffect, useRef, useState } from "react";
import { toast } from "react-hot-toast";
import { VscWorkspaceTrusted } from "react-icons/vsc";
import { useSelector } from "react-redux";
const Verification = ({ setRoute }) => {
    const { token } = useSelector((state) => state.auth);
    const [activation, { isSuccess, error }] = useActivationMutation();
    const [invalidError, setInvalidError] = useState(false);
    useEffect(() => {
        if (isSuccess) {
            toast.success("Account activated successfully");
            setRoute("Login");
        }
        if (error) {
            if ("data" in error) {
                const errorData = error;
                toast.error(errorData.data.message);
                setInvalidError(true);
            }
            else {
                console.log("An error occured:", error);
            }
        }
    }, [isSuccess, error, setRoute]);
    const inputRefs = [
        useRef(null),
        useRef(null),
        useRef(null),
        useRef(null),
    ];
    const [verifyNumber, setVerifyNumber] = useState({
        0: "",
        1: "",
        2: "",
        3: "",
    });
    const verificationHandler = async () => {
        const verificationNumber = Object.values(verifyNumber).join("");
        if (verificationNumber.length !== 4) {
            setInvalidError(true);
            return;
        }
        const res = await activation({
            activation_token: token,
            activation_code: verificationNumber,
        });
        console.log(`activation error is `, res);
    };
    const handleInputChange = (index, value) => {
        setInvalidError(false);
        const newVerifyNumber = { ...verifyNumber, [index]: value };
        setVerifyNumber(newVerifyNumber);
        if (value === "" && index > 0) {
            inputRefs[index - 1].current?.focus();
        }
        else if (value.length === 1 && index < 3) {
            inputRefs[index + 1].current?.focus();
        }
    };
    return (_jsxs("div", { children: [_jsx("h1", { className: `${styles.title}`, children: "Verify Your Account" }), _jsx("br", {}), _jsx("div", { className: "w-full flex items-center justify-center mt-2", children: _jsx("div", { className: "w-[80px] rounded-full bg-[#4970f2] flex items-center justify-center", children: _jsx(VscWorkspaceTrusted, { size: 40 }) }) }), _jsx("br", {}), _jsx("br", {}), _jsx("div", { className: "1100px:w-[70%] m-auto flex items-center justify-around", children: Object.keys(verifyNumber).map((key, index) => (_jsx("input", { type: "number", ref: inputRefs[index], className: `w-[65px] h-[65px] bg-transparent border-[3px] rounded-[10px] flex items-center text-black dark:text-white justify-center text-[18px] font-Poppins outline-none text-center ${invalidError
                        ? "shake border-red-500"
                        : "dark:border-white border-[#0000004a]"}`, placeholder: "", maxLength: 1, value: verifyNumber[key], onChange: (e) => handleInputChange(index, e.target.value) }, key))) }), _jsx("br", {}), _jsx("br", {}), _jsx("div", { className: "w-full flex justify-center", children: _jsx("button", { className: `${styles.button}`, onClick: verificationHandler, children: "Verify OTP" }) }), _jsx("br", {}), _jsxs("h5", { className: "text-center pt-4 font-Poppins text-[14px] text-black dark:text-white", children: ["Go back to sign in?", " ", _jsx("span", { className: "text-[#2190ff] pl-1 cursor-pointer", onClick: () => setRoute("Login"), children: "Sign in" })] })] }));
};
export default Verification;
