# To-do List 2.0

**Author(s):** Samu Asplund

## Project plan

### Project idea

The idea of this project is to improve my previous Project 1 To-do List application by using external JavaScript libraries. The application is intended for anyone who wants to organize and keep track of their daily tasks.

The main goal is to learn how to use external JavaScript libraries in a web application while keeping the original design and functionality.

### Planned features

- Add new tasks using jQuery.
- Mark tasks as completed and move them back to the On hold section.
- Remove tasks using a SweetAlert2 confirmation window.
- Display a success message after deleting a task.
- Validate user input before adding a task.
- Automatically update the task counters.
- Save tasks in the browser using localStorage.

### Wireframe / sketch

The application is based on the original wireframe from Project 1. The original layout is kept because the main focus of this project is the use of external JavaScript libraries.

![Wireframe](images/wireframe.png)

## Web links

- **Published application:** [Add published application URL here]
- **GitHub repository:** [Add GitHub repository URL here]
- **Project video presentation:** [Add video URL here]

## About the application

**To-do List 2.0** is a web application that allows users to manage their daily tasks. Users can add tasks, mark them as completed and delete them. The application also displays the total number of tasks and saves them in the browser using localStorage.

The application is an improved version of my Project 1 To-do List. In this version, native JavaScript DOM scripting has been replaced with jQuery. SweetAlert2 is used to display a confirmation window before deleting a task and a success message after deletion.

## Technologies

- HTML – page structure.
- CSS – styling and layout.
- JavaScript – application logic, task management and form validation.
- jQuery – DOM manipulation, creating HTML elements and handling events.
- SweetAlert2 – confirmation windows and success messages.
- localStorage – saving tasks in the browser.
- Font Awesome – icons used in the user interface.

## How to use the application

1. Open the published application using the link above.
2. Enter a task in the input field.
3. Click Add new task or press Enter.
4. Click the checkbox to mark a task as completed or move it back to the On hold section.
5. Click the trash icon to delete a task.
6. Confirm or cancel the deletion in the confirmation window.
7. Refresh the page to check that the tasks remain saved in the browser.

## Running the application locally

1. Clone or download this repository to your computer.
2. Open the project folder.
3. Open `index.html` in a web browser.
4. Make sure you have an internet connection so that the external libraries can load.

## Screenshots

![Screenshot of the application](images/screenshot.png)

## Known issues / limitations

- Tasks are saved locally and are not synchronized between different browsers or devices.
- An internet connection is required to load the external libraries from their CDNs unless they are already cached.
- Existing tasks cannot be edited or reordered.
- The notification and user icons are visual elements without additional functionality.

No known issues with the main task management features were found during testing.

## Self-assessment and learning reflection

- **What did I succeed in?** I successfully updated my previous To-do List application to use two external JavaScript libraries while keeping the original design and functionality.
- **What was challenging?** Replacing native JavaScript with jQuery and integrating SweetAlert2 into the existing code was challenging at first. I also had to fix a missing curly bracket that prevented the JavaScript code from working.
- **What would I improve if I had more time?** I would add a feature to edit tasks and use SortableJS to allow users to reorder tasks by dragging them.
- **What did I learn?** I learned how to load external JavaScript libraries in HTML and use jQuery to select, create and modify DOM elements. I also learned how to handle user events with jQuery and display confirmation windows with SweetAlert2.
- **What would I like to learn more about?** I would like to learn more about different JavaScript libraries and how they can be used to improve web applications.
- **My self-assessed project grade:** [Add your grade]/10 points.

## Sources and acknowledgements

- [jQuery documentation](https://api.jquery.com/)
- [SweetAlert2 documentation](https://sweetalert2.github.io/)
- [MDN – localStorage](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage)
- [Font Awesome](https://fontawesome.com/)
- My previous Project 1 To-do List application – used as the foundation for this project.
- AI tool used: ChatGPT.
  - How the tool was used: ChatGPT helped me plan the project, convert my existing JavaScript code to jQuery, integrate SweetAlert2, troubleshoot errors and prepare the README file. I tested the application to make sure that the functionality worked correctly.

## License

This project is licensed under the MIT License.

More information about adding a license to a GitHub repository:
https://docs.github.com/en/communities/setting-up-your-project-for-healthy-contributions/adding-a-license-to-a-repository
