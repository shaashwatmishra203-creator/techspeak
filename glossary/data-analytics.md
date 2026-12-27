# Data and analytics

One entry per `##` heading. Edit freely: TechSpeak re-reads this file for every rewrite.
Plain meanings matter most. They are the everyday words you would use before you know the term.

## data cleaning
- Plain: messy spreadsheet; fix typos and blanks; same thing spelled three ways
- Definition: Finding and correcting errors, gaps and inconsistencies in data.
- Example: Start with data cleaning on the city column.
- Related: deduplication; missing values

## deduplication
- Plain: same person is in there twice; remove repeats
- Definition: Identifying and removing repeated records.
- Example: Apply deduplication by email address.
- Related: data cleaning; unique identifier

## missing values
- Plain: blank cells; gaps in the data
- Definition: Entries for which no data is recorded.
- Example: Report the missing values per column.
- Related: imputation; data cleaning

## imputation
- Plain: fill in the blanks with a sensible guess
- Definition: Replacing missing values with estimated ones.
- Example: State the imputation used for age.
- Related: missing values

## outlier
- Plain: one crazy number that throws it off; way bigger than the rest
- Definition: An observation far from the others.
- Example: Flag each outlier rather than deleting it.
- Related: median; anomaly detection

## aggregation
- Plain: add it up per month; total for each shop
- Definition: Summarising many records into fewer values, such as sums or counts.
- Example: Show the aggregation by region.
- Related: grouping; pivot table

## pivot table
- Plain: summary table I can flip around; totals by row and column
- Definition: A table that summarises data by chosen row and column categories.
- Example: Build a pivot table of sales by month.
- Related: aggregation

## table join
- Plain: match two lists together; look up the name from the other sheet
- Definition: Combining rows from tables by matching key values.
- Example: Make a table join between orders and customers.
- Related: foreign key; lookup

## data pipeline
- Plain: pull it in, tidy it and save it; runs by itself every day
- Definition: A series of automated steps that moves and transforms data.
- Example: Schedule the data pipeline nightly.
- Related: extract, transform, load; scheduled task

## extract, transform, load
- Plain: copy data from the app to the reporting database
- Definition: A process that takes data from sources, reshapes it and writes it to a target store.
- Example: Document the extract, transform, load process.
- Related: data pipeline; data warehouse

## data warehouse
- Plain: one big place for all the company numbers
- Definition: A central store organised for analysis and reporting.
- Example: Move the reports to the data warehouse.
- Related: extract, transform, load

## key performance indicator
- Plain: the main numbers we watch; how do we know it's going well
- Definition: A measure used to judge progress towards an objective.
- Example: Define one key performance indicator per team.
- Related: dashboard; metric

## dashboard
- Plain: one screen with all the charts
- Definition: A display that brings key measures together at a glance.
- Example: Put the support metrics on a dashboard.
- Related: key performance indicator; data visualisation

## data visualisation
- Plain: turn the numbers into pictures; make a nice chart
- Definition: Presenting data graphically.
- Example: Improve the data visualisation in the report.
- Related: dashboard; chart type

## conversion rate
- Plain: how many visitors actually buy
- Definition: The share of people who complete a desired action.
- Example: Track the conversion rate of the sign-up page.
- Related: funnel analysis; call to action

## funnel analysis
- Plain: where do people drop off; how many get to each step
- Definition: Measuring how many users pass each step of a process.
- Example: Run a funnel analysis of checkout.
- Related: conversion rate; user flow

## churn rate
- Plain: people cancelling; how many we lose each month
- Definition: The share of customers who leave in a period.
- Example: Compare the churn rate by plan.
- Related: retention rate; cohort analysis

## retention rate
- Plain: do people come back; still using it after a month
- Definition: The share of users who remain active after a period.
- Example: Chart the retention rate by sign-up month.
- Related: churn rate; cohort analysis

## cohort analysis
- Plain: compare people who joined in January with those from June
- Definition: Comparing groups that share a starting characteristic over time.
- Example: Use cohort analysis on the trial users.
- Related: retention rate; segmentation

