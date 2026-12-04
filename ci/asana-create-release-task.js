/* eslint-disable camelcase */
const timersPromises = require('node:timers/promises');
const Asana = require('asana');
const MarkdownIt = require('markdown-it');
const { getLink, wrapInLi } = require('./release-utils.js');
const md = new MarkdownIt();

const ASANA_ACCESS_TOKEN = process.env.ASANA_ACCESS_TOKEN;
const version = process.env.TAG;
const releaseUrl = process.env.RELEASE_URL || 'https://example.com/';
const releaseNotesRaw = process.env.RELEASE_NOTES || '<EMPTY RELEASE NOTES>';
const releaseNotes = md.render(releaseNotesRaw);

const templateTaskGid = '1206774921409831';
const autoconsentProjectGid = '1201844467387842';
const releaseSectionGid = '1202253736774466';
const scheduledForReleaseSectionGid = '1207140808076253';
// "Autoconsent release task" in the CPM project: the CPM release follow-ups
// read it to tell when a fix has reached browsers.
const releaseTaskFieldGid = '1219539452291138';
// Asana rejects html_notes over 65,400 bytes. Stay below that, with room for
// the config PR link that asana-update-tasks.js adds later.
const maxNotesBytes = 60000;

let asana;

const setupAsana = () => {
    asana = Asana.Client.create({
        defaultHeaders: {
            'Asana-Enable': 'new_project_templates,new_user_task_lists,new_goal_memberships',
        },
    }).useAccessToken(ASANA_ACCESS_TOKEN);
};

const duplicateTemplateTask = (templateTaskGid) => {
    const duplicateOption = {
        include: ['notes', 'assignee', 'projects'],
        name: `Autoconsent release ${version}`,
        opt_fields: 'html_notes',
    };

    return asana.tasks.duplicateTask(templateTaskGid, duplicateOption);
};

const waitForJobSuccess = async (job_gid) => {
    const interval = 1000;
    const maxAttempts = 20;

    // eslint-disable-next-line no-async-promise-executor -- legacy code
    return new Promise(async (resolve, reject) => {
        const innerFn = async function (job_gid, attempts) {
            console.error(`Waiting for job ${job_gid} to complete...`);
            const { status } = await asana.jobs.getJob(job_gid);
            console.error(`Job ${job_gid} status: ${status}`);
            if (status === 'succeeded') {
                return resolve(status);
            }
            attempts += 1;

            if (attempts > maxAttempts) {
                const errMsg = `The job ${job_gid} took too long to execute`;
                console.error(errMsg);
                return reject(new Error(errMsg));
            }

            console.error(`Retrying in ${interval}ms...`);
            await timersPromises.setTimeout(interval);
            console.error(`Attempt ${attempts}`);
            return await innerFn(job_gid, attempts);
        };
        return await innerFn(job_gid, 1);
    });
};

const byteLength = (str) => Buffer.byteLength(str, 'utf8');

/**
 * Fetches the incomplete tasks in the "Scheduled for Release" section.
 *
 * @returns {Promise<{gid: string, permalink_url: string}[]>}
 */
const getScheduledTasks = async () => {
    // The response is paginated (50 per page by default), so follow every
    // page. Reading only `.data` left the rest for the next release.
    const firstPage = await asana.tasks.getTasksForSection(scheduledForReleaseSectionGid, {
        opt_fields: 'name,permalink_url,completed',
        completed_since: 'now', // Fetch only incomplete tasks
        limit: 100,
    });
    return (await firstPage.fetch()) || [];
};

/**
 * Marks the tasks as completed and records the release task on each.
 *
 * @param {{gid: string}[]} tasks
 * @param {string} releaseTaskGid
 */
const markTasksReleased = async (tasks, releaseTaskGid) => {
    for (const task of tasks) {
        await asana.tasks.updateTask(task.gid, {
            completed: true,
            custom_fields: { [releaseTaskFieldGid]: releaseTaskGid },
        });
    }
};

/**
 * Estimates how large a task link gets once Asana stores it. Asana rewrites
 * each link to a task with the full URL, the task name and data-asana-*
 * attributes: about 225 bytes plus the name, twice the link we send.
 *
 * @param {{name?: string}} task
 * @returns {number}
 */
const storedTaskLinkBytes = (task) => 230 + byteLength(task.name || '');

/**
 * Generates an HTML list of the tasks included in the release. When the list
 * would exceed maxBytes once stored, it keeps as many tasks as fit and counts
 * the rest.
 *
 * @param {{name?: string, permalink_url: string}[]} tasks
 * @param {number} [maxBytes]
 * @returns {{html: string, storedBytes: number}} the list, and its estimated size once stored
 */
