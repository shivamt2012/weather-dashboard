module.exports = async function (context, req) {
  context.log("Weather HTTP trigger executed.");

  const location = req.query.location || "unknown";

  // TODO: Add Azure AD B2C JWT validation later
  // TODO: Call weather API and save to Cosmos DB

  context.res = {
    status: 200,
    body: {
      location,
      temperature: Math.round(Math.random() * 30 + 10),
      timestamp: new Date().toISOString(),
    },
  };
};
