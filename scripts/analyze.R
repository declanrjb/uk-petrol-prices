library(tidyverse)

df <- read_csv('data/e10.csv')

price_by_date <- df |>
  group_by(date) |>
  summarize(
    price = mean(price, na.rm=TRUE)
  )

price_by_date <- price_by_date |>
  filter(year(date) == 2026)

price_by_date |>
  ggplot(aes(x = date, y = price)) +
    geom_line()

price_by_date |> 
  arrange(date) |>
  write.csv('data/summary_price-by-date.csv', row.names=FALSE)

df |>
  group_by(month(date)) |>
  summarize(
    mean_price = mean(price, na.rm=TRUE)
  ) |>
  rename(date = `month(date)`) |>
  write.csv('data/price-by-month.csv', row.names=FALSE)

price_by_week <- df |>
  mutate(
    week = strftime(date, '%j') |> parse_number(),
    month = strftime(date, '%B'),
    nice_date = paste(strftime(date, '%b'), ' ', parse_number(strftime(date, '%d')), ', 2026', sep='')
  ) |>
  group_by(week) |>
  summarize(
    mean_price = mean(price, na.rm=TRUE),
    month = first(month),
    nice_date = first(nice_date)
  ) |>
  mutate(
    color = 'lightgrey'
  ) |>
  rename(date = week)

weeks <- data.frame(matrix(ncol=1, nrow=365))
colnames(weeks) <- c('date')
weeks$date <- 1:365

price_by_week <- weeks |>
  left_join(price_by_week) |>
  mutate(
    mean_price = replace_na(mean_price, 0)
  )

marked_days <- c(mdy('02-28-2026'), mdy('04-12-2026'), mdy('06-14-2026'), mdy('07-08-2026'), mdy('09-01-2026'), mdy('10-1-2026'))

marked_df <- data.frame(matrix(ncol=1, nrow=length(marked_days)))
colnames(marked_df) <- c('date')

marked_df$date <- marked_days

marked_df <- marked_df |>
  mutate(
    mean_price = 180,
    month = strftime(date, '%B'),
    nice_date = paste(strftime(date, '%b'), ' ', parse_number(strftime(date, '%d')), ', 2026', sep=''),
    color = 'black',
    date = strftime(date, '%j')
  )

price_by_week <- price_by_week |>
  rbind(marked_df) |>
  mutate(date = parse_number(date)) |>
  arrange(date)

price_by_week |>
  write.csv('data/price-by-week.csv', row.names=FALSE)
