using SAKFilms.Web.Models;
using Microsoft.AspNetCore.Mvc;

namespace SAKFilms.Web.Controllers
{
    public class PagesController : Controller
    {
        private IActionResult RenderPage(
            string viewPath,
            string title,
            string description)
        {
            ViewData["Title"] = title;
            ViewData["Description"] = description;

            return View(viewPath);
        }

        [HttpGet("/about")]
        public IActionResult About()
        {
            return RenderPage(
                "~/Views/About/Index.cshtml",
                "About SAK Films | Dubai Creative Production Company",
                "Discover SAK Films, a Dubai-based creative production brand established in 2016.");
        }

        [HttpGet("/founder")]
        public IActionResult Founder()
        {
            return RenderPage(
                "~/Views/Founder/Index.cshtml",
                "Founder | Sami Asim Khan | SAK Films Dubai",
                "Meet Sami Asim Khan, Founder and CEO of SAK Films.");
        }

        [HttpGet("/services")]
        public IActionResult Services()
        {
            return RenderPage(
                "~/Views/Services/Index.cshtml",
                "Film & Video Production Services in Dubai | SAK Films",
                "Explore brand films, event videography, social media reels, real estate films and photography in Dubai.");
        }

        [HttpGet("/services/brand-films")]
        public IActionResult BrandFilms()
        {
            return RenderPage(
                "~/Views/Services/BrandFilms.cshtml",
                "Brand Film Production Dubai | SAK Films",
                "Cinematic brand films and corporate video production in Dubai.");
        }

        [HttpGet("/services/event-videography")]
        public IActionResult EventVideography()
        {
            return RenderPage(
                "~/Views/Services/EventVideography.cshtml",
                "Event Videography Dubai | SAK Films",
                "Professional event videography and cinematic event coverage in Dubai.");
        }

        [HttpGet("/services/social-media-reels")]
        public IActionResult SocialMediaReels()
        {
            return RenderPage(
                "~/Views/Services/SocialMediaReels.cshtml",
                "Social Media Video & Reels Production Dubai | SAK Films",
                "Creative short-form video and social media reels production in Dubai.");
        }

        [HttpGet("/services/real-estate-films")]
        public IActionResult RealEstateFilms()
        {
            return RenderPage(
                "~/Views/Services/RealEstateFilms.cshtml",
                "Real Estate Video Production Dubai | SAK Films",
                "Cinematic property films and real estate video production in Dubai.");
        }

        [HttpGet("/services/photography")]
        public IActionResult Photography()
        {
            return RenderPage(
                "~/Views/Services/Photography.cshtml",
                "Professional Photography Dubai | SAK Films",
                "Professional photography for brands, events and businesses in Dubai.");
        }

        [HttpGet("/portfolio")]
        public IActionResult Portfolio()
        {
            ViewData["Title"] =
                "Film Production Portfolio Dubai | SAK Films";

            ViewData["Description"] =
                "Watch selected event films and visual storytelling by SAK Films, a Dubai-based creative production brand.";

            return View(
                "~/Views/Portfolio/Index.cshtml",
                new PortfolioViewModel
                {
                    Projects = PortfolioCatalog.GetAll()
                });
        }

        [HttpGet("/showreel")]
        public IActionResult Showreel()
        {
            return RenderPage(
                "~/Views/Showreel/Index.cshtml",
                "Showreel | SAK Films Dubai",
                "Watch the SAK Films production showreel and discover our creative visual style.");
        }

        [HttpGet("/brands-events")]
        public IActionResult BrandsEvents()
        {
            return RenderPage(
                "~/Views/BrandsEvents/Index.cshtml",
                "Brands & Events Video Production Dubai | SAK Films",
                "Creative brand campaigns and event film production by SAK Films in Dubai.");
        }

        [HttpGet("/youtube")]
        public IActionResult YouTube()
        {
            return RenderPage(
                "~/Views/YouTube/Index.cshtml",
                "SAK Films on YouTube | Video Content",
                "Explore SAK Films video content and YouTube presence.");
        }

        [HttpGet("/contact")]
        public IActionResult Contact()
        {
            return RenderPage(
                "~/Views/Contact/Index.cshtml",
                "Contact SAK Films | Film Production Enquiries Dubai",
                "Contact SAK Films in Dubai for brand films, events, real estate videos and creative production enquiries.");
        }

        [HttpGet("/privacy")]
        public IActionResult Privacy()
        {
            return RenderPage(
                "~/Views/Legal/Privacy.cshtml",
                "Privacy Policy | SAK Films",
                "Read the SAK Films website privacy policy.");
        }

        [HttpGet("/terms")]
        public IActionResult Terms()
        {
            return RenderPage(
                "~/Views/Legal/Terms.cshtml",
                "Terms & Conditions | SAK Films",
                "Read the terms and conditions for using the SAK Films website.");
        }

        [HttpGet("/cookies")]
        public IActionResult Cookies()
        {
            return RenderPage(
                "~/Views/Legal/Cookies.cshtml",
                "Cookie Policy | SAK Films",
                "Read the SAK Films website cookie policy.");
        }
    }
}