
namespace SAKFilms.Web.Models;

/// <summary>
/// Central catalogue for all published SAK Films portfolio projects.
/// Video and image assets are served from wwwroot.
/// Add projects only when their media files are available
/// and SAK Films has permission to publish them.
/// </summary>
public static class PortfolioCatalog
{
    private static readonly IReadOnlyList<PortfolioProject> Projects =
        new List<PortfolioProject>
        {
            // 01. Luxury Interior Brand Film
            new()
            {
                Slug = "luxury-interior-brand-film",

                Title = "Luxury Interior Brand Film",

                Category = "Brand Film",

                Description =
                    "A cinematic visual presentation of luxury interiors, elegant spaces and premium interior styling.",

                VideoUrl =
                    "/videos/luxury-interior-brand-film.mp4.mp4",

                PosterUrl = "",

                AltText =
                    "Luxury interior brand film produced by SAK Films",

                GalleryImages = Array.Empty<string>()
            },

            // 02. Mercedes-Benz Luxury Lifestyle Film
            new()
            {
                Slug = "mercedes-benz-luxury-lifestyle-film",

                Title = "Mercedes-Benz Luxury Lifestyle Film",

                Category = "Automotive Film",

                Description =
                    "A cinematic luxury automotive film capturing the elegance of Mercedes-Benz, featuring a stylish lifestyle experience, premium visuals and dynamic driving shots.",

                VideoUrl =
                    "/videos/mercedes-benz-luxury-lifestyle-film.mp4",

                PosterUrl = "",

                AltText =
                    "Mercedes-Benz luxury lifestyle and driving film by SAK Films",

                GalleryImages = Array.Empty<string>()
            },

            // 03. Rolls-Royce Arabian Luxury Lifestyle Film
            new()
            {
                Slug = "rolls-royce-arabian-luxury-lifestyle-film",

                Title = "Rolls-Royce Arabian Luxury Lifestyle Film",

                Category = "Automotive Film",

                Description =
                    "A cinematic luxury lifestyle production featuring a Rolls-Royce journey through Dubai, with the iconic Burj Al Arab as its backdrop. A sophisticated visual story blending premium automotive styling, architecture and an exclusive lifestyle experience.",

                VideoUrl =
                    "/videos/rolls-royce-arabian-luxury-lifestyle-film.mp4",

                PosterUrl = "",

                AltText =
                    "Rolls-Royce luxury lifestyle film featuring Burj Al Arab in Dubai by SAK Films",

                GalleryImages = Array.Empty<string>()
            },

            // 04. Luxury Automotive Reel
            new()
            {
                Slug = "luxury-automotive-reel",

                Title = "Luxury Automotive Reel",

                Category = "Automotive Film",

                Description =
                    "A premium automotive film capturing luxury vehicles through cinematic visuals and creative storytelling.",

                VideoUrl =
                    "/videos/luxury-automotive-reel.mp4.mp4",

                PosterUrl = "",

                AltText =
                    "Luxury automotive video produced by SAK Films",

                GalleryImages = Array.Empty<string>()
            },

            // 05. Emily Chilli Restaurant Reel
            new()
            {
                Slug = "emily-chilli-restaurant-reel",

                Title = "Emily Chilli Restaurant Reel",

                Category = "Social Media Reels",

                Description =
                    "A creative restaurant promotional reel showcasing the atmosphere, presentation and dining experience.",

                VideoUrl =
                    "/videos/emily-chilli-restaurant-reel.mp4.mp4",

                PosterUrl = "",

                AltText =
                    "Emily Chilli restaurant promotional video by SAK Films",

                GalleryImages = Array.Empty<string>()
            },

            // 06. Restaurant Food Commercial
            new()
            {
                Slug = "restaurant-food-commercial",

                Title = "Restaurant Food Commercial",

                Category = "Commercial Video",

                Description =
                    "A visually engaging food commercial highlighting restaurant dishes, preparation, presentation and culinary storytelling.",

                VideoUrl =
                    "/videos/restaurant-food-commercial.mp4.mp4",

                PosterUrl = "",

                AltText =
                    "Restaurant food commercial produced by SAK Films",

                GalleryImages = Array.Empty<string>()
            },

            // 07. Luxury Lifestyle Film
            new()
            {
                Slug = "luxury-lifestyle-film",

                Title = "Luxury Lifestyle Film",

                Category = "Lifestyle Film",

                Description =
                    "A cinematic lifestyle production combining luxury automotive visuals, elegant moments and premium storytelling.",

                VideoUrl =
                    "/videos/luxury-lifestyle-film.mp4.mp4",

                PosterUrl = "",

                AltText =
                    "Luxury lifestyle film produced by SAK Films",

                GalleryImages = Array.Empty<string>()
            }
        };

    /// <summary>
    /// Returns all published portfolio projects.
    /// </summary>
    public static IReadOnlyList<PortfolioProject> GetAll()
    {
        return Projects;
    }

    /// <summary>
    /// Returns featured projects for the homepage.
    /// </summary>
    public static IReadOnlyList<PortfolioProject> GetFeatured(
        int count = 1)
    {
        if (count <= 0)
        {
            return Array.Empty<PortfolioProject>();
        }

        return Projects
            .Take(count)
            .ToList();
    }

    /// <summary>
    /// Finds a portfolio project using its unique slug.
    /// </summary>
    public static PortfolioProject? GetBySlug(string slug)
    {
        if (string.IsNullOrWhiteSpace(slug))
        {
            return null;
        }

        return Projects.FirstOrDefault(project =>
            string.Equals(
                project.Slug,
                slug.Trim(),
                StringComparison.OrdinalIgnoreCase));
    }

    /// <summary>
    /// Returns portfolio projects belonging to a category.
    /// </summary>
    public static IReadOnlyList<PortfolioProject> GetByCategory(
        string category)
    {
        if (string.IsNullOrWhiteSpace(category))
        {
            return Array.Empty<PortfolioProject>();
        }

        return Projects
            .Where(project =>
                string.Equals(
                    project.Category,
                    category.Trim(),
                    StringComparison.OrdinalIgnoreCase))
            .ToList();
    }

    /// <summary>
    /// Searches projects by title, category or description.
    /// </summary>
    public static IReadOnlyList<PortfolioProject> Search(
        string searchTerm)
    {
        if (string.IsNullOrWhiteSpace(searchTerm))
        {
            return GetAll();
        }

        string term = searchTerm.Trim();

        return Projects
            .Where(project =>
                project.Title.Contains(
                    term,
                    StringComparison.OrdinalIgnoreCase)
                ||
                project.Category.Contains(
                    term,
                    StringComparison.OrdinalIgnoreCase)
                ||
                project.Description.Contains(
                    term,
                    StringComparison.OrdinalIgnoreCase))
            .ToList();
    }

    /// <summary>
    /// Returns the total number of published projects.
    /// </summary>
    public static int GetTotalCount()
    {
        return Projects.Count;
    }

    /// <summary>
    /// Returns all available portfolio categories.
    /// </summary>
    public static IReadOnlyList<string> GetCategories()
    {
        return Projects
            .Select(project => project.Category)
            .Distinct(StringComparer.OrdinalIgnoreCase)
            .OrderBy(category => category)
            .ToList();
    }
}
