import {Routes, Route, useLocation, useNavigate} from "react-router-dom";
import SignIn from "../accounting/guest/SignIn.tsx";
import SignUp from "../accounting/guest/SignUp.tsx";
import Verification from "../components/user/Verification.tsx";
import UpdateStationForm from "../components/admin/UpdateStationForm.tsx";
import {checkToken} from "../utils/checkToken.ts";
import StartCharging from "../components/user/StartCharging.tsx";
import StationHistory from "../components/admin/StationHistory.tsx";
import {useEffect} from "react";
import UserHistory from "../components/user/UserHistory.tsx";
import Cookies from "js-cookie";
import ForgetPassword from "../accounting/guest/ForgetPassword.tsx";


const MainRouters = () => {

    const role = Cookies.get("tokenHase");
    const location = useLocation();
    const navigate = useNavigate();
    useEffect(() => {
        if (checkToken(role, "charging") && location.pathname !== "/startCharging") {
            navigate("/startCharging", { replace: true });
        }
    }, [role]);
    return (
            <Routes>
                <Route path="/" element={null}/>
                <Route path="/signIn" element={<SignIn/>}/>
                <Route path="/signUp" element={<SignUp/>}/>
                <Route path="/verification" element={<Verification />} />
                <Route path="/updateStation" element={<UpdateStationForm/>}/>
                <Route path="/startCharging" element={<StartCharging/>}/>
                <Route path="/stationHistory" element={<StationHistory/>}/>
                <Route path="/userHistory" element={<UserHistory />} />
                <Route path="/forget-password" element={<ForgetPassword/>}/>
            </Routes>
    );
};

export default MainRouters;