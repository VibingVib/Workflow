using Microsoft.AspNetCore.Mvc;

namespace HRMS.API.Controllers;

[ApiController]
[Route("api/hrms")]
public class HrmsDemoController : ControllerBase
{
    private static readonly string[] Roles = ["Employee", "Manager", "HR", "Admin"];

    private static readonly HrmsModule[] Modules =
    [
        new("Onboarding", ["Employee", "HR", "Manager"], 6, "Guided pre-joining, day-1, week-1, and 90-day journey."),
        new("Attendance", Roles, 5, "Selfie, location/IP verification, shifts, overtime, and exceptions."),
        new("Leave", Roles, 4, "Balances, request validation, and multi-level approvals."),
        new("Payroll", Roles, 3, "IN/US payslips, statutory deductions, documents, and compliance."),
        new("Documents", ["Employee", "Manager", "HR", "Admin"], 3, "Document repository with verification and expiry tracking."),
        new("Expenses", Roles, 3, "Receipt upload, mileage, policy validation, approval, and payment tracking."),
        new("Performance", Roles, 3, "Goals, OKRs, key results, reviews, ratings, and feedback."),
        new("Contributions", Roles, 4, "Value contributions, approval flow, points, catalog, and leaderboard."),
        new("Training", Roles, 3, "Mandatory/optional learning, progress, content completion, and certificates."),
        new("Recruitment", ["HR", "Admin"], 4, "Job postings, candidates, details, interviews, and status changes."),
        new("Recognition", Roles, 2, "Peer recognition feed with likes, comments, and achievements."),
        new("Announcements", Roles, 3, "Targeted HR/Admin announcements with engagement and acknowledgments."),
        new("Team", ["Manager", "HR", "Admin"], 1, "Roster and reporting relationships for people managers."),
        new("Analytics", Roles, 2, "Self, team, and organization-level HR analytics."),
        new("HR Copilot", Roles, 2, "Context-aware HR assistant using view, role, and onboarding state.")
    ];

    [HttpGet("summary")]
    public ActionResult<HrmsSummary> GetSummary()
    {
        return Ok(new HrmsSummary(
            Product: "WorkFlow Global HRMS",
            Countries: ["India", "United States"],
            Roles: Roles,
            ModuleCount: Modules.Length,
            UserStoryCount: Modules.Sum(module => module.UserStories),
            CompletionMode: "Assessment demo with seeded data and PostgreSQL-ready boilerplate"));
    }

    [HttpGet("modules")]
    public ActionResult<IEnumerable<HrmsModule>> GetModules([FromQuery] string? role)
    {
        var modules = string.IsNullOrWhiteSpace(role)
            ? Modules
            : Modules.Where(module => module.Roles.Contains(role, StringComparer.OrdinalIgnoreCase)).ToArray();

        return Ok(modules);
    }

    [HttpPost("copilot")]
    public ActionResult<CopilotResponse> AskCopilot([FromBody] CopilotRequest request)
    {
        var answer = request.CurrentView.ToLowerInvariant() switch
        {
            "leave" => "Leave requests are validated against balance and routed to Manager, Reporting Manager, and HR.",
            "payroll" => "Payroll includes earnings, statutory deductions, employer contributions, tax documents, and country-specific compliance.",
            "onboarding" => request.IsOnboarding
                ? "New joiner onboarding is active. Prioritize pre-joining documents, tax details, welcome content, and first-week training."
                : "Onboarding is complete. The employee should land on the standard home dashboard.",
            "recruitment" => "HR/Admin users can view candidates, open details, schedule interviews, and move candidates through the pipeline.",
            _ => $"For {request.Role}, the {request.CurrentView} view should expose only role-relevant actions and approvals."
        };

        return Ok(new CopilotResponse(answer, request.Role, request.CurrentView, request.IsOnboarding));
    }
}

public record HrmsSummary(
    string Product,
    string[] Countries,
    string[] Roles,
    int ModuleCount,
    int UserStoryCount,
    string CompletionMode);

public record HrmsModule(string Name, string[] Roles, int UserStories, string Description);

public record CopilotRequest(string Role, string CurrentView, bool IsOnboarding, string Prompt);

public record CopilotResponse(string Answer, string Role, string CurrentView, bool IsOnboarding);