## segmentation
- Plain: split customers into types; different groups behave differently
- Definition: Dividing a population into groups with shared characteristics.
- Example: Base the segmentation on purchase history.
- Related: clustering; cohort analysis

## time series
- Plain: numbers over time; daily readings
- Definition: Data recorded in time order.
- Example: Plot the temperature as a time series.
- Related: trend; seasonality

## seasonality
- Plain: always goes up at Christmas; same pattern every week
- Definition: A pattern that repeats at regular intervals.
- Example: Account for the seasonality in demand.
- Related: time series; forecasting

## moving average
- Plain: smooth out the wiggly line; average of the last few days
- Definition: The average of the most recent values, recalculated at each point.
- Example: Overlay a moving average on daily sales.
- Related: time series; smoothing

## forecasting
- Plain: guess next month's numbers from the past
- Definition: Estimating future values from past data.
- Example: Use forecasting to plan stock.
- Related: time series; prediction interval

## correlation
- Plain: when one goes up so does the other; are these two connected
- Definition: The degree to which two variables vary together.
- Example: Report the correlation between price and returns.
- Related: causation; regression analysis

## causation
- Plain: did it actually cause it or just happen together
- Definition: A relationship in which one event brings about another.
- Example: Avoid implying causation from this chart.
- Related: correlation; controlled experiment

## confounding variable
- Plain: something else might be behind it
- Definition: An outside factor that influences both variables under study.
- Example: Control for the confounding variable of age.
- Related: causation; correlation

## statistical significance
- Plain: is the difference real or just luck
- Definition: Evidence that a result would be unlikely if there were no real effect.
- Example: Test the difference for statistical significance.
- Related: p-value; sample size

## sample size
- Plain: did we ask enough people
- Definition: The number of observations in a sample.
- Example: Justify the sample size of the survey.
- Related: statistical significance; confidence interval

## confidence interval
- Plain: give or take how much; how sure are we
- Definition: A range produced by a method that captures the true value at a stated rate.
- Example: Show the confidence interval on each bar.
- Related: statistical significance; margin of error

## sampling bias
- Plain: only asked our fans; not a fair mix of people
- Definition: Distortion caused when a sample does not represent the population.
- Example: Discuss the sampling bias of the online poll.
- Related: sample size

## median
- Plain: the middle one; average is skewed by a few big ones
- Definition: The middle value of ordered data.
- Example: Report the median income.
- Related: mean; outlier

## standard deviation
- Plain: how spread out the numbers are
- Definition: A measure of how far values typically lie from their mean.
- Example: Add the standard deviation to the table.
- Related: variance; mean

## data dictionary
- Plain: what does each column mean
- Definition: A reference that describes the fields in a data set.
- Example: Write a data dictionary for the export.
- Related: metadata

## personally identifiable information
- Plain: names, emails, addresses; stuff that shows who someone is
- Definition: Data that can identify a particular person.
- Example: Remove personally identifiable information from the sample.
- Related: anonymisation

## anonymisation
- Plain: hide who the people are
- Definition: Altering data so that individuals can no longer be identified.
- Example: Apply anonymisation before sharing the file.
- Related: personally identifiable information

## clearer chart
- Plain: make the chart better; make the chart easier to read; jazz up the graphs; chart is ugly; make the dashboard look better; graph is confusing
- Definition: Broad goal. A chart is clear because of its type, order, labels, colour and message.
- Could mean: chart type = data visualisation, time series (the shape fits the question); less clutter = visual hierarchy, white space, aggregation (fewer lines and boxes); labels = type scale, typeface (read without a legend hunt); colour = accent colour, contrast ratio (one highlight, not a rainbow); message = key performance indicator (the title says what to notice)

## more useful analysis
- Plain: make it more insightful; tell me something useful; so what; dig deeper into the data
- Definition: Broad goal. More insight can mean comparing groups, change over time, causes, or trust in the numbers.
- Could mean: groups = segmentation, cohort analysis (who differs); time = time series, seasonality, moving average (what is changing); causes = correlation, confounding variable, A/B test (why it happens); trust = sample size, statistical significance, outlier (whether it is real)
