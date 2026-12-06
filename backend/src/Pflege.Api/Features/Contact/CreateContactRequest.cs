using System.ComponentModel.DataAnnotations;
using Pflege.Api.Features.Forms;

namespace Pflege.Api.Features.Contact;

public sealed record CreateContactRequest(
    [Required(ErrorMessage = FormErrors.NameRequired)]
    [MaxLength(100, ErrorMessage = FormErrors.NameTooLong)]
    string? Name,
    [RegularExpression(FormPatterns.Phone, ErrorMessage = FormErrors.PhoneInvalid)]
    string? Phone,
    [OptionalEmailAddress(ErrorMessage = FormErrors.EmailInvalid)]
    [MaxLength(254, ErrorMessage = FormErrors.EmailInvalid)]
    string? Email,
    // Optional; the values mirror the service slugs in frontend/app/content/services.ts.
    [AllowedValues(
        null,
        "",
        "grundpflege",
        "behandlungspflege",
        "hauswirtschaft",
        "betreuung-und-entlastung",
        "verhinderungspflege",
        "pflegeberatung",
        "sonstiges",
        ErrorMessage = FormErrors.TopicInvalid)]
    string? Topic,
    [Required(ErrorMessage = FormErrors.MessageRequired)]
    [MaxLength(2000, ErrorMessage = FormErrors.MessageTooLong)]
    string? Message,
    [Range(typeof(bool), "true", "true", ErrorMessage = FormErrors.ConsentRequired)]
    bool Consent,
    // The language of the page the form was sent from, so the office knows how to reply.
    [AllowedValues(null, "", "de", "en", "nl", "tr", "ru", "ar", ErrorMessage = FormErrors.LanguageInvalid)]
    string? Language,
    string? FormToken,
    string? Website) : IFormSubmission, IValidatableObject
{
    public IEnumerable<ValidationResult> Validate(ValidationContext validationContext)
    {
        if (string.IsNullOrWhiteSpace(Phone) && string.IsNullOrWhiteSpace(Email))
        {
            yield return new ValidationResult(FormErrors.PhoneOrEmailRequired, [nameof(Phone)]);
        }
    }
}
