namespace SAKFilms.Web.Models;

/// <summary>
/// Represents a real, approved project displayed
/// in the public portfolio.
/// </summary>
public sealed class PortfolioProject
{
    public required string Slug { get; init; }

    public required string Title { get; init; }

    public required string Category { get; init; }

    public required string Description { get; init; }

    public required string VideoUrl { get; init; }

    public required string PosterUrl { get; init; }

    public string? AltText { get; init; }

    public IReadOnlyList<string> GalleryImages
        { get; init; } = Array.Empty<string>();
}