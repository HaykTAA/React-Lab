import React, { useEffect, useState } from 'react';
import Topic from "../Components/ui/Topic.jsx";
import { Outlet, useNavigate } from "react-router-dom";
import axios from "axios";
import {FiSearch} from "react-icons/fi";

const Home = () => {
    const navigate = useNavigate();
    const [topics, setTopics] = useState([]);
    const [search, setSearch] = useState("");

    const getTopics = async () => {
        try {
            const res = await axios.get("http://localhost:3000/topicsHome");
            setTopics(res.data);
        } catch (e) {
            console.log(e);
        }
    }

    useEffect(() => {
        getTopics();
    }, []);

    const filteredTopics = topics.filter(el =>
        el.name.toLowerCase().includes(search.trim().toLowerCase())
    );

    return (
        <div className="my-10 mx-[4%] flex flex-col gap-6">
            <div className="relative w-60">
                <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                    className="w-full h-10 pl-10 pr-4 border border-gray-400 rounded-lg bg-transparent outline-none"
                    type="text"
                    placeholder="Search lessons..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
            </div>
            <div className="grid-cols-2 grid gap-10">
                {
                    filteredTopics.map(el => (
                        <Topic
                            key={el.id}
                            name={el.name}
                            project={el.project}
                            onStart={() => navigate(`/home/${el.name}`)}
                        />
                    ))
                }
            </div>
            {filteredTopics.length === 0 && <span>No lessons found</span>}
            <Outlet />
        </div>
    );
};

export default Home;