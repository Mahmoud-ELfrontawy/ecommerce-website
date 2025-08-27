import { useRef, useState } from "react";
import { FaRegHeart, FaHeart } from "react-icons/fa";
import { Player } from "@lordicon/react";
import HEART_ICON from "./wired-flat-20-love-heart-hover-heartbeat.json";

function FavoriteIcon({ isFavorite, onToggle }) {
    const playerRef = useRef(null);
    const [showAnimation, setShowAnimation] = useState(false);

    const handleClick = () => {
        onToggle();
        if (!isFavorite) {
            setShowAnimation(true);
            playerRef.current?.playFromBeginning();
        }
    };

    return (
        <span onClick={handleClick}>
            {isFavorite ? (
                showAnimation ? (
                    <Player
                        ref={playerRef}
                        icon={HEART_ICON}
                        autoplay={false}
                        loop={false}
                        style={{ width: 30, height: 30 }}
                        onComplete={() => setShowAnimation(false)}
                    />
                ) : (
                    <FaHeart color="red" />
                )
            ) : (
                <FaRegHeart />
            )}
        </span>
    );
}

export default FavoriteIcon;
