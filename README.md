# RikuAI - Chi-Square Calculator

A web-based statistical tool for computing Chi-Square (χ²) values for Binomial and Poisson distributions. Built with a clean, intuitive interface for quick statistical analysis.

## 🌟 Features

- **Dual Distribution Support**
  - Binomial Distribution χ² calculation
  - Poisson Distribution χ² calculation
  
- **User-Friendly Interface**
  - Simple dropdown to switch between distributions
  - Clear input fields with validation
  - Instant computation results
  - Responsive design for mobile and desktop

- **Real-Time Calculations**
  - Quick χ² value computation
  - No page reloads required
  - Accurate statistical results

## 📊 Supported Distributions

### Binomial Distribution
Calculate χ² values for binomial experiments with the following inputs:
- Number of categories/classes
- Observed frequencies (comma-separated)
- Total number of trials
- Number of degrees of freedom
- Probability of success

### Poisson Distribution
Calculate χ² values for Poisson processes with:
- Number of categories/classes
- Observed frequencies (comma-separated)
- Total trials (optional field)

## 🚀 Live Demo

Access the calculator at: `hb0gt2qn-5500.inc1.devtunnels.m`

## 💻 Usage

1. **Select Distribution Type**
   - Choose between Binomial or Poisson from the dropdown menu

2. **Enter Required Fields**
   - Input the number of categories
   - Enter observed frequencies (comma-separated values)
   - Fill in distribution-specific parameters

3. **Compute Results**
   - Click the "Compute X²" button
   - View the calculated χ² value instantly

## 📝 Examples

### Binomial Example
```
Categories: 6
Observed Frequencies: 7, 19, 35, 24, 8, 3
Total Trials: 96
Degrees of Freedom: 6
Probability: 0.5

Result: χ² = 11.7
```

### Poisson Example
```
Categories: 6
Observed Frequencies: 6, 13, 13, 8, 4, 3

Result: χ² = 0.5375
```

## 🛠️ Technology Stack

- HTML5
- CSS3
- JavaScript
- Responsive Design

## 🎨 Design Features

- Clean, modern interface with color-coded sections
- Peach header with branding
- Green distribution selector
- Purple input section
- Cyan results display
- Mobile-responsive layout

## 📱 Screenshots
### Binomial Distribution
   ![Binomial Distribution Example](screenshots/binomial.jpeg)
   
   ### Poisson Distribution
   ![Poisson Distribution Example](screenshots/poisson.jpeg)

The application features:
- Clear section separation with distinct background colors
- Easy-to-read typography
- Intuitive form layout
- Prominent compute button
- Instant result display

## 🔍 Statistical Background

The Chi-Square test is a statistical method used to determine if there's a significant difference between expected and observed frequencies in categorical data.

- **Binomial Distribution**: Used for experiments with two possible outcomes
- **Poisson Distribution**: Used for counting events in fixed intervals

## 👨‍💻 Author

**RikuAI**

## 📄 License

This project is available for educational and statistical analysis purposes.

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to check the issues page.

## ⭐ Support

If you find this tool helpful, please consider giving it a star!

---

**Note**: This calculator provides χ² values for statistical hypothesis testing. Always verify results and consult statistical references for interpretation of results in your specific context.
