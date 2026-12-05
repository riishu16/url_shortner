import { Url } from '../Models/Url.js';
import shortid from 'shortid';

export const shortUrl = async (req, res) => {
    try {
        const longUrl = req.body.longUrl;
        const shortCode = shortid.generate();

        // Dynamically host detect karega (localhost ho ya Render live domain)
        const host = req.get('host');
        const protocol = req.protocol;
        const shortUrlLink = `${protocol}://${host}/${shortCode}`;

        // save to database
        const newUrl = new Url({ shortCode, longUrl });
        await newUrl.save();

        console.log("short saved = ", newUrl);
        res.render("index.ejs", { shortUrl: shortUrlLink });
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Error generating short URL" });
    }
};

export const getOriginalUrl = async (req, res) => {
    try {
        const { shortCode } = req.params;

        // find on database
        const originalUrl = await Url.findOne({ shortCode });

        if (!originalUrl) {
            return res.status(404).json({ message: "Invalid shortcode" });
        }

        // Agar mil gaya toh seedha redirect karo
        return res.redirect(originalUrl.longUrl);
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Server error" });
    }
};