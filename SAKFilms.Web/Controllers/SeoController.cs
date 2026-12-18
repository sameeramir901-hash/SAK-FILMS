using System.Text;
using System.Xml.Linq;
using Microsoft.AspNetCore.Mvc;

namespace SAKFilms.Web.Controllers;

public sealed class SeoController : Controller
{
    private static readonly string[] PublicPaths =
    {
        "/", "/about", "/founder", "/services",
        "/services/brand-films", "/services/event-videography",
        "/services/social-media-reels", "/services/real-estate-films",
        "/services/photography", "/portfolio", "/showreel",
        "/brands-events", "/youtube", "/contact",
        "/privacy", "/terms", "/cookies"
    };

    [HttpGet("/sitemap.xml")]
    [ResponseCache(
        Duration = 3600,
        Location = ResponseCacheLocation.Any)]
    public IActionResult Sitemap()
    {
        var baseUrl = $"{Request.Scheme}://{Request.Host}";

        XNamespace ns =
            "http://www.sitemaps.org/schemas/sitemap/0.9";

        var document = new XDocument(
            new XElement(
                ns + "urlset",
                PublicPaths.Select(path =>
                    new XElement(
                        ns + "url",
                        new XElement(ns + "loc", baseUrl + path),
                        new XElement(
                            ns + "changefreq",
                            path == "/" ? "weekly" : "monthly"),
                        new XElement(
                            ns + "priority",
                            path == "/"
                                ? "1.0"
                                : path.StartsWith(
                                    "/services",
                                    StringComparison.Ordinal)
                                    ? "0.8"
                                    : "0.7")
                    )
                )
            )
        );

        return Content(
            document.ToString(SaveOptions.DisableFormatting),
            "application/xml",
            Encoding.UTF8);
    }

    [HttpGet("/robots.txt")]
    [ResponseCache(
        Duration = 3600,
        Location = ResponseCacheLocation.Any)]
    public IActionResult Robots()
    {
        var baseUrl = $"{Request.Scheme}://{Request.Host}";

        var content =
            $"User-agent: *\n" +
            $"Allow: /\n" +
            $"Disallow: /Home/Error\n\n" +
            $"Sitemap: {baseUrl}/sitemap.xml\n";

        return Content(
            content,
            "text/plain",
            Encoding.UTF8);
    }
}