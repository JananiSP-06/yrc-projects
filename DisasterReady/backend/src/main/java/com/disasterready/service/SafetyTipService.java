package com.disasterready.service;

import com.disasterready.dto.SafetyTipDto;
import com.disasterready.entity.SafetyTip;
import com.disasterready.entity.Stage;
import com.disasterready.exception.ResourceNotFoundException;
import com.disasterready.repository.DisasterRepository;
import com.disasterready.repository.SafetyTipRepository;
import com.disasterready.util.TimeZones;
import java.time.LocalDate;
import java.util.Comparator;
import java.util.List;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional(readOnly = true)
public class SafetyTipService {

    private final SafetyTipRepository tips;
    private final DisasterRepository disasters;

    public SafetyTipService(SafetyTipRepository tips, DisasterRepository disasters) {
        this.tips = tips;
        this.disasters = disasters;
    }

    public List<SafetyTipDto> list() {
        return tips.findAll(Sort.by("id")).stream().map(SafetyTipDto::from).toList();
    }

    public List<SafetyTipDto> byDisaster(Long disasterId) {
        if (!disasters.existsById(disasterId)) {
            throw new ResourceNotFoundException("Disaster " + disasterId + " was not found.");
        }
        return tips.findByDisasterId(disasterId).stream().map(SafetyTipDto::from).toList();
    }

    public List<SafetyTipDto> byStage(String stage) {
        return tips.findByStage(Stage.parse(stage)).stream().map(SafetyTipDto::from).toList();
    }

    /** One general tip per day (India time). The same tip all day, a different one tomorrow. */
    public SafetyTipDto daily() {
        return daily(LocalDate.now(TimeZones.INDIA));
    }

    SafetyTipDto daily(LocalDate today) {
        List<SafetyTip> general = tips.findByDisasterIsNull().stream().sorted(Comparator.comparing(SafetyTip::getId)).toList();
        if (general.isEmpty()) {
            throw new ResourceNotFoundException("There are no general safety tips yet.");
        }
        return SafetyTipDto.from(general.get(today.getDayOfYear() % general.size()));
    }
}
