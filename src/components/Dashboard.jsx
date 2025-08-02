import { useState, useEffect } from "react";
import { useSwipeable } from "react-swipeable";
import "../styles/dashboard.css";
import { getAllFeeds } from "../redux/actions/feedlist.action";
import { useSelector, useDispatch } from "react-redux";
import { connectionRequest } from "../redux/actions/connectionRequest.action";

function Dashboard() {
    const dispatch = useDispatch();
    const {
        data: feeds = [],   // pulls the array from feedLists.data
        loading = false,
        error = null
    } = useSelector((state) => state.feedLists || {});

    const [index, setIndex] = useState(0);
    const [swipeDir, setSwipeDir] = useState(null);
    const status = swipeDir === "right" ? "intrested" : "ignored";
    const current = feeds[index];

    useEffect(() => {
        dispatch(getAllFeeds());
    }, [dispatch]);


    // useEffect(() => {
    //     dispatch(connectionRequest(status,current?._id ));
    // }, [swipeDir]);

    const handleSwipe = (dir) => {
        setSwipeDir(dir);

        setTimeout(() => {
            setSwipeDir(null);
            setIndex((prev) => prev + 1);
        }, 500);
    };

    const handlers = useSwipeable({
        onSwipedLeft: () => handleSwipe("left"),
        onSwipedRight: () => handleSwipe("right"),
        trackMouse: true,
    });

    return (
        <div className="dashboard" {...handlers}>
            {loading ? (
                <h3>Loading...</h3>
            ) : error ? (
                <h3>Error: {error}</h3>
            ) : current ? (
                <div className={`card ${swipeDir ? `swipe-${swipeDir}` : ""}`}>
                    <img src={current.imageUrl} alt={current.firstName} className="card-img" />
                    <div className="card-info">
                        <h2>{current.firstName}</h2>
                        <p>Age: {current.age}</p>
                        <p>Skills: {current.skills.join(", ")}</p>
                    </div>
                </div>
            ) : (
                <h3 className="done-text">🚀 No more profiles!</h3>
            )}
        </div>
    );
}

export default Dashboard;
