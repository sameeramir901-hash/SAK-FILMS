namespace SAKFilms.Web.Models;

public sealed class PortfolioViewModel
{
    public required IReadOnlyList<PortfolioProject>
        Projects { get; init; }
}