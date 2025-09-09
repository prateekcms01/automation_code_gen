exports.buildCodePrompt = (description) => {
  return `Generate Node.js Express boilerplate code for the following functionality: ${description}`;
};

exports.buildQueryPrompt = (description) => {
  return `Write a SQL query for the following request: ${description}`;
};

exports.buildApiSpecPrompt = (description) => {
  return `Generate an OpenAPI (Swagger) specification for the following API: ${description}`;
};
