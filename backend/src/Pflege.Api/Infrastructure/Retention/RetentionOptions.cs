using System.ComponentModel.DataAnnotations;

namespace Pflege.Api.Infrastructure.Retention;

public sealed class RetentionOptions
{
    public const string SectionName = "Retention";

    /// <summary>
    /// Days after which contact requests are deleted. Set in appsettings.json (90, confirmed by the
    /// client on 2026-10-23); the privacy policy reads the same value from frontend/app/content/site.ts,
    /// so change both together. No default in code: startup fails if the setting is missing.
    /// </summary>
    [Range(1, 3650)]
    public int RequestRetentionDays { get; set; }

    /// <summary>
    /// Days after which job applications and their documents are deleted. Counted from receipt
    /// until there is a way to close an application. Set in appsettings.json (180, confirmed on
    /// 2026-10-23), like <see cref="RequestRetentionDays"/>.
    /// </summary>
    [Range(1, 3650)]
    public int ApplicationRetentionDays { get; set; }
}
