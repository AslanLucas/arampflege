namespace Pflege.Api.Features.Forms;

/// <summary>
/// Error codes in the ProblemDetails <c>errors</c> object. The website shows the text for a code
/// from the dictionary of the page's language (frontend/app/i18n/&lt;locale&gt;/forms.ts), so the
/// codes are a contract with the frontend: rename one only together with the dictionaries.
/// </summary>
public static class FormErrors
{
    public const string NameRequired = "nameRequired";
    public const string NameTooLong = "nameTooLong";
    public const string PhoneRequired = "phoneRequired";
    public const string PhoneInvalid = "phoneInvalid";
    public const string PhoneOrEmailRequired = "phoneOrEmailRequired";
    public const string EmailInvalid = "emailInvalid";
    public const string TopicInvalid = "topicInvalid";
    public const string MessageRequired = "messageRequired";
    public const string MessageTooLong = "messageTooLong";
    public const string PositionRequired = "positionRequired";
    public const string QualificationRequired = "qualificationRequired";
    public const string ResumeTooLarge = "resumeTooLarge";
    public const string ResumeType = "resumeType";
    public const string ConsentRequired = "consentRequired";
    public const string FormExpired = "formExpired";
    /// <summary>Only for tampered requests: the website always sends the language of its page.</summary>
    public const string LanguageInvalid = "languageInvalid";
}

public static class FormPatterns
{
    public const string Phone = @"^\+?[0-9 ()/\-]{6,30}$";
}

/// <summary>The languages of the website (frontend/app/i18n/locales.ts), with their German names for the office.</summary>
public static class SiteLanguages
{
    public static readonly IReadOnlyDictionary<string, string> GermanNames = new Dictionary<string, string>
    {
        ["de"] = "Deutsch",
        ["en"] = "Englisch",
        ["nl"] = "Niederländisch",
        ["tr"] = "Türkisch",
        ["ru"] = "Russisch",
        ["ar"] = "Arabisch",
    };
}
