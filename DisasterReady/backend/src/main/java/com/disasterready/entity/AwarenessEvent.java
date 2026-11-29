package com.disasterready.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import java.time.DayOfWeek;
import java.time.LocalDate;

@Entity
@Table(name = "awareness_events")
public class AwarenessEvent {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "title", nullable = false, length = 200)
    private String title;

    /** Reference date. For ONE_TIME events this is the date. For repeating events it is only an example date. */
    @Column(name = "event_date", nullable = false)
    private LocalDate eventDate;

    @Column(name = "description", nullable = false, columnDefinition = "TEXT")
    private String description;

    @Column(name = "importance", columnDefinition = "TEXT")
    private String importance;

    @Column(name = "suggested_activity", columnDefinition = "TEXT")
    private String suggestedActivity;

    @Column(name = "image_url", length = 255)
    private String imageUrl;

    @Enumerated(EnumType.STRING)
    @Column(name = "recurrence", nullable = false, length = 25)
    private Recurrence recurrence = Recurrence.ANNUAL_DATE;

    /** 1 to 12. Used by the repeating rules. */
    @Column(name = "month_of_year")
    private Integer monthOfYear;

    /** 1 to 31. Used by ANNUAL_DATE. */
    @Column(name = "day_of_month")
    private Integer dayOfMonth;

    /** Used by ANNUAL_NTH_WEEKDAY, for example SATURDAY. */
    @Enumerated(EnumType.STRING)
    @Column(name = "weekday", length = 10)
    private DayOfWeek weekday;

    /** 1 to 5. Used by ANNUAL_NTH_WEEKDAY, for example 2 for "second Saturday". */
    @Column(name = "week_of_month")
    private Integer weekOfMonth;

    protected AwarenessEvent() {
    }

    public AwarenessEvent(String title, LocalDate eventDate, String description) {
        this.title = title;
        this.eventDate = eventDate;
        this.description = description;
    }

    public Long getId() { return id; }
    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }
    public LocalDate getEventDate() { return eventDate; }
    public void setEventDate(LocalDate eventDate) { this.eventDate = eventDate; }
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
    public String getImportance() { return importance; }
    public void setImportance(String importance) { this.importance = importance; }
    public String getSuggestedActivity() { return suggestedActivity; }
    public void setSuggestedActivity(String suggestedActivity) { this.suggestedActivity = suggestedActivity; }
    public String getImageUrl() { return imageUrl; }
    public void setImageUrl(String imageUrl) { this.imageUrl = imageUrl; }
    public Recurrence getRecurrence() { return recurrence; }
    public void setRecurrence(Recurrence recurrence) { this.recurrence = recurrence; }
    public Integer getMonthOfYear() { return monthOfYear; }
    public void setMonthOfYear(Integer monthOfYear) { this.monthOfYear = monthOfYear; }
    public Integer getDayOfMonth() { return dayOfMonth; }
    public void setDayOfMonth(Integer dayOfMonth) { this.dayOfMonth = dayOfMonth; }
    public DayOfWeek getWeekday() { return weekday; }
    public void setWeekday(DayOfWeek weekday) { this.weekday = weekday; }
    public Integer getWeekOfMonth() { return weekOfMonth; }
    public void setWeekOfMonth(Integer weekOfMonth) { this.weekOfMonth = weekOfMonth; }
}
