namespace Pflege.Api.Infrastructure.Notifications;

/// <summary>Anything submitted through the website that the care service gets notified about.</summary>
public interface INotifiableRequest
{
    Guid Id { get; }
    DateTimeOffset CreatedAt { get; }
    /// <summary>Language of the website page, e.g. "tr"; the office replies in it if it can.</summary>
    string? Language { get; }
    DateTimeOffset? NotifiedAt { get; set; }
}
