const ai = require("../config/gemini");

const askGemini = async (req, res) => {
    console.log("1. Request received by backend");

    try {
        const question = req.body.question;

        console.log("2. Question:", question);
        console.log("3. Sending request to Gemini...");

        const response = await ai.models.generateContent({
            model: "gemini-3.5-flash-lite",
            contents: question
        });

        console.log("4. Gemini response received");

        res.json({
            success: true,
            answer: response.text
        });

    } catch (error) {
        console.error("Gemini Error:", error);

        res.status(500).json({
            success: false,
            message: "Something went wrong while contacting Gemini."
        });
    }
};

module.exports = { askGemini };