# 🤝 Contributing to JoJo Cyberpunk Theme Engine

Thank you for interest in contributing! Here's how you can help improve this project.

## Code Style

### JavaScript
- Use 2-space indentation
- Use camelCase for variables and functions
- Use UPPER_CASE for constants
- Add JSDoc comments to functions
- Keep functions focused and small

### CSS
- Use 2-space indentation
- Use hyphens for class names: `toggle-slider`
- Add comments for complex styles
- Organize by component

### Comments
```javascript
// Good comment - explains WHY and WHAT
// Calculate opacity as percentage (0-100) and convert to decimal (0-1)
let opacityPercent = parseInt(opacitySlider.value);
currentSettings.opacity = opacityPercent / 100;

// Bad comment - obvious from code
// Set opacity
opacity = val / 100;
```

## Before Submitting

- [ ] Code follows style guidelines
- [ ] Functions have comments/JSDoc
- [ ] No console errors or warnings
- [ ] Tested on multiple websites
- [ ] Performance is acceptable
- [ ] No debugging code left in

## Development Workflow

1. **Fork the repository**
   ```bash
   # On GitHub, click "Fork"
   ```

2. **Clone your fork**
   ```bash
   git clone https://github.com/YOUR-USERNAME/jojowalpx.git
   cd jojowalpx
   ```

3. **Create a feature branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```

4. **Make your changes**
   - Edit files as needed
   - Test in Chrome locally
   - Reload extension after changes

5. **Test thoroughly**
   ```
   - Test on 5+ different websites
   - Check popup UI responsiveness
   - Monitor console for errors
   - Check at different screen sizes
   ```

6. **Commit with clear messages**
   ```bash
   git add .
   git commit -m "Add description of what changed"
   ```

7. **Push to your fork**
   ```bash
   git push origin feature/your-feature-name
   ```

8. **Submit a pull request**
   - Go to GitHub
   - Click "Compare & pull request"
   - Describe your changes
   - Submit for review

## Types of Contributions

### 🐛 Bug Reports
- Clear description of issue
- Steps to reproduce
- Screenshots if possible
- Browser version and OS

### ✨ Feature Ideas
- Explain the use case
- How it benefits users
- Implementation approach (optional)

### 📝 Documentation
- Grammar and clarity
- Accuracy of information
- Examples where helpful

### 💻 Code Improvements
- Performance optimizations
- Refactoring for clarity
- Test coverage

## Code Review Checklist

Your PR will be reviewed against:

- ✅ Code quality and style
- ✅ Functionality correctness
- ✅ Performance impact
- ✅ Browser compatibility
- ✅ Security considerations
- ✅ Documentation updates

## Questions?

- Open an issue with `[QUESTION]` tag
- Check existing issues for answers
- Comment on related pull requests

## Recognition

Contributors will be recognized in:
- README.md Contributors section
- Release notes
- Project website

## License

By contributing, you agree your code is licensed under MIT License.

---

**Thank you for making JoJo Cyberpunk Theme Engine better! 🌌**
