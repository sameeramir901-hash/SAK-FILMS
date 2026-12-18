
using Microsoft.AspNetCore.Mvc;
using SAKFilms.Web.Models;

namespace SAKFilms.Web.Controllers;

public class PortfolioController : Controller
{
    public IActionResult Index()
    {
        var model = new PortfolioViewModel
        {
            Projects = PortfolioCatalog.GetAll()
        };

        return View(model);
    }
}
