
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { registerschema } from "../components/FormSchema/registerschema";
import { useNavigate } from "react-router-dom";
import API from "../components/api";

function Register() {
    const navigate = useNavigate();

    const {
        register,
        handleSubmit,
        formState: { errors }
    } = useForm({
        resolver: zodResolver(registerschema)
    });

    const onSubmit1 = async (data) => {
        try {
            const response = await API.post(
                "/api/auth/register",
                data
            );

            console.log("Server Response:", response.data);

            if (response.data.success === true) {
                alert("Register Success");
                navigate("/");
            } else {
                alert(response.data.message || "Registration Failed");
            }

        } catch (error) {
            console.log("Registration Error:", error);

            if (error.response) {
                console.log("Server Error:", error.response.data);
                alert(error.response.data.message || "Registration Failed");
            } else {
                alert("Backend server is not connected. Please start the backend.");
            }
        }
    };

    return (
        <div className="h-screen w-full flex justify-center items-center bg-gray-400">

            <form
                onSubmit={handleSubmit(onSubmit1)}
                className="flex flex-col gap-2 bg-white p-10 rounded-2xl shadow-2xl shadow-black border-2"
            >

                <input
                    type="text"
                    placeholder="Enter your name"
                    {...register("name")}
                    className="border-2 p-2 rounded-2xl w-full"
                />
                <p className="text-red-500">{errors.name?.message}</p>

                <input
                    type="email"
                    placeholder="Enter your email"
                    {...register("email")}
                    className="border-2 p-2 rounded-2xl w-full"
                />
                <p className="text-red-500">{errors.email?.message}</p>

                <input
                    type="password"
                    placeholder="Enter your password"
                    {...register("password")}
                    className="border-2 p-2 rounded-2xl w-full"
                />
                <p className="text-red-500">{errors.password?.message}</p>

                <input
                    type="number"
                    placeholder="Enter your age"
                    {...register("age", { valueAsNumber: true })}
                    className="border-2 p-2 rounded-2xl w-full"
                />
                <p className="text-red-500">{errors.age?.message}</p>

                <button
                    type="submit"
                    className="bg-blue-500 rounded-4xl text-white font-bold py-2"
                >
                    Submit
                </button>

            </form>
        </div>
    );
}

export default Register;
