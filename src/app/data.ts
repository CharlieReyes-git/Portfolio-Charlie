export interface Language { name: string; color: string; group: string; usedFor: string; code: string; }
export interface Skill { name: string; category: string; note: string; }
export interface Job { title: string; meta: string; bullets: string[]; }

export const LANGUAGES: Language[] = [
  { name: 'C#', color: '#a78bfa', group: 'Daily at work',
    usedFor: "Backend features on an ASP.NET Core Web API with a Clean Architecture template, plus Blazor front ends at Sophie's.",
    code: String.raw`app.MapGet("/users/{id}", async (int id, AppDb db) =>
    await db.Users.FindAsync(id) is { } user
        ? Results.Ok(user)
        : Results.NotFound());` },
  { name: 'TypeScript', color: '#60a5fa', group: 'Daily at work',
    usedFor: "Angular front ends at both companies, including the official website I built at Sophie's.",
    code: String.raw`@Injectable({ providedIn: 'root' })
export class ReportService {
  constructor(private http: HttpClient) {}

  getReports(): Observable<Report[]> {
    return this.http.get<Report[]>('/api/reports');
  }
}` },
  { name: 'SQL', color: '#2dd4bf', group: 'Daily at work',
    usedFor: 'Data warehouse work and data manipulation for internal systems.',
    code: String.raw`SELECT branch, SUM(amount) AS total
FROM transactions
WHERE posted_on >= '2026-01-01'
GROUP BY branch
ORDER BY total DESC;` },
  { name: 'Python', color: '#facc15', group: 'Daily at work',
    usedFor: 'IPython scripts that generate reports in advance.',
    code: String.raw`from collections import defaultdict

def totals_by_branch(rows):
    totals = defaultdict(float)
    for row in rows:
        totals[row["branch"]] += row["amount"]
    return dict(totals)` },
  { name: 'JavaScript', color: '#fbbf24', group: 'Also in my toolkit',
    usedFor: 'The base under my Angular and WordPress front-end work.',
    code: String.raw`function debounce(fn, wait = 300) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), wait);
  };
}` },
  { name: 'PHP', color: '#818cf8', group: 'Also in my toolkit',
    usedFor: 'Web projects and WordPress work.',
    code: String.raw`$stmt = $pdo->prepare('SELECT * FROM users WHERE id = ?');
$stmt->execute([$id]);
$user = $stmt->fetch(PDO::FETCH_ASSOC);` },
  { name: 'Java', color: '#fb923c', group: 'Also in my toolkit',
    usedFor: 'Learned during my Computer Engineering degree.',
    code: String.raw`static int sum(List<Integer> values) {
    return values.stream()
                 .mapToInt(Integer::intValue)
                 .sum();
}` },
  { name: 'C++', color: '#38bdf8', group: 'Also in my toolkit',
    usedFor: 'Learned during my Computer Engineering degree.',
    code: String.raw`std::vector<int> v{3, 1, 2};
std::sort(v.begin(), v.end());
for (int x : v) std::cout << x << "\n";` },
  { name: 'HTML', color: '#f87171', group: 'Front-end foundations',
    usedFor: 'Markup for Angular templates, WordPress pages and Blazor components, written to be accessible.',
    code: String.raw`<form action="/subscribe" method="post">
  <label for="email">Email</label>
  <input id="email" name="email" type="email" required>
  <button type="submit">Subscribe</button>
</form>` },
  { name: 'CSS', color: '#e879f9', group: 'Front-end foundations',
    usedFor: 'Responsive layouts with Bootstrap, Material UI and custom styles.',
    code: String.raw`.card-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 16px;
}` },
];

export const SKILL_FILTERS = ['All', 'Front-end', 'Back-end', 'Data', 'Security', 'Tools'];

export const SKILLS: Skill[] = [
  { name: 'Angular', category: 'Front-end', note: 'Daily at work' },
  { name: 'Blazor', category: 'Front-end', note: "Sophie's" },
  { name: 'Material UI', category: 'Front-end', note: 'Angular projects' },
  { name: 'Bootstrap', category: 'Front-end', note: 'Web projects' },
  { name: 'WordPress', category: 'Front-end', note: 'CMS and native' },
  { name: 'ASP.NET Core Web API', category: 'Back-end', note: 'Clean Architecture' },
  { name: 'REST APIs', category: 'Back-end', note: 'Tested with Swagger' },
  { name: 'Swagger', category: 'Back-end', note: 'API testing' },
  { name: 'SQL', category: 'Data', note: 'Data manipulation' },
  { name: 'Data warehouse', category: 'Data', note: 'Main focus now' },
  { name: 'Data synchronization', category: 'Data', note: 'Internal systems' },
  { name: 'Report generation', category: 'Data', note: 'Python (IPython)' },
  { name: 'Identity management', category: 'Security', note: 'Current project' },
  { name: 'OWASP CSP headers', category: 'Security', note: "Sophie's" },
  { name: 'Input validation', category: 'Security', note: 'Secure coding' },
  { name: 'OWASP ZAP', category: 'Security', note: 'Security testing' },
  { name: 'Git and GitHub', category: 'Tools', note: 'Pull requests, code reviews' },
  { name: 'Visual Studio 2022', category: 'Tools', note: 'Daily at work' },
  { name: 'VS Code', category: 'Tools', note: 'Daily at work' },
  { name: 'AI coding tools', category: 'Tools', note: 'Daily at work' },
];

export const JOBS: Job[] = [
  { title: 'Associate Software Engineer',
    meta: 'Sorosoro Ibaba Development Cooperative, MIS Department. Remote. October 2025 to present',
    bullets: [
      'Internal systems with a main focus on the data warehouse, data synchronization and SQL.',
      'Identity Management project, front end and backend.',
      'C# Web API backend, Angular front end, Swagger testing.',
      'Python scripts that generate reports in advance.',
    ] },
  { title: 'Secure Front-End Developer',
    meta: "Sophie's Information Technology Inc., Lipa City. January to September 2025. Started as an intern.",
    bullets: [
      'Secure front ends with Angular, Material UI, Blazor and WordPress.',
      "Built the company's official website.",
      'OWASP practices: CSP headers, input validation, ZAP testing.',
    ] },
];
