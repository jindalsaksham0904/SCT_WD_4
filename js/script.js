document.addEventListener('DOMContentLoaded', () => {
    // State
    let tasks = JSON.parse(localStorage.getItem('plannerTasks')) || [];
    
    // DOM Elements
    const form = document.getElementById('add-task-form');
    const taskTextInput = document.getElementById('new-task-text');
    const toggleDatetimeBtn = document.getElementById('toggle-datetime-btn');
    const datetimeInputs = document.getElementById('datetime-inputs');
    const dateInput = document.getElementById('new-task-date');
    const timeInput = document.getElementById('new-task-time');
    const plannerContainer = document.getElementById('planner-container');
    const announcer = document.getElementById('announcer');

    // UI State
    let isDatetimeOpen = false;

    // --- Artisan Journal Foil Tracking ---
    document.addEventListener('mousemove', (e) => {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        const x = e.clientX / window.innerWidth;
        const y = e.clientY / window.innerHeight;
        // Map mouse position to an angle (45deg to 135deg roughly)
        const angle = 45 + (x * 45) + (y * 45); 
        document.documentElement.style.setProperty('--foil-angle', `${angle}deg`);
        // Update all headers (in case they don't inherit from root, but setting on documentElement is cleaner and inherited)
    });

    // --- Web Audio API Synthesis ---
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    let audioCtx;

    const getAudioCtx = () => {
        if (!audioCtx) audioCtx = new AudioContext();
        if (audioCtx.state === 'suspended') audioCtx.resume();
        return audioCtx;
    };

    const playScratch = () => {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        try {
            const ctx = getAudioCtx();
            const duration = 0.25;
            
            const osc = ctx.createOscillator();
            osc.type = 'sawtooth';
            osc.frequency.setValueAtTime(100, ctx.currentTime);
            osc.frequency.exponentialRampToValueAtTime(150, ctx.currentTime + duration);

            const filter = ctx.createBiquadFilter();
            filter.type = 'highpass';
            filter.frequency.value = 1000;

            const gain = ctx.createGain();
            gain.gain.setValueAtTime(0, ctx.currentTime);
            gain.gain.linearRampToValueAtTime(0.05, ctx.currentTime + 0.05);
            gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + duration);

            osc.connect(filter);
            filter.connect(gain);
            gain.connect(ctx.destination);

            osc.start(ctx.currentTime);
            osc.stop(ctx.currentTime + duration);
        } catch (e) { console.warn('Audio play failed', e); }
    };

    const playRustle = () => {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        try {
            const ctx = getAudioCtx();
            const duration = 0.15;
            const bufferSize = ctx.sampleRate * duration; 
            const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
            const data = buffer.getChannelData(0);
            
            for (let i = 0; i < bufferSize; i++) {
                data[i] = Math.random() * 2 - 1;
            }
            
            const noiseSource = ctx.createBufferSource();
            noiseSource.buffer = buffer;
            
            const filter = ctx.createBiquadFilter();
            filter.type = 'lowpass';
            filter.frequency.value = 2000;
            
            const gain = ctx.createGain();
            gain.gain.setValueAtTime(0, ctx.currentTime);
            gain.gain.linearRampToValueAtTime(0.03, ctx.currentTime + 0.02);
            gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);

            noiseSource.connect(filter);
            filter.connect(gain);
            gain.connect(ctx.destination);
            
            noiseSource.start(ctx.currentTime);
        } catch (e) { console.warn('Audio play failed', e); }
    };

    const playClink = () => {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        try {
            const ctx = getAudioCtx();
            const duration = 0.1;
            const osc = ctx.createOscillator();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(2000, ctx.currentTime);
            osc.frequency.exponentialRampToValueAtTime(4000, ctx.currentTime + duration);

            const gain = ctx.createGain();
            gain.gain.setValueAtTime(0, ctx.currentTime);
            gain.gain.linearRampToValueAtTime(0.1, ctx.currentTime + 0.01);
            gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + duration);

            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start(ctx.currentTime);
            osc.stop(ctx.currentTime + duration);
        } catch (e) {}
    };

    const playClick = () => {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        try {
            const ctx = getAudioCtx();
            const duration = 0.05;
            const osc = ctx.createOscillator();
            osc.type = 'square';
            osc.frequency.setValueAtTime(400, ctx.currentTime);
            osc.frequency.exponentialRampToValueAtTime(100, ctx.currentTime + duration);

            const gain = ctx.createGain();
            gain.gain.setValueAtTime(0, ctx.currentTime);
            gain.gain.linearRampToValueAtTime(0.1, ctx.currentTime + 0.01);
            gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + duration);

            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start(ctx.currentTime);
            osc.stop(ctx.currentTime + duration);
        } catch (e) {}
    };

    const playKachunk = () => {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        try {
            const ctx = getAudioCtx();
            const duration = 0.15;
            const osc = ctx.createOscillator();
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(150, ctx.currentTime);
            osc.frequency.exponentialRampToValueAtTime(50, ctx.currentTime + 0.05);
            osc.frequency.setValueAtTime(150, ctx.currentTime + 0.08);
            osc.frequency.exponentialRampToValueAtTime(50, ctx.currentTime + duration);

            const gain = ctx.createGain();
            gain.gain.setValueAtTime(0, ctx.currentTime);
            gain.gain.linearRampToValueAtTime(0.2, ctx.currentTime + 0.02);
            gain.gain.exponentialRampToValueAtTime(0.05, ctx.currentTime + 0.06);
            gain.gain.linearRampToValueAtTime(0.2, ctx.currentTime + 0.09);
            gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + duration);

            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start(ctx.currentTime);
            osc.stop(ctx.currentTime + duration);
        } catch (e) {}
    };

    // Save to localStorage
    const saveTasks = () => {
        localStorage.setItem('plannerTasks', JSON.stringify(tasks));
    };

    // Announce to screen reader
    const announce = (message) => {
        announcer.textContent = message;
        // Clear after a bit so repeated identical messages are read
        setTimeout(() => { announcer.textContent = ''; }, 1000);
    };

    // Format Date header
    const formatDateHeader = (dateString) => {
        const [year, month, day] = dateString.split('-');
        const date = new Date(year, month - 1, day);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const tomorrow = new Date(today);
        tomorrow.setDate(tomorrow.getDate() + 1);

        const isSameDate = (d1, d2) => 
            d1.getFullYear() === d2.getFullYear() &&
            d1.getMonth() === d2.getMonth() &&
            d1.getDate() === d2.getDate();

        if (isSameDate(date, today)) return 'Today';
        if (isSameDate(date, tomorrow)) return 'Tomorrow';
        
        return date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
    };

    // Format time chip
    const formatTime = (timeString) => {
        if (!timeString) return null;
        const [hours, minutes] = timeString.split(':');
        const date = new Date();
        date.setHours(parseInt(hours, 10));
        date.setMinutes(parseInt(minutes, 10));
        return date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
    };

    // Parse date and time into a comparable number (timestamp)
    const getTaskTimestamp = (dateStr, timeStr) => {
        if (!dateStr) return Number.MAX_SAFE_INTEGER;
        const [year, month, day] = dateStr.split('-');
        let [hours, minutes] = [23, 59];
        if (timeStr) {
            [hours, minutes] = timeStr.split(':');
        }
        const dt = new Date(year, month - 1, day, hours, minutes, 59);
        return dt.getTime();
    };

    const isOverdue = (task) => {
        if (task.completed || !task.date) return false;
        const now = new Date().getTime();
        return getTaskTimestamp(task.date, task.time) < now;
    };

    // Grouping Logic
    const groupTasks = () => {
        const groups = {
            'Overdue': [],
            'Today': [],
            'Tomorrow': [],
            'Future': {},
            'No Date': []
        };

        const today = new Date();
        const tomorrow = new Date(today);
        tomorrow.setDate(tomorrow.getDate() + 1);

        // YYYY-MM-DD local format properly handled
        const getLocalISOString = (d) => {
            const offset = d.getTimezoneOffset() * 60000;
            const localISOTime = (new Date(d.getTime() - offset)).toISOString().slice(0, 10);
            return localISOTime;
        };

        const todayStr = getLocalISOString(today);
        const tomorrowStr = getLocalISOString(tomorrow);

        tasks.forEach(task => {
            if (isOverdue(task)) {
                groups['Overdue'].push(task);
            } else if (!task.date) {
                groups['No Date'].push(task);
            } else if (task.date === todayStr) {
                groups['Today'].push(task);
            } else if (task.date === tomorrowStr) {
                groups['Tomorrow'].push(task);
            } else {
                if (!groups['Future'][task.date]) {
                    groups['Future'][task.date] = [];
                }
                groups['Future'][task.date].push(task);
            }
        });

        return groups;
    };

    // Sort tasks within a group
    const sortGroup = (groupTasks) => {
        return groupTasks.sort((a, b) => {
            if (a.completed !== b.completed) {
                return a.completed ? 1 : -1;
            }
            if (a.completed) {
                // If both completed, keep original relative order (could use createdAt)
                return a.createdAt - b.createdAt;
            }
            // Both incomplete, sort by time ascending
            const timeA = a.time ? a.time : '24:00';
            const timeB = b.time ? b.time : '24:00';
            return timeA.localeCompare(timeB);
        });
    };

    // Render entire planner
    const render = (animateNewTaskId = null) => {
        plannerContainer.innerHTML = '';
        
        if (tasks.length === 0) {
            plannerContainer.innerHTML = `
                <div class="empty-planner">
                    <p>It's quiet in here.</p>
                    <p>Add a task to start your planner.</p>
                </div>
            `;
            return;
        }

        const groups = groupTasks();
        const renderOrder = [];

        if (groups['Overdue'].length > 0) renderOrder.push({ id: 'Overdue', title: 'Overdue', tasks: groups['Overdue'] });
        if (groups['Today'].length > 0) renderOrder.push({ id: 'Today', title: 'Today', tasks: groups['Today'] });
        if (groups['Tomorrow'].length > 0) renderOrder.push({ id: 'Tomorrow', title: 'Tomorrow', tasks: groups['Tomorrow'] });
        
        const futureDates = Object.keys(groups['Future']).sort();
        futureDates.forEach(date => {
            renderOrder.push({ id: date, title: formatDateHeader(date), tasks: groups['Future'][date] });
        });

        if (groups['No Date'].length > 0) renderOrder.push({ id: 'No Date', title: 'No Date', tasks: groups['No Date'] });

        renderOrder.forEach(group => {
            const sortedTasks = sortGroup(group.tasks);
            const section = document.createElement('section');
            section.className = 'date-group';
            
            const header = document.createElement('h2');
            header.className = 'date-group-header';
            header.textContent = group.title;
            section.appendChild(header);

            const ul = document.createElement('ul');
            ul.className = 'task-list';

            let hasIncomplete = false;

            sortedTasks.forEach(task => {
                if (!task.completed) hasIncomplete = true;
                const li = createTaskElement(task, group.id);
                
                // Respect prefers-reduced-motion for add animation
                const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
                
                if (task.id === animateNewTaskId && !prefersReducedMotion) {
                    li.classList.add('adding');
                    // Trigger reflow
                    void li.offsetWidth;
                    setTimeout(() => {
                        li.classList.remove('adding');
                    }, 10);
                }
                ul.appendChild(li);
            });

            section.appendChild(ul);

            if (!hasIncomplete && sortedTasks.length > 0) {
                const quietLine = document.createElement('div');
                quietLine.className = 'quiet-line';
                quietLine.textContent = group.id === 'Today' ? 'All done for today.' : 'All done.';
                section.appendChild(quietLine);
            }

            plannerContainer.appendChild(section);
        });
    };

    // Create a task DOM element
    const createTaskElement = (task, groupId) => {
        const li = document.createElement('li');
        li.className = `task-item ${task.completed ? 'completed' : ''}`;
        li.dataset.id = task.id;

        const isTaskOverdue = groupId === 'Overdue' && !task.completed;
        const timeDisplay = formatTime(task.time);

        // SVG Checkmark and Strikethrough from templates
        li.innerHTML = `
            <div class="checkbox-wrapper">
                <input type="checkbox" aria-label="Mark task completed" ${task.completed ? 'checked' : ''}>
                <span class="custom-checkbox"></span>
                <svg class="check-svg" viewBox="0 0 24 24">
                    <use href="#check-path" class="check-path"></use>
                </svg>
            </div>
            <div class="task-content">
                <span class="task-text" tabindex="0" role="button" aria-label="Edit task text: ${escapeHTML(task.text)}">${escapeHTML(task.text)}</span>
                <svg class="strikethrough-svg" preserveAspectRatio="none" viewBox="0 0 150 10">
                    <use href="#strike-path" class="strike-path"></use>
                </svg>
                <div class="task-meta">
                    ${isTaskOverdue ? '<span class="flag-dot" aria-label="Overdue"></span>' : ''}
                    <span class="time-chip" tabindex="0" role="button" aria-label="Edit task date and time">${timeDisplay || (task.date ? formatDateHeader(task.date) : 'No date')}</span>
                </div>
            </div>
            <button class="delete-btn" aria-label="Delete task: ${escapeHTML(task.text)}">&times;</button>
        `;

        // Event Listeners for this task
        const checkbox = li.querySelector('input[type="checkbox"]');
        checkbox.addEventListener('change', (e) => {
            task.completed = e.target.checked;
            saveTasks();
            announce(task.completed ? 'Task completed' : 'Task uncompleted');
            
            if (task.completed) {
                li.classList.add('completed');
                playScratch(); // Artisan Journal: pencil scratch
                
                const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
                if (!prefersReducedMotion) {
                    setTimeout(() => {
                        render();
                        playRustle(); // Re-sorting drop rustle
                    }, 400); // Wait for strikethrough animation
                } else {
                    render();
                }
            } else {
                li.classList.remove('completed');
                render(); // Re-render immediately for uncheck
            }
        });

        const deleteBtn = li.querySelector('.delete-btn');
        deleteBtn.addEventListener('click', () => {
            tasks = tasks.filter(t => t.id !== task.id);
            saveTasks();
            announce('Task deleted');
            render();
        });

        // Inline Text Edit
        const taskTextEl = li.querySelector('.task-text');
        taskTextEl.addEventListener('click', () => startTextEdit(li, task, taskTextEl));
        taskTextEl.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                startTextEdit(li, task, taskTextEl);
            }
        });

        // Inline Meta (Date/Time) Edit
        const timeChip = li.querySelector('.time-chip');
        timeChip.addEventListener('click', () => startMetaEdit(li, task, timeChip));
        timeChip.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                startMetaEdit(li, task, timeChip);
            }
        });

        return li;
    };

    const escapeHTML = (str) => {
        const div = document.createElement('div');
        div.textContent = str;
        return div.innerHTML;
    };

    const startTextEdit = (li, task, textEl) => {
        const input = document.createElement('input');
        input.type = 'text';
        input.className = 'inline-edit-input';
        input.value = task.text;
        input.setAttribute('aria-label', 'Edit task text');
        
        textEl.replaceWith(input);
        input.focus();
        
        // Schedule select to ensure it happens after focus
        setTimeout(() => input.select(), 0);

        const save = () => {
            const newVal = input.value.trim();
            if (newVal && newVal !== task.text) {
                task.text = newVal;
                saveTasks();
            }
            render();
        };

        input.addEventListener('blur', save);
        input.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                input.blur(); // Triggers save
            } else if (e.key === 'Escape') {
                input.value = task.text; // Revert
                input.blur(); // Triggers save with old value -> no change
            }
        });
    };

    const startMetaEdit = (li, task, metaEl) => {
        const container = document.createElement('div');
        container.className = 'inline-meta-edit';
        
        const dInput = document.createElement('input');
        dInput.type = 'date';
        dInput.value = task.date || '';
        dInput.setAttribute('aria-label', 'Task date');
        
        const tInput = document.createElement('input');
        tInput.type = 'time';
        tInput.value = task.time || '';
        tInput.setAttribute('aria-label', 'Task time');

        container.appendChild(dInput);
        container.appendChild(tInput);
        
        metaEl.replaceWith(container);
        dInput.focus();

        const save = () => {
            // Need to check if focus moved outside both inputs
            setTimeout(() => {
                if (document.activeElement !== dInput && document.activeElement !== tInput) {
                    const newDate = dInput.value;
                    const newTime = tInput.value;
                    
                    if (newDate !== task.date || newTime !== task.time) {
                        task.date = newDate || null;
                        task.time = newTime || null;
                        saveTasks();
                    }
                    render();
                }
            }, 10);
        };

        dInput.addEventListener('blur', save);
        tInput.addEventListener('blur', save);
        
        const handleKey = (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                document.activeElement.blur(); // Trigger blur on current focused element
            } else if (e.key === 'Escape') {
                dInput.value = task.date || '';
                tInput.value = task.time || '';
                document.activeElement.blur(); // Will revert on render because values match original
            }
        };

        dInput.addEventListener('keydown', handleKey);
        tInput.addEventListener('keydown', handleKey);
    };

    // Toggle Add Bar Datetime Inputs
    toggleDatetimeBtn.addEventListener('click', () => {
        isDatetimeOpen = !isDatetimeOpen;
        toggleDatetimeBtn.setAttribute('aria-expanded', isDatetimeOpen);
        if (isDatetimeOpen) {
            datetimeInputs.classList.add('open');
            datetimeInputs.setAttribute('aria-hidden', 'false');
            // Give time for transition before focusing
            setTimeout(() => dateInput.focus(), 200); 
        } else {
            datetimeInputs.classList.remove('open');
            datetimeInputs.setAttribute('aria-hidden', 'true');
            dateInput.value = '';
            timeInput.value = '';
        }
    });

    // Add Task
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const text = taskTextInput.value.trim();
        if (!text) return;

        const date = isDatetimeOpen ? (dateInput.value || null) : null;
        const time = isDatetimeOpen ? (timeInput.value || null) : null;

        const newTask = {
            id: Date.now().toString(),
            text,
            date,
            time,
            completed: false,
            createdAt: Date.now()
        };

        tasks.push(newTask);
        saveTasks();
        announce('Task added');
        
        // Artisan Journal: paper rustle
        playRustle();
        
        // Reset form
        taskTextInput.value = '';
        if (isDatetimeOpen) {
            dateInput.value = '';
            timeInput.value = '';
            // keep it open per brief? "collapsed by default", keeping it open after toggled is nice
        }
        taskTextInput.focus();

        render(newTask.id);
    });

    // --- Living Desk Interactions ---
    const isReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Pull Chain (Lighting)
    const pullChain = document.getElementById('pull-chain');
    if (pullChain) {
        pullChain.addEventListener('click', () => {
            document.body.classList.toggle('daylight');
            playKachunk();
        });
    }

    // Brass Pen (Ink Colors)
    const brassPen = document.getElementById('brass-pen');
    if (brassPen) {
        const inkColors = ['#5C3350', '#1A365D', '#1E4620']; // Plum, Navy, Forest
        let currentInkIndex = 0;
        
        brassPen.addEventListener('click', () => {
            currentInkIndex = (currentInkIndex + 1) % inkColors.length;
            document.documentElement.style.setProperty('--accent', inkColors[currentInkIndex]);
            
            if (!isReducedMotion()) {
                playClick();
                brassPen.classList.add('pen-clicked');
                setTimeout(() => brassPen.classList.remove('pen-clicked'), 100);
            }
        });
    }

    // Draggable Paperclips
    const paperclips = document.querySelectorAll('.paperclip');
    let activeClip = null;
    let initialX = 0;
    let initialY = 0;

    paperclips.forEach(clip => {
        clip.addEventListener('mousedown', (e) => {
            if (isReducedMotion()) return;
            activeClip = clip;
            const rect = activeClip.getBoundingClientRect();
            initialX = e.clientX - rect.left;
            initialY = e.clientY - rect.top;
            
            // Bring to front
            paperclips.forEach(p => p.style.zIndex = '1');
            activeClip.style.zIndex = '10';
        });
    });

    document.addEventListener('mousemove', (e) => {
        if (!activeClip || isReducedMotion()) return;
        e.preventDefault(); // prevent selection
        const x = e.clientX - initialX;
        const y = e.clientY - initialY;
        
        activeClip.style.left = `${x}px`;
        activeClip.style.top = `${y}px`;
        activeClip.style.right = 'auto';
        activeClip.style.bottom = 'auto';
    });

    document.addEventListener('mouseup', () => {
        if (activeClip && !isReducedMotion()) {
            playClink();
        }
        activeClip = null;
    });

    // Initial render
    render();
});
