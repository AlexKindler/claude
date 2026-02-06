// Canvas LMS API Integration
const CanvasAPI = (() => {
  let baseUrl = '';
  let token = '';

  function configure(url, apiToken) {
    // Normalize URL: remove trailing slash
    baseUrl = url.replace(/\/+$/, '');
    token = apiToken;
  }

  async function request(endpoint, params = {}) {
    const url = new URL(`${baseUrl}/api/v1${endpoint}`);
    Object.entries(params).forEach(([key, val]) => {
      if (Array.isArray(val)) {
        val.forEach(v => url.searchParams.append(key, v));
      } else {
        url.searchParams.set(key, val);
      }
    });

    const resp = await fetch(url.toString(), {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Accept': 'application/json'
      }
    });

    if (!resp.ok) {
      const errText = await resp.text().catch(() => '');
      throw new Error(`Canvas API error ${resp.status}: ${errText || resp.statusText}`);
    }

    return resp.json();
  }

  // Paginated request — follows Link headers to get all results
  async function requestAll(endpoint, params = {}) {
    params.per_page = params.per_page || '50';
    let allResults = [];
    let url = `${baseUrl}/api/v1${endpoint}?` + new URLSearchParams(params).toString();

    while (url) {
      const resp = await fetch(url, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Accept': 'application/json'
        }
      });

      if (!resp.ok) {
        const errText = await resp.text().catch(() => '');
        throw new Error(`Canvas API error ${resp.status}: ${errText || resp.statusText}`);
      }

      const data = await resp.json();
      allResults = allResults.concat(data);

      // Parse Link header for next page
      const linkHeader = resp.headers.get('Link');
      url = null;
      if (linkHeader) {
        const nextMatch = linkHeader.match(/<([^>]+)>;\s*rel="next"/);
        if (nextMatch) {
          url = nextMatch[1];
        }
      }
    }

    return allResults;
  }

  async function testConnection() {
    const courses = await request('/courses', {
      enrollment_state: 'active',
      per_page: '1'
    });
    return Array.isArray(courses);
  }

  async function getCourses() {
    return requestAll('/courses', {
      enrollment_state: 'active',
      'include[]': 'total_students'
    });
  }

  async function getCourseDetails(courseId) {
    return request(`/courses/${courseId}`, {
      'include[]': 'syllabus_body'
    });
  }

  async function getModules(courseId) {
    return requestAll(`/courses/${courseId}/modules`, {
      'include[]': 'items'
    });
  }

  async function getAssignments(courseId) {
    return requestAll(`/courses/${courseId}/assignments`);
  }

  async function getPages(courseId) {
    return requestAll(`/courses/${courseId}/pages`);
  }

  // Build a context string from course data for use in prompts
  async function buildCourseContext(courseId) {
    const parts = [];

    try {
      const details = await getCourseDetails(courseId);
      parts.push(`Course: ${details.name || 'Unknown'}`);
      if (details.syllabus_body) {
        // Strip HTML tags for plain text
        const div = document.createElement('div');
        div.innerHTML = details.syllabus_body;
        const syllabusText = div.textContent || div.innerText || '';
        if (syllabusText.trim()) {
          parts.push(`\nSyllabus:\n${syllabusText.trim().substring(0, 3000)}`);
        }
      }
    } catch (e) {
      console.warn('Could not fetch course details:', e);
    }

    try {
      const modules = await getModules(courseId);
      if (modules.length > 0) {
        parts.push('\nModules:');
        modules.forEach(mod => {
          parts.push(`- ${mod.name}`);
          if (mod.items && mod.items.length > 0) {
            mod.items.forEach(item => {
              parts.push(`  - ${item.title} (${item.type})`);
            });
          }
        });
      }
    } catch (e) {
      console.warn('Could not fetch modules:', e);
    }

    try {
      const assignments = await getAssignments(courseId);
      if (assignments.length > 0) {
        parts.push('\nAssignments:');
        assignments.forEach(a => {
          parts.push(`- ${a.name}${a.description ? ': ' + stripHtml(a.description).substring(0, 200) : ''}`);
        });
      }
    } catch (e) {
      console.warn('Could not fetch assignments:', e);
    }

    return parts.join('\n');
  }

  function stripHtml(html) {
    const div = document.createElement('div');
    div.innerHTML = html;
    return div.textContent || div.innerText || '';
  }

  function isConfigured() {
    return baseUrl.length > 0 && token.length > 0;
  }

  return {
    configure,
    testConnection,
    getCourses,
    getCourseDetails,
    getModules,
    getAssignments,
    getPages,
    buildCourseContext,
    isConfigured
  };
})();
