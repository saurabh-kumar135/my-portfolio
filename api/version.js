module.exports = (req, res) => {
  console.log("Node.js version:", process.version);
  res.status(200).json({
    status: "ok",
    nodeVersion: process.version,
    platform: process.platform,
    arch: process.arch,
    timestamp: new Date().toISOString()
  });
};
