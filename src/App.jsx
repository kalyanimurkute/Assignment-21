import { useState } from "react";
import "./App.css";
import EmojiButton from "./EmojiButton/EmojiButton";
import ColorButton from "./ColorButton/ColorButton";

function Home() {
  const [emoji, setEmoji] = useState("😊");
  const [bgColor, setBgcolor] = useState("#eee5eaff");

  // NEW: Emoji size state
  const [emojiSize, setEmojiSize] = useState(60);

  // Increase size
  const increaseSize = () => {
    setEmojiSize(prev => prev + 10);
  };

  // Decrease size
  const decreaseSize = () => {
    if (emojiSize > 20) setEmojiSize(prev => prev - 10);
  };

  return (
    <div className="min-h-screen w-full bg-[#0f172a] relative">
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `radial-gradient(circle 600px at 50% 50%, rgba(59,130,246,0.3), transparent)`,
        }}
      >
        <h3 className="head">playing with emoj editor</h3>
        <p className="desc">this is the emoji editor using the usestate and useeffect.</p>

        {/* Emoji Box with Dynamic Size */}
        <div
          className="emoj-box"
          style={{
            backgroundColor: bgColor,
            fontSize: `${emojiSize}px`,
            transition: "0.2s ease"
          }}
        >
          {emoji}
        </div>

        {/* Emoji Buttons */}
        <div className="emoji-pic">
          <EmojiButton emoji={"😇"} setEmoji={setEmoji} />
          <EmojiButton emoji={"🥰"} setEmoji={setEmoji} />
          <EmojiButton emoji={"🤗"} setEmoji={setEmoji} />
          <EmojiButton emoji={"😴"} setEmoji={setEmoji} />
          <EmojiButton emoji={"😀"} setEmoji={setEmoji} />
          <EmojiButton emoji={"🥳"} setEmoji={setEmoji} />
          <EmojiButton emoji={"😎"} setEmoji={setEmoji} />
          <EmojiButton emoji={"☺️"} setEmoji={setEmoji} />
        </div>

        {/* Color Buttons */}
        <div className="color-picker">
          <ColorButton bgColor={"#5aace6ff"} setBgcolor={setBgcolor} />
          <ColorButton bgColor={"#7270e0ff"} setBgcolor={setBgcolor} />
          <ColorButton bgColor={"#a071ccff"} setBgcolor={setBgcolor} />
          <ColorButton bgColor={"#e65adaff"} setBgcolor={setBgcolor} />
          <ColorButton bgColor={"#60314bff"} setBgcolor={setBgcolor} />
          <ColorButton bgColor={"#e7e09eff"} setBgcolor={setBgcolor} />
          <ColorButton bgColor={"#d18267ff"} setBgcolor={setBgcolor} />
          <ColorButton bgColor={"#96efb7bc"} setBgcolor={setBgcolor} />
        </div>

        {/* NEW: Emoji Size Buttons */}
        <div className="size-buttons" style={{ marginTop: "20px" }}>
          <button
            onClick={increaseSize}
            style={{
              padding: "8px 15px",
              marginRight: "10px",
              background: "#4ade80",
              borderRadius: "8px",
            }}
          >
            + Increase Size
          </button>

          <button
            onClick={decreaseSize}
            style={{
              padding: "8px 15px",
              background: "#f87171",
              borderRadius: "8px",
            }}
          >
            - Decrease Size
          </button>
        </div>
      </div>
    </div>
  );
}

export default Home;
