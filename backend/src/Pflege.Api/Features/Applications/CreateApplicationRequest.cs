using System.ComponentModel.DataAnnotations;
using Pflege.Api.Features.Forms;

namespace Pflege.Api.Features.Applications;

// A class with settable properties rather than a positional record: form binding treats every
// record constructor parameter as required and fails before validation can report its error codes.
public sealed class CreateApplicationRequest : IFormSubmission
{
    [Required(ErrorMessage = FormErrors.PositionRequired)]
    [RegularExpression(@"^[a-z0-9-]{1,80}$", ErrorMessage = FormErrors.PositionRequired)]
    public string? Position { get; set; }

    [Required(ErrorMessage = FormErrors.NameRequired)]
    [MaxLength(100, ErrorMessage = FormErrors.NameTooLong)]
    public string? Name { get; set; }

    [Required(ErrorMessage = FormErrors.PhoneRequired)]
    [RegularExpression(FormPatterns.Phone, ErrorMessage = FormErrors.PhoneInvalid)]
    public string? Phone { get; set; }

    [OptionalEmailAddress(ErrorMessage = FormErrors.EmailInvalid)]
    [MaxLength(254, ErrorMessage = FormErrors.EmailInvalid)]
    public string? Email { get; set; }

    [Required(ErrorMessage = FormErrors.QualificationRequired)]
    [AllowedValues("pflegefachkraft", "pflegehilfskraft", "hauswirtschaft-betreuung", "ausbildung", "andere", ErrorMessage = FormErrors.QualificationRequired)]
    public string? Qualification { get; set; }

    [MaxLength(1000, ErrorMessage = FormErrors.MessageTooLong)]
    public string? Message { get; set; }

    [Range(typeof(bool), "true", "true", ErrorMessage = FormErrors.ConsentRequired)]
    public bool Consent { get; set; }

    /// <summary>The language of the page the form was sent from, so the office knows how to reply.</summary>
    [AllowedValues(null, "", "de", "en", "nl", "tr", "ru", "ar", ErrorMessage = FormErrors.LanguageInvalid)]
    public string? Language { get; set; }

    public string? FormToken { get; set; }

    public string? Website { get; set; }
}