const formatTaskList = (tasks, maxBytes = Infinity) => {
    if (tasks.length === 0) {
        return { html: '', storedBytes: 0 };
    }
    const head = '<strong>Tasks included in this release:</strong>\n<ul>\n';
    const tail = '</ul>';
    const items = tasks.map((task) => wrapInLi(getLink(task.permalink_url)) + '\n');
    const fullSize = tasks.reduce((size, task) => size + storedTaskLinkBytes(task), byteLength(head + tail));
    if (fullSize <= maxBytes) {
        return { html: head + items.join('') + tail, storedBytes: fullSize };
    }

    const moreItem = (count) => wrapInLi(`... and ${count} more tasks (their "Autoconsent release task" field links here)`) + '\n';
    let size = byteLength(head + tail + moreItem(tasks.length));
    let kept = 0;
    while (kept < tasks.length && size + storedTaskLinkBytes(tasks[kept]) <= maxBytes) {
        size += storedTaskLinkBytes(tasks[kept]);
        kept++;
    }
    return { html: head + items.slice(0, kept).join('') + moreItem(tasks.length - kept) + tail, storedBytes: size };
};

/**
 * Fills the template task's placeholders.
 *
 * @param {string} template
 * @param {string} notesHtml
 * @returns {string}
 */
const fillTemplate = (template, notesHtml) =>
    template
        // Replacer functions, so that "$" in the notes is not read as a replacement pattern
        .replace('[[version]]', () => version)
        .replace('[[release_url]]', () => getLink(releaseUrl, 'Autoconsent Release'))
        .replace('[[notes]]', () => notesHtml)
        .replace(/<\/?p>/gi, '\n')
        // Asana supports only h1 and h2
        .replace(/<(h3|h4)>/gi, '<h2>')
        .replace(/<\/(h3|h4)>/gi, '</h2>');

/**
 * Builds the release task notes: the included tasks and the release notes.
 * When they are too large for Asana, the release notes are replaced with a
 * link to the GitHub release, and the task list is shortened if needed.
 *
 * @param {string} template
 * @param {{name?: string, permalink_url: string}[]} tasks
 * @returns {string}
 */
const buildNotes = (template, tasks) => {
    const taskList = formatTaskList(tasks);
    const fullNotes = fillTemplate(template, [taskList.html, releaseNotes].filter(Boolean).join('\n\n'));
    const fullNotesStoredBytes = byteLength(fullNotes) - byteLength(taskList.html) + taskList.storedBytes;
    if (fullNotesStoredBytes <= maxNotesBytes) {
        return fullNotes;
    }
    console.error(`Notes are too large for Asana (about ${fullNotesStoredBytes} bytes), linking the release notes instead`);

    const releaseNotesLink = `<strong>Release notes:</strong> too long for Asana, see the ${getLink(releaseUrl, 'GitHub release')}.`;
    const taskListBudget = maxNotesBytes - byteLength(fillTemplate(template, '\n\n' + releaseNotesLink));
    return fillTemplate(template, [formatTaskList(tasks, taskListBudget).html, releaseNotesLink].filter(Boolean).join('\n\n'));
};

const asanaCreateTasks = async () => {
    setupAsana();

    // Duplicating template task...
    const { new_task, gid: duplicateTaskJobGid } = await duplicateTemplateTask(templateTaskGid);

    const { html_notes: notes } = await asana.tasks.getTask(new_task.gid, { opt_fields: 'html_notes' });

    const scheduledTasks = await getScheduledTasks();
    const updatedNotes = buildNotes(notes, scheduledTasks);

    // Updating task and moving to Release section...
    console.error('Updated notes for task', new_task.gid);

    // set due date 6 days from now
    const dueDate = new Date();
    dueDate.setDate(dueDate.getDate() + 6);
    const dueDateString = dueDate.toISOString().split('T')[0];

    await asana.tasks.updateTask(new_task.gid, { html_notes: updatedNotes, due_on: dueDateString });
    console.error('Task updated:', new_task.gid);

    await asana.tasks.addProjectForTask(new_task.gid, {
        project: autoconsentProjectGid,
        section: releaseSectionGid,
    });
    console.error('Task added to project', autoconsentProjectGid);

    // The duplicateTask job returns when the task itself has been duplicated, ignoring the subtasks.
    // We want to wait that the job completes so that we can fetch all the subtasks correctly.
    const duplicateTaskResult = await waitForJobSuccess(duplicateTaskJobGid);
    console.error('duplicateTaskResult:', duplicateTaskResult);

    const finalNotes = updatedNotes.replace('<li>[[extra_content]]</li>', version);

    console.error('Final notes updated for task', new_task.gid);
    await asana.tasks.updateTask(new_task.gid, { html_notes: finalNotes });
    console.error('Final task update complete:', new_task.gid);

    // Only now that the release task is complete: if anything above fails,
    // the scheduled tasks stay in place for the next release.
    await markTasksReleased(scheduledTasks, new_task.gid);
    console.error(`Marked ${scheduledTasks.length} scheduled tasks as released`);

    return { stdout: new_task.gid };
};

if (require.main === module) {
    asanaCreateTasks()
        .then((result) => {
            // this log is for visibility in Github web interface
            console.error('stage result:', result.stdout);
            // The log is needed to read the value from the bash context
            console.log(result.stdout);
        })
        .catch((e) => {
            console.error('Failed to create asana tasks:');
            // The Asana API returns errors in e.value.errors. If that's undefined log whatever else we got
            console.error(e.value?.errors || e);
            process.exit(1);
        });
}

module.exports = { asanaCreateTasks, buildNotes };
