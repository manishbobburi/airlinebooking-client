import { useState } from "react";
import Button from "../../../components/Button";

function TravlerInfoForm() {
    const [travelers, setTravelers] = useState({
       fullName: "",
       gender: "",
    });

    function handleChange(e) {
        const {name, value} = e.target;
        console.log(e.target.value);
        setTravelers((prevData) => ({
            ...prevData,
            [name]: value
        }));
    };

    return <div>
        <div className="px-5 m-10 border border-gray-300 bg-gray-100 rounded-2xl space-y-5">
            <h2 className="font-semibold text-xl font-sans pt-5">Traveller Information:</h2>
            <form className="flex space-x-4 bg-white border rounded-2xl p-5 m-5">
                <label className="flex space-x-4 items-center">
                    <h2 className="font-semibold text-gray-600">Full Name: </h2>
                    <input type="text"
                        name="fullName"
                        placeholder="Full Name"
                        value={travelers.fullName}
                        onChange={handleChange}
                        className="px-2 border rounded-xl h-10 outline-none"
                        required
                    />
                </label>
                <div className="flex space-x-4 items-center">
                    <h2 className="font-semibold text-gray-600">Gender:</h2> 
                    <Button 
                        label="Mr."
                        name = "gender"
                        value="male"
                        handleChange = {handleChange}
                        isSelected={travelers.gender === "male"}
                        className="w-20 "
                    />
                    <Button 
                        label="Ms."
                        name = "gender"
                        value="female"
                        handleChange = {handleChange}
                        isSelected={travelers.gender === "female"}
                        className="w-20 "
                    />
                </div>
            </form>
        </div>
    </div>
}

export default TravlerInfoForm;