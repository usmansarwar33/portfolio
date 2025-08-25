import React from 'react'
import { useRef, useState, useEffect } from 'react'
import { ToastContainer, toast } from 'react-toastify';
import "react-toastify/dist/ReactToastify.css";
import { v4 as uuidv4 } from 'uuid';

const Manager = () => {
    const ref = useRef()
    const passwordRef = useRef()
    const [form, setform] = useState({ site: "", username: "", password: "" })
    const [passwordArray, setpasswordArray] = useState([])

    useEffect(() => {
        let passwords = localStorage.getItem("passwords");
        if (passwords) {
            setpasswordArray(JSON.parse(passwords));
        }
        // else {
        //     passwordArray = [];
        // }
        // 🆕 Fetch from backend
        fetch("http://localhost:2000/")
            .then(res => res.json())
            .then(data => {
                setpasswordArray(data);
                localStorage.setItem("passwords", JSON.stringify(data));
            })
            .catch(err => console.error("Error fetching passwords:", err));

    }, []);

    //     useEffect(() => {
    //     let passwords = localStorage.getItem("passwords");
    //     if (passwords) {
    //         setpasswordArray(JSON.parse(passwords));
    //     }

    //     // 🆕 Fetch from backend
    //     fetch("http://localhost:2000/")
    //         .then(res => res.json())
    //         .then(data => {
    //             setpasswordArray(data);
    //             localStorage.setItem("passwords", JSON.stringify(data));
    //         })
    //         .catch(err => console.error("Error fetching passwords:", err));
    // }, []);


    const copytext = (text) => {
        toast.info('🦄 Copied to Clipboard!!', {
            position: "bottom-left",
            autoClose: 3000,
            hideProgressBar: false,
            closeOnClick: false,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "dark",
            // transition: Bounce,
        });
        navigator.clipboard.writeText(text);
    }


    const showPassword = () => {
        // alert("Show the Password!")
        passwordRef.current.type = "text";
        if (ref.current.src.includes("hidden.png")) {
            ref.current.src = "icons/eye.png";
            passwordRef.current.type = "password";
        }
        else {
            ref.current.src = "icons/hidden.png";
            passwordRef.current.type = "text";
        }
    }

    // const savePassword = async () => {
    //     // console.log(form)
    //     if (form.site.length > 3 && form.username.length > 3 && form.password.length > 3) {
    //         setpasswordArray([...passwordArray, { ...form, id: uuidv4() }])

    //         await fetch("http://localhost:2000/", { method: "DELETE", headers: { "content-Type": "application/json" }, body: JSON.stringify({ id:form.id }) })
    //         await fetch("http://localhost:2000/", { method: "POST", headers: { "content-Type": "application/json" }, body: JSON.stringify({ ...form, id: uuidv4() }) })
    //         // localStorage.setItem("passwords", JSON.stringify([...passwordArray, { ...form, id: uuidv4() }]));
    //         // console.log([...passwordArray, form])
    //         setform({ site: "", username: "", password: "" })
    //         toast.info('🦄 Saved Successfully!!', {
    //             position: "bottom-left",
    //             autoClose: 3000,
    //             hideProgressBar: false,
    //             closeOnClick: false,
    //             pauseOnHover: true,
    //             draggable: true,
    //             progress: undefined,
    //             theme: "dark",
    //             // transition: Bounce,
    //         });
    //     }
    //     else {
    //         toast('Error: Password not saved!')
    //     }
    // }

    const savePassword = async () => {
        if (form.site.length > 3 && form.username.length > 3 && form.password.length > 3) {
            const newPassword = { ...form, id: uuidv4() };

            // Reset form instantly
            setform({ site: "", username: "", password: "" });

            // Update local list
            const updatedPasswords = [...passwordArray, newPassword];
            setpasswordArray(updatedPasswords);
            localStorage.setItem("passwords", JSON.stringify(updatedPasswords));

            // Save to backend
            try {
                await fetch("http://localhost:2000/", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(newPassword)
                });
            } catch (error) {
                console.error("Error saving password:", error);
            }

            toast.info('🦄 Saved Successfully!!', {
                position: "bottom-left",
                autoClose: 3000,
                theme: "dark",
            });
        } else {
            toast.error('Error: Fill all fields properly!');
        }
    };

    // const deletePassword = async (id) => {
    //     console.log("Deleted item with ID:", id)
    //     let c = confirm("Do you really want to Delete it?")
    //     if (c) {
    //         setpasswordArray(passwordArray.filter(item => item.id !== id))
    //         let res = await fetch("http://localhost:2000/", { method: "DELETE", headers: { "content-Type": "application/json" }, body: JSON.stringify({ id }) })
    //         // localStorage.setItem("passwords", JSON.stringify(passwordArray.filter(item => item.id !== id)));

    //         toast.info('🦄 Deleted Successfully!', {
    //             position: "bottom-left",
    //             autoClose: 3000,
    //             hideProgressBar: false,
    //             closeOnClick: false,
    //             pauseOnHover: true,
    //             draggable: true,
    //             progress: undefined,
    //             theme: "dark",
    //             // transition: Bounce,
    //         });
    //     }
    // }

    const deletePassword = async (id) => {
        if (confirm("Do you really want to Delete it?")) {
            const updatedPasswords = passwordArray.filter(item => item.id !== id);
            setpasswordArray(updatedPasswords);
            localStorage.setItem("passwords", JSON.stringify(updatedPasswords));

            try {
                await fetch("http://localhost:2000/", {
                    method: "DELETE",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ id })
                });
            } catch (error) {
                console.error("Error deleting password:", error);
            }

            toast.info('🦄 Deleted Successfully!', {
                position: "bottom-left",
                autoClose: 3000,
                theme: "dark",
            });
        }
    };

    const editPassword = (id) => {
        console.log("Edit", id)
        setform({ ...passwordArray.filter(item => item.id === id)[0], id: id })
        setpasswordArray(passwordArray.filter(item => item.id !== id))
    }

    const handleChange = (e) => {
        setform({ ...form, [e.target.name]: e.target.value })


    }
    return (
        <>
            <ToastContainer
                position="bottom-left"
                autoClose={3000}
                hideProgressBar={false}
                newestOnTop={false}
                closeOnClick={false}
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="colored"
            // transition={Bounce}
            />
            <div className="absolute inset-0 -z-10 h-full w-full bg-white [background:radial-gradient(125%_125%_at_50%_10%,#fff_40%,#63e_100%)]"></div>

            <div className='p-3 md:mycontainer min-h-[85vh]'>
                <h1 className='text-4xl text font-bold text-center'>
                    <span className='text-green-500'>&lt;</span>
                    <span>Pass</span><span className='text-green-500 '>OP/&gt;</span>
                </h1>
                <p className='text-green-700 text-lg text-center'>Your own Password Manager</p>

                <div className='text-black flex flex-col gap-8 p-4 items-center'>
                    <input value={form.site} onChange={handleChange} placeholder='Enter Website URL' className='rounded-full border border-green-500 w-full p-4 py-1' type="text" name="site" id="site" />
                    <div className='flex flex-col md:flex-row w-full justify-between gap-8'>
                        <input value={form.username} onChange={handleChange} placeholder='Enter Username' className='rounded-full border border-green-500 w-full p-4 py-1' type="text" name="username" id="username" />

                        <div className="relative">
                            <input ref={passwordRef} value={form.password} onChange={handleChange} placeholder='Enter Password' className='rounded-full border border-green-500 w-full p-4 py-1' type="password" name="password" id="password" />
                            <span className='absolute right-[3px] top-[4px] cursor-pointer' onClick={showPassword}>
                                <img ref={ref} className='p-1' width={26} src="icons\eye.png" alt="eye" />
                            </span>
                        </div>

                    </div>

                    <button onClick={savePassword} className='flex justify-center items-center bg-green-400 hover:bg-green-300 rounded-full px-8 py-2 w-fit gap-4 border border-green-800 '>
                        <lord-icon
                            src="https://cdn.lordicon.com/efxgwrkc.json"
                            trigger="hover">
                        </lord-icon>Save Password</button>
                </div>
                <div className="passwords">
                    <h2 className='font-bold text-2xl py-4'>Your Passwords</h2>
                    {passwordArray.length === 0 && <div>No Passwords to show</div>}
                    {passwordArray.length != 0 && <table className="table-auto w-full rounded-md overflow-hidden mb-10">
                        <thead className='bg-green-700 text-white'>
                            <tr>
                                <th className='py-2'>Site</th>
                                <th className='py-2'>Username</th>
                                <th className='py-2'>Password</th>
                                <th className='py-2'>Actions</th>
                            </tr>
                        </thead>
                        <tbody className='bg-green-100'>
                            {passwordArray.map((item, index) => {
                                return <tr key={index}>
                                    <td className='py-2 border border-white text-center w-32'><a href={item.site} target='_blank'>{item.site}</a>
                                        <lord-icon className='lordiconcopy cursor-pointer pt-2 ml-1' onClick={() => { copytext(item.site) }}
                                            style={{ "width": "25px", "height": "25px" }}
                                            src="https://cdn.lordicon.com/iykgtsbt.json"
                                            trigger="hover">
                                        </lord-icon>
                                    </td>
                                    <td className='py-2 border border-white text-center w-32'>{item.username}
                                        <lord-icon className='lordiconcopy cursor-pointer pt-2 ml-1' onClick={() => { copytext(item.username) }}
                                            style={{ "width": "25px", "height": "25px" }}
                                            src="https://cdn.lordicon.com/iykgtsbt.json"
                                            trigger="hover">
                                        </lord-icon>
                                    </td>
                                    <td className='py-2 border border-white text-center w-32'>{"*".repeat(item.password.length)}
                                        <lord-icon className='lordiconcopy cursor-pointer pt-2 ml-1' onClick={() => { copytext(item.password) }}
                                            style={{ "width": "25px", "height": "25px" }}
                                            src="https://cdn.lordicon.com/iykgtsbt.json"
                                            trigger="hover">
                                        </lord-icon>
                                    </td>
                                    <td className='py-2 border border-white text-center w-32'>
                                        <span className='cursor-pointer mx-1' onClick={() => { editPassword(item.id) }}>
                                            <lord-icon className='pt-2'
                                                src="https://cdn.lordicon.com/gwlusjdu.json"
                                                trigger="hover"
                                                style={{ "width": "25px", "height": "25px" }}>
                                            </lord-icon>
                                        </span>
                                        <span className='cursor-pointer mx-1' onClick={() => { deletePassword(item.id) }}>
                                            <lord-icon className='pt-2'
                                                src="https://cdn.lordicon.com/skkahier.json"
                                                trigger="hover"
                                                style={{ "width": "25px", "height": "25px" }}>
                                            </lord-icon>
                                        </span>

                                    </td>
                                </tr>
                            })}
                        </tbody>
                    </table>}
                </div>
            </div>
        </>

    )
}

export default Manager
