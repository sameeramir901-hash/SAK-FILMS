using System.Diagnostics;
using Microsoft.AspNetCore.Mvc;
using SAKFilms.Web.Models;

namespace SAKFilms.Web.Controllers;

public class HomeController : Controller
{
    public IActionResult Index()
    {
        var model = new HomeViewModel
        {
            FeaturedProjects = PortfolioCatalog.GetFeatured()
        };

        return View(model);
    }

    public IActionResult Privacy() =>
        RedirectToAction("Privacy", "Pages");

    [Route("/Home/StatusCode")]
    public IActionResult StatusCodePage(int code)
    {
        Response.StatusCode = code;

        ViewData["Title"] = code == 404
            ? "Page Not Found | SAK Films"
            : "Something Went Wrong | SAK Films";

        ViewData["Description"] =
            "The requested page could not be found on the SAK Films website.";

        return View("StatusCode", code);
    }

    [ResponseCache(
        Duration = 0,
        Location = ResponseCacheLocation.None,
        NoStore = true)]
    public IActionResult Error()
    {
        return View(new ErrorViewModel
        {
            RequestId = Activity.Current?.Id ?? HttpContext.TraceIdentifier
        });
    }
}