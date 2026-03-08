const shortid = require("shortid");
const URL = require("../Model/url");
const { nanoid } = require("nanoid");
exports.handleGenerateURL = async (req, res) => {
  const shortID = nanoid(5); //=> "V1StGXR8_Z5jdHi6B-myT"
  const { url } = req.body;
  const data = await URL.create({
    OriginalLink: url,
    shortId: shortID,
    visitedHistory: [],
    createdBy: req.userId,
  });
  // req.session.lastURL = data.sh
  res.redirect("/home");
};
exports.handleRedirectURL = async (req, res) => {
  const id = req.params.shortid;
  const entry = await URL.findOneAndUpdate(
    { shortId: id },
    {
      $push: {
        visitedHistory: { timestamp: Date.now() },
      },
    }
  );
  let entryUrl = null;
  if (
    !entry.OriginalLink.startsWith("https://") &&
    !entry.OriginalLink.startsWith("http://")
  ) {
    entryUrl = "https://" + entry.OriginalLink;
  } else {
    return res.redirect(entry.OriginalLink);
  }
  res.redirect(entryUrl);
};
