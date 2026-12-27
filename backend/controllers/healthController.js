const getHealth = (req, res) => {
    res.json({
        success: true,
        message: "KnowledgeHub backend is running!"
    });
};

module.exports = { getHealth };