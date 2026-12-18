namespace SAKFilms.Web.Models;

public sealed class HomeViewModel
{
    public required IReadOnlyList<PortfolioProject>
        FeaturedProjects { get; init; }
}